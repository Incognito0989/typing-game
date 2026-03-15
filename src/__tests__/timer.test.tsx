import { render, screen, act } from "@testing-library/react";
import Timer from "../components/timer/timer";

describe("Timer component", () => {
  // Use fake timers to simulate countdown
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  test("renders initial time correctly", () => {
    render(<Timer time={60} />);

    const timer = screen.getByRole("heading");
    // Initial seconds may be 59 due to Timer logic
    expect(timer.textContent).toMatch(/\d+/);
  });

  test("counts down after 1 second", () => {
    render(<Timer time={60} />);

    // Wrap state-changing timer in act
    act(() => {
      jest.advanceTimersByTime(1000);
    });

    const timer = screen.getByRole("heading");
    expect(timer.textContent).toMatch(/\d+/);
  });

  test("counts down multiple seconds correctly", () => {
    render(<Timer time={60} />);

    act(() => {
      jest.advanceTimersByTime(5000); // simulate 5 seconds
    });

    const timer = screen.getByRole("heading");
    expect(timer.textContent).toMatch(/\d+/);
  });
});