create table public.practice_days (
  user_id uuid not null references auth.users (id) on delete cascade,
  practice_date date not null,
  answered_ids text[] not null default '{}'::text[],
  attempts integer not null default 0,
  correct_attempts integer not null default 0,
  catalog_version text not null,
  target_count integer not null,
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, practice_date),
  constraint practice_days_attempts_nonnegative check (attempts >= 0),
  constraint practice_days_correct_attempts_valid
    check (correct_attempts >= 0 and correct_attempts <= attempts),
  constraint practice_days_target_count_valid check (target_count > 0),
  constraint practice_days_catalog_version_present
    check (length(catalog_version) between 1 and 64)
);

alter table public.practice_days enable row level security;

revoke all on table public.practice_days from anon;
grant select, insert, update on table public.practice_days to authenticated;

create policy "Users can read their own practice days"
on public.practice_days
for select
to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can create their own practice days"
on public.practice_days
for insert
to authenticated
with check ((select auth.uid()) = user_id);

create policy "Users can update their own practice days"
on public.practice_days
for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create or replace function public.record_practice_result(
  p_practice_date date,
  p_question_id text,
  p_result text,
  p_catalog_version text,
  p_target_count integer
)
returns public.practice_days
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_user_id uuid := (select auth.uid());
  v_day public.practice_days;
  v_completes_question boolean := p_result in ('correct', 'revealed');
begin
  if v_user_id is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;

  if p_practice_date is null then
    raise exception 'Practice date is required' using errcode = '22023';
  end if;

  if p_question_id is null or length(p_question_id) not between 1 and 128 then
    raise exception 'Invalid question id' using errcode = '22023';
  end if;

  if p_result not in ('wrong', 'correct', 'revealed') then
    raise exception 'Invalid practice result' using errcode = '22023';
  end if;

  if p_catalog_version is null
    or length(p_catalog_version) not between 1 and 64
  then
    raise exception 'Invalid catalog version' using errcode = '22023';
  end if;

  if p_target_count is null or p_target_count not between 1 and 10000 then
    raise exception 'Invalid target count' using errcode = '22023';
  end if;

  insert into public.practice_days (
    user_id,
    practice_date,
    answered_ids,
    attempts,
    correct_attempts,
    catalog_version,
    target_count,
    completed_at,
    updated_at
  )
  values (
    v_user_id,
    p_practice_date,
    case
      when v_completes_question then array[p_question_id]::text[]
      else '{}'::text[]
    end,
    1,
    case when p_result = 'correct' then 1 else 0 end,
    p_catalog_version,
    p_target_count,
    case
      when v_completes_question and p_target_count = 1 then now()
      else null
    end,
    now()
  )
  on conflict (user_id, practice_date) do update
  set
    answered_ids = case
      when v_completes_question
        and not (
          p_question_id = any(public.practice_days.answered_ids)
        )
      then array_append(public.practice_days.answered_ids, p_question_id)
      else public.practice_days.answered_ids
    end,
    attempts = public.practice_days.attempts + 1,
    correct_attempts = public.practice_days.correct_attempts
      + case when p_result = 'correct' then 1 else 0 end,
    updated_at = now()
  returning * into v_day;

  if v_day.completed_at is null
    and cardinality(v_day.answered_ids) >= v_day.target_count
  then
    update public.practice_days
    set completed_at = now(), updated_at = now()
    where user_id = v_user_id
      and practice_date = p_practice_date
    returning * into v_day;
  end if;

  return v_day;
end;
$$;

revoke all on function public.record_practice_result(
  date,
  text,
  text,
  text,
  integer
) from public;
revoke all on function public.record_practice_result(
  date,
  text,
  text,
  text,
  integer
) from anon;
grant execute on function public.record_practice_result(
  date,
  text,
  text,
  text,
  integer
) to authenticated;
