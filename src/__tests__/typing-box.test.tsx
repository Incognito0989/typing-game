import { render, screen, fireEvent } from "@testing-library/react";
import TypingBox from "../components/typing-box/typing-box";

describe("TypingBox component", () => {
  test("renders input box", () => {
    render(<TypingBox onChange={() => {}} />);

    const input = screen.getByRole("textbox");
    expect(input).toBeInTheDocument();
  });

  test("calls onChange when user types", () => {
    const handleChange = jest.fn();
    render(<TypingBox onChange={handleChange} />);

    const input = screen.getByRole("textbox");

    fireEvent.change(input, { target: { value: "hello" } });

    expect(handleChange).toHaveBeenCalled();
  });
});