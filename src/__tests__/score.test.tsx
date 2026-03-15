import { render, screen } from "@testing-library/react";
import Score from "../components/score/score";

describe("Score component", () => {
  test("displays correct score and WPM", () => {
    render(<Score score={5} wpm={40} />);

    expect(screen.getByText(/Correct Words: 5/i)).toBeInTheDocument();
    expect(screen.getByText(/Words\/min: 40/i)).toBeInTheDocument();
  });
});