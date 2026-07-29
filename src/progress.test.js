import { describe, expect, it } from "vitest";
import {
  practiceDayFromRow,
  questionResultsFromRows,
} from "./progress.js";
import { QUESTION_COUNT } from "./training-app.js";

describe("practice history mapping", () => {
  it("preserves the complete 103-question catalog", () => {
    expect(QUESTION_COUNT).toBe(103);
  });

  it("deduplicates answers and drops obsolete question ids", () => {
    const day = practiceDayFromRow({
      answered_ids: ["eq-sin", "eq-sin", "removed-question"],
      attempts: 3,
      correct_attempts: 1,
      completed_at: null,
      catalog_version: "legacy",
      target_count: 103,
    });

    expect(day.answeredIds).toEqual(["eq-sin"]);
    expect(day.attempts).toBe(3);
    expect(day.correctAttempts).toBe(1);
  });

  it("counts accuracy by unique attempted questions from database rows", () => {
    const day = practiceDayFromRow(
      {
        answered_ids: [],
        attempts: 99,
        correct_attempts: 88,
        completed_at: null,
        catalog_version: "2026-07-v1",
        target_count: 103,
      },
      [
        { question_id: "eq-sin", result: "correct" },
        { question_id: "eq-tan", result: "wrong" },
        { question_id: "eq-exp", result: "revealed" },
      ],
    );

    expect(day.attempts).toBe(3);
    expect(day.correctAttempts).toBe(1);
    expect(day.answeredIds).toEqual(["eq-sin", "eq-exp"]);
    expect(day.questionResults).toEqual({
      "eq-sin": "correct",
      "eq-tan": "wrong",
      "eq-exp": "revealed",
    });
  });

  it("keeps the best result if duplicate database rows are encountered", () => {
    expect(
      questionResultsFromRows([
        { question_id: "eq-sin", result: "wrong" },
        { question_id: "eq-sin", result: "correct" },
        { question_id: "eq-sin", result: "revealed" },
      ]),
    ).toEqual({ "eq-sin": "correct" });
  });
});
