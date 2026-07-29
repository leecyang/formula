import {
  CATALOG_VERSION,
  QUESTION_COUNT,
  QUESTION_IDS,
} from "./training-app.js";

const RESULT_PRIORITY = {
  wrong: 1,
  revealed: 2,
  correct: 3,
};

export function questionResultsFromRows(rows = []) {
  return rows.reduce((results, row) => {
    if (!QUESTION_IDS.has(row.question_id) || !RESULT_PRIORITY[row.result]) {
      return results;
    }

    const previous = results[row.question_id];
    if (!previous || RESULT_PRIORITY[row.result] > RESULT_PRIORITY[previous]) {
      results[row.question_id] = row.result;
    }
    return results;
  }, {});
}

export function practiceDayFromRow(row, questionRows) {
  const questionResults = Array.isArray(questionRows)
    ? questionResultsFromRows(questionRows)
    : null;
  const attemptedIds = questionResults
    ? Object.keys(questionResults)
    : [];
  const answeredIds = questionResults
    ? attemptedIds.filter((id) =>
        ["correct", "revealed"].includes(questionResults[id]),
      )
    : [...new Set(row.answered_ids ?? [])].filter((id) =>
        QUESTION_IDS.has(id),
      );
  const correctIds = questionResults
    ? attemptedIds.filter((id) => questionResults[id] === "correct")
    : [];

  return {
    answeredIds,
    attemptedIds,
    correctIds,
    questionResults: questionResults ?? {},
    attempts: questionResults
      ? attemptedIds.length
      : Number(row.attempts ?? 0),
    correctAttempts: questionResults
      ? correctIds.length
      : Number(row.correct_attempts ?? 0),
    completedAt: row.completed_at ?? null,
    catalogVersion: row.catalog_version,
    targetCount: Number(row.target_count ?? QUESTION_COUNT),
  };
}

export async function loadPracticeHistory(client) {
  const [daysResponse, resultsResponse] = await Promise.all([
    client
      .from("practice_days")
      .select(
        "practice_date,answered_ids,attempts,correct_attempts,catalog_version,target_count,completed_at",
      )
      .order("practice_date", { ascending: true }),
    client
      .from("practice_question_results")
      .select("practice_date,question_id,result"),
  ]);

  if (daysResponse.error) throw daysResponse.error;
  if (resultsResponse.error) throw resultsResponse.error;

  return Object.fromEntries(
    (daysResponse.data ?? []).map((row) => {
      const questionRows = (resultsResponse.data ?? []).filter(
        (result) => result.practice_date === row.practice_date,
      );
      return [
        row.practice_date,
        practiceDayFromRow(row, questionRows),
      ];
    }),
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

  const { data: questionRows, error: questionError } = await client
    .from("practice_question_results")
    .select("question_id,result")
    .eq("practice_date", practiceDate);

  if (questionError) throw questionError;
  return practiceDayFromRow(row, questionRows ?? []);
}
