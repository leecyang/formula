import { describe, expect, it } from "vitest";
import {
  normalizeUsername,
  usernameToEmail,
  validatePassword,
  validateUsername,
} from "./supabase.js";

describe("username credentials", () => {
  it("normalizes case, spaces and full-width ASCII", () => {
    expect(normalizeUsername("  ＦOO_12 ")).toBe("foo_12");
  });

  it("maps a valid username to the internal email", () => {
    expect(usernameToEmail("Student_01")).toBe(
      "student_01@users.formula.invalid",
    );
  });

  it.each(["ab", "has-dash", "含中文", "way_too_long_username_1"])(
    "rejects invalid username %s",
    (username) => {
      expect(() => validateUsername(username)).toThrow();
    },
  );

  it("enforces password length", () => {
    expect(() => validatePassword("short")).toThrow();
    expect(validatePassword("long-enough")).toBe("long-enough");
  });
});
