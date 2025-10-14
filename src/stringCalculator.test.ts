import {describe, test, expect } from 'vitest'
import getStringSum from "./stringCalculator"

 describe('getStringSum', () => {
  test('returns 0 for empty string', () => {
    expect(getStringSum("")).toBe(0)
  })

  test('returns the number testself for a single number string', () => {
    expect(getStringSum("12")).toBe(12)
  })

  test('returns sum for comma-separated numbers', () => {
    expect(getStringSum("1,2")).toBe(3)
    expect(getStringSum("1,2,3,4")).toBe(10)
  })

  test('handles custom separator', () => {
    expect(getStringSum("1-2-3-4", "-")).toBe(10)
  })

  test('handles negative numbers', () => {
    expect(getStringSum("1,2,-3,4")).toBe(4)
  })

  test('handles extra spaces', () => {
    expect(getStringSum("1 , 2 , 3  , 4")).toBe(10)
  })

  test('throws error if any number is invalid due to internal spaces', () => {
    expect(() => getStringSum("1, 2, - 3, 4")).toThrowError(
      new Error("input is not a list of valid number")
    )
  })

  test('throws error for invalid input like 1--2-3-4', () => {
    expect(() => getStringSum("1--2-3-4", "-")).toThrowError(
      new Error("input is not a list of valid number")
    )
  })
})