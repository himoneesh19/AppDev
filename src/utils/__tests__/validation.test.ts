import { validateTaskTitle } from "../validation";

describe("validateTaskTitle Utility", () => {
  it("should return invalid if title is empty or only whitespace", () => {
    expect(validateTaskTitle("")).toEqual({
      isValid: false,
      error: "Task title cannot be empty.",
    });
    expect(validateTaskTitle("   ")).toEqual({
      isValid: false,
      error: "Task title cannot be empty.",
    });
  });

  it("should return invalid if title exceeds 80 characters", () => {
    const longTitle = "a".repeat(81);
    expect(validateTaskTitle(longTitle)).toEqual({
      isValid: false,
      error: "Task title cannot exceed 80 characters.",
    });
  });

  it("should return valid for a proper title", () => {
    expect(validateTaskTitle("Complete Day 10 Unit Testing")).toEqual({
      isValid: true,
    });
  });
});
