import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from "../App";

test("renders timer", () => {
  render(<App />);
  const timer = screen.getByText("59");
  expect(timer).toBeInTheDocument();
});

test("renders the typing game input", () => {
  render(<App />);
  const input = screen.getByRole("textbox");
  expect(input).toBeInTheDocument();
});

test("displays words to type", () => {
  render(<App />);
  const words = document.querySelectorAll(".word");
  expect(words.length).toBeGreaterThan(0);
});

test("user can type in the input field", () => {
  render(<App />);
  const input = screen.getByRole("textbox");

  fireEvent.change(input, { target: { value: "hello" } });

  expect(input).toHaveValue("hello");
});

test("letters are rendered inside words", () => {
  render(<App />);
  const letters = document.querySelectorAll(".word_inner");

  expect(letters.length).toBeGreaterThan(0);
});