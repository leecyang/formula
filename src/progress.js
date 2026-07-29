import {
  CATALOG_VERSION,
  QUESTION_COUNT,
  QUESTION_IDS,
} from "./training-app.js";

export function practiceDayFromRow(row) {
  return {
    answeredIds: [...new Set(row.answered_ids ?? [])].filter((id) =>
      QUESTION_IDS.has(id),
    ),
    attempts: Number(row.attempts ?? 0),
    correctAttempts: Number(row.correct_attempts ?? 0),
    completedAt: row.completed_at ?? null,
    catalogVersion: row.catalog_version,
    targetCount: Number(row.target_count ?? QUESTION_COUNT),
  };
}

export async function loadPracticeHistory(client) {
  const { data, error } = await client
    .from("practice_days")
    .select(
      "practice_date,answered_ids,attempts,correct_attempts,catalog_version,target_count,completed_at",
    )
    .order("practice_date", { ascending: true });

  if (error) throw error;

  return Object.fromEntries(
    (data ?? []).map((row) => [
      row.practice_date,
      practiceDayFromRow(row),
    ]),
  );
}

export async function recordPracticeResult(
  client,
  { practiceDate, questionId, result },
) {
  const { data, error } = await client.rpc("record_practice_result", {
    p_practice_date: practiceDate,
    p_question_id: questionId,
    p_result: result,
    p_catalog_version: CATALOG_VERSION,
    p_target_count: QUESTION_COUNT,
  });

  if (error) throw error;
  const row = Array.isArray(data) ? data[0] : data;
  if (!row) throw new Error("保存成功但服务器未返回进度。");
  return practiceDayFromRow(row);
}
