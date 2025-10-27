import { describe, it, expect } from "vitest";
import { add } from "./stringCalculator";

describe("String Calculator", () => {
  it("should return 0 for an empty string", () => {
    expect(add("")).toBe(0);
  });

  it("should return the number itself for a single number", () => {
    expect(add("1")).toBe(1);
    expect(add("5")).toBe(5);
  });

  it("should return the sum of two comma-separated numbers", () => {
    expect(add("1,2")).toBe(3);
    expect(add("10,20")).toBe(30);
  });

  it("should return the sum of multiple comma-separated numbers", () => {
    expect(add("1,2,3")).toBe(6);
    expect(add("1,2,3,4,5")).toBe(15);
  });

  it("should handle newlines as delimiters", () => {
    expect(add("1\n2,3")).toBe(6);
    expect(add("1\n2\n3")).toBe(6);
  });

  it("should handle custom delimiters", () => {
    expect(add("//;\n1;2")).toBe(3);
    expect(add("//|\n1|2|3")).toBe(6);
  });

  it("should throw error for negative numbers", () => {
    expect(() => add("1,-2,3")).toThrow("Negative numbers not allowed: -2");
    expect(() => add("-1,-2")).toThrow("Negative numbers not allowed: -1, -2");
  });

  it("should throw error for invalid inputs (non-numeric strings)", () => {
    expect(() => add("1,a,2")).toThrow("Invalid input: a");
    expect(() => add("1,xyz,2")).toThrow("Invalid input: xyz");
    expect(() => add("1,abc,def")).toThrow("Invalid input: abc, def");
  });

  it("should handle empty values between delimiters", () => {
    expect(add("1,,2")).toBe(3);
    expect(add("1,  ,2")).toBe(3);
  });

  it("should handle whitespace in numbers", () => {
    expect(add("1, 2, 3")).toBe(6);
    expect(add(" 1 , 2 ")).toBe(3);
  });
});
