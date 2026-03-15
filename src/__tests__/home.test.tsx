import { render, screen, fireEvent } from "@testing-library/react";
import Home from "../pages/home/home";

describe("Typing Game Home Component", () => {

  test("renders typing input box", () => {
    render(<Home />);

    const input = screen.getByRole("textbox");
    expect(input).toBeInTheDocument();
  });

  test("renders timer starting at 60 seconds", () => {
    render(<Home />);

    const timer = screen.getByText("59");
    expect(timer).toBeInTheDocument();
  });

  test("renders words for the typing test", () => {
    render(<Home />);

    const words = document.querySelectorAll(".word");
    expect(words.length).toBeGreaterThan(0);
  });

  test("renders letters inside words", () => {
    render(<Home />);

    const letters = document.querySelectorAll(".word_inner");
    expect(letters.length).toBeGreaterThan(0);
  });

  test("user can type into the typing box", () => {
    render(<Home />);

    const input = screen.getByRole("textbox") as HTMLInputElement;

    fireEvent.change(input, { target: { value: "hello" } });

    expect(input.value).toBe("hello");
  });

  test("typing updates the DOM styling for characters", () => {
    render(<Home />);

    const input = screen.getByRole("textbox");

    fireEvent.change(input, { target: { value: "a" } });

    const styledLetter = document.querySelector('[style*="color"]');

    expect(styledLetter).toBeTruthy();
  });

  test("incorrect overflow containers exist", () => {
    render(<Home />);

    const overflow = document.querySelectorAll(".incorrect-overflow");

    expect(overflow.length).toBeGreaterThan(0);
  });

});