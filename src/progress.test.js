import { describe, expect, it } from "vitest";
import { practiceDayFromRow } from "./progress.js";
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
});
