create table public.practice_question_results (
  user_id uuid not null references auth.users (id) on delete cascade,
  practice_date date not null,
  question_id text not null,
  result text not null,
  attempt_count integer not null default 1,
  first_attempted_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, practice_date, question_id),
  constraint practice_question_results_question_id_valid
    check (length(question_id) between 1 and 128),
  constraint practice_question_results_result_valid
    check (result in ('wrong', 'correct', 'revealed')),
  constraint practice_question_results_attempt_count_valid
    check (attempt_count > 0)
);

alter table public.practice_question_results enable row level security;

revoke all on table public.practice_question_results from anon;
grant select, insert, update on table public.practice_question_results
  to authenticated;

create policy "Users can read their own question results"
on public.practice_question_results
for select
to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can create their own question results"
on public.practice_question_results
for insert
to authenticated
with check ((select auth.uid()) = user_id);

create policy "Users can update their own question results"
on public.practice_question_results
for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

-- The old schema did not retain which individual questions were correct.
-- Preserve the recoverable completed questions and distribute the stored
-- correct count deterministically, capped at the number of unique questions.
with unique_legacy_answers as (
  select
    day.user_id,
    day.practice_date,
    answer.question_id,
    min(answer.position) as position,
    least(
      day.correct_attempts,
      cardinality(day.answered_ids)
    ) as recoverable_correct_count
  from public.practice_days as day
  cross join lateral unnest(day.answered_ids)
    with ordinality as answer(question_id, position)
  group by
    day.user_id,
    day.practice_date,
    answer.question_id,
    day.correct_attempts,
    day.answered_ids
)
insert into public.practice_question_results (
  user_id,
  practice_date,
  question_id,
  result,
  attempt_count
)
select
  user_id,
  practice_date,
  question_id,
  case
    when position <= recoverable_correct_count then 'correct'
    else 'revealed'
  end,
  1
from unique_legacy_answers;

-- Rebuild the legacy aggregate columns from unique question rows so every
-- reader sees internally consistent, question-based totals after migration.
update public.practice_days as day
set
  answered_ids = coalesce(stats.answered_ids, '{}'::text[]),
  attempts = coalesce(stats.attempted_count, 0),
  correct_attempts = coalesce(stats.correct_count, 0),
  updated_at = now()
from (
  select
    existing.user_id,
    existing.practice_date,
    array_agg(result.question_id order by result.question_id)
      filter (where result.result in ('correct', 'revealed'))
      as answered_ids,
    count(result.question_id)::integer as attempted_count,
    count(result.question_id)
      filter (where result.result = 'correct')::integer as correct_count
  from public.practice_days as existing
  left join public.practice_question_results as result
    on result.user_id = existing.user_id
    and result.practice_date = existing.practice_date
  group by existing.user_id, existing.practice_date
) as stats
where day.user_id = stats.user_id
  and day.practice_date = stats.practice_date;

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
  v_answered_ids text[];
  v_attempted_count integer;
  v_correct_count integer;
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
    '{}'::text[],
    0,
    0,
    p_catalog_version,
    p_target_count,
    null,
    now()
  )
  on conflict (user_id, practice_date) do update
  set
    catalog_version = excluded.catalog_version,
    target_count = excluded.target_count,
    updated_at = now();

  insert into public.practice_question_results (
    user_id,
    practice_date,
    question_id,
    result,
    attempt_count,
    updated_at
  )
  values (
    v_user_id,
    p_practice_date,
    p_question_id,
    p_result,
    1,
    now()
  )
  on conflict (user_id, practice_date, question_id) do update
  set
    result = case
      when public.practice_question_results.result = 'correct'
        or excluded.result = 'correct'
      then 'correct'
      when public.practice_question_results.result = 'revealed'
        or excluded.result = 'revealed'
      then 'revealed'
      else 'wrong'
    end,
    attempt_count = public.practice_question_results.attempt_count + 1,
    updated_at = now();

  select
    coalesce(
      array_agg(question_id order by question_id)
        filter (where result in ('correct', 'revealed')),
      '{}'::text[]
    ),
    count(*)::integer,
    count(*) filter (where result = 'correct')::integer
  into v_answered_ids, v_attempted_count, v_correct_count
  from public.practice_question_results
  where user_id = v_user_id
    and practice_date = p_practice_date;

  update public.practice_days
  set
    answered_ids = v_answered_ids,
    attempts = v_attempted_count,
    correct_attempts = v_correct_count,
    catalog_version = p_catalog_version,
    target_count = p_target_count,
    completed_at = case
      when cardinality(v_answered_ids) >= p_target_count
      then coalesce(completed_at, now())
      else null
    end,
    updated_at = now()
  where user_id = v_user_id
    and practice_date = p_practice_date
  returning * into v_day;

  return v_day;
end;
$$;
