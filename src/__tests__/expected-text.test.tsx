import { render, screen } from "@testing-library/react";
import ExpectedText from "../components/expected-text/expected-text";

describe("ExpectedText component", () => {
  test("renders words and letters correctly", () => {
    render(<ExpectedText text="hello world" />);

    // Check for words
    const words = document.querySelectorAll(".word");
    expect(words.length).toBe(2);

    // Check for letters inside words
    const letters = document.querySelectorAll(".word_inner");
    expect(letters.length).toBe(10);

    // Check for overflow elements
    const overflow = document.querySelectorAll(".incorrect-overflow");
    expect(overflow.length).toBe(2);
  });
});