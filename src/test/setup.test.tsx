import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

describe("Setup Verification", () => {
  it("should verify testing environment is configured correctly", () => {
    const TestComponent = () => (
      <div data-testid="test-element">Test Setup Works</div>
    );
    render(<TestComponent />);

    // Verify element exists and has correct content
    const element = screen.getByTestId("test-element");
    expect(element).toBeTruthy();
    expect(element.textContent).toBe("Test Setup Works");

    // Verify we can query by role
    const divElement = screen.getByText("Test Setup Works");
    expect(divElement.tagName).toBe("DIV");
  });
});
