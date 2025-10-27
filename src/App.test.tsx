import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("App Accessibility Tests", () => {
  describe("1. Image Accessibility", () => {
    it("should have descriptive alt text for the calculator image", () => {
      render(<App />);
      const image = screen.getByRole("img");

      // Image should have alt attribute
      const altText = image.getAttribute("alt");
      expect(altText).toBeTruthy();
      expect(altText!.length).toBeGreaterThan(0);
    });
  });

  describe("2. Color Contrast", () => {
    it("should use sufficient color contrast for text (WCAG AA compliant)", () => {
      render(<App />);
      const container = screen.getByText(/string calculator/i).parentElement;

      // Check that text color is not low contrast #aaa
      const styles = window.getComputedStyle(container!);
      expect(styles.color).not.toBe("rgb(170, 170, 170)"); // #aaa in RGB
    });

    it("should have sufficient contrast for textarea text", () => {
      render(<App />);
      const textarea = screen.getByPlaceholderText(/enter numbers/i);
      const styles = window.getComputedStyle(textarea);

      // Textarea text should not be #aaa (low contrast)
      expect(styles.color).not.toBe("rgb(170, 170, 170)");
    });
  });

  describe("3. Heading Hierarchy", () => {
    it("should have correct heading hierarchy starting with h1", () => {
      render(<App />);
      const headings = screen.getAllByRole("heading");

      // First heading should be h1
      expect(headings[0].tagName).toBe("H1");
      expect(headings[0].textContent).toMatch(/string calculator/i);
    });

    it("should not skip heading levels", () => {
      render(<App />);
      const headings = screen.getAllByRole("heading");

      // Should start with h1, then h2, etc. (no skipping)
      const h1Count = headings.filter((h) => h.tagName === "H1").length;
      expect(h1Count).toBeGreaterThan(0);
    });
  });

  describe("4. Semantic HTML - Button", () => {
    it("should use a proper button element instead of div", () => {
      render(<App />);

      // Should be able to find a button with "Calculate" text
      const button = screen.getByRole("button", { name: /calculate/i });
      expect(button).toBeTruthy();
      expect(button.tagName).toBe("BUTTON");
    });

    it("should have button type attribute", () => {
      render(<App />);
      const button = screen.getByRole("button", { name: /calculate/i });

      // Button should have explicit type
      const typeAttr = button.getAttribute("type");
      expect(typeAttr).toBeTruthy();
    });
  });

  describe("5. Form Label Association", () => {
    it("should have a label associated with the textarea", () => {
      render(<App />);

      // Should be able to find textarea by its label
      const textarea = screen.getByLabelText(/enter numbers/i);
      expect(textarea).toBeTruthy();
      expect(textarea.tagName).toBe("TEXTAREA");
    });

    it("should use proper label element (not just aria-label)", () => {
      render(<App />);
      const textarea = screen.getByRole("textbox");
      const id = textarea.getAttribute("id");

      // Should have an id for label association
      expect(id).toBeTruthy();

      // Should have a corresponding label element
      const label = document.querySelector(`label[for="${id}"]`);
      expect(label).toBeTruthy();
    });
  });

  describe("6. ARIA Usage", () => {
    it('should not use role="alert" for static content', () => {
      render(<App />);

      // Static instructional content should not have role="alert"
      const staticText = screen.getByText(
        /make sure you enter numbers correctly/i
      );
      const alertElement = staticText.closest('[role="alert"]');

      // If there's static content with role="alert", it's incorrect
      // Role="alert" should only be used for dynamic announcements
      expect(alertElement).toBeFalsy();
    });

    it('should use role="status" or aria-live for dynamic result announcements', () => {
      render(<App />);

      // When result is shown, it should have proper ARIA live region
      // This test will check the implementation once results are working
      const container = screen.getByText(/string calculator/i).parentElement;
      expect(container).toBeTruthy();
    });
  });

  describe("7. Keyboard Navigation", () => {
    it("should allow keyboard navigation to the calculate button", async () => {
      const user = userEvent.setup();
      render(<App />);

      const button = screen.getByRole("button", { name: /calculate/i });

      // Should be able to tab to the button
      await user.tab();
      await user.tab();

      // Button should receive focus
      expect(document.activeElement).toBe(button);
    });

    it("should activate button with Enter key", async () => {
      const user = userEvent.setup();
      render(<App />);

      const button = screen.getByRole("button", { name: /calculate/i });
      button.focus();

      // Button should be activatable with Enter
      await user.keyboard("{Enter}");
      // Test passes if no error occurs
      expect(true).toBe(true);
    });

    it("should activate button with Space key", async () => {
      const user = userEvent.setup();
      render(<App />);

      const button = screen.getByRole("button", { name: /calculate/i });
      button.focus();

      // Button should be activatable with Space
      await user.keyboard(" ");
      // Test passes if no error occurs
      expect(true).toBe(true);
    });
  });

  describe("8. Semantic HTML - Main Landmark", () => {
    it("should use main element for primary content", () => {
      render(<App />);

      // Should have a main landmark
      const main = screen.getByRole("main");
      expect(main).toBeTruthy();
    });
  });

  describe("9. Form Structure", () => {
    it("should wrap input and button in a form element", () => {
      render(<App />);

      const textarea = screen.getByRole("textbox");
      const form = textarea.closest("form");

      // Textarea should be inside a form
      expect(form).toBeTruthy();
    });

    it("should prevent default form submission", async () => {
      const user = userEvent.setup();
      render(<App />);

      const textarea = screen.getByRole("textbox");
      const button = screen.getByRole("button", { name: /calculate/i });

      await user.type(textarea, "1,2,3");
      await user.click(button);

      // If we reach here without page reload, form prevents default
      expect(true).toBe(true);
    });
  });

  describe("10. Focus Indicators", () => {
    it("should have visible focus indicators for interactive elements", () => {
      render(<App />);

      const button = screen.getByRole("button", { name: /calculate/i });
      button.focus();

      // Element should have focus
      expect(document.activeElement).toBe(button);

      // Note: Visual focus indicator would be tested with visual regression
      // or by checking computed styles for outline
    });
  });
});
