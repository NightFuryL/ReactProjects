import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { FocusTimer } from "./FocusTimer";

describe("FocusTimer", () => {
  it("відображає початковий стан: заголовок, час 00:00 та кнопку Start", () => {
    render(<FocusTimer />);

    expect(
      screen.getByRole("heading", { name: "Таймер фокусування" }),
    ).toBeInTheDocument();
    expect(screen.getByText("00:00")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Start" })).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Stop" }),
    ).not.toBeInTheDocument();
  });

  it("змінює кнопку Start на Stop після кліку", async () => {
    const user = userEvent.setup();
    render(<FocusTimer />);

    const startButton = screen.getByRole("button", { name: "Start" });
    await user.click(startButton);

    expect(screen.getByRole("button", { name: "Stop" })).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Start" }),
    ).not.toBeInTheDocument();
  });

  it("дозволяє ввести нотатку та очищає її після натискання Reset", async () => {
    const user = userEvent.setup();
    render(<FocusTimer />);

    const noteInput = screen.getByLabelText("Що ви встигли вивчити?");
    await user.type(noteInput, "Написав компонентні тести на Vitest");

    expect(noteInput).toHaveValue("Написав компонентні тести на Vitest");

    const resetButton = screen.getByRole("button", { name: "Reset" });
    await user.click(resetButton);

    expect(noteInput).toHaveValue("");
  });
});
