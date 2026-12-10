import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { StudyReminder } from "./StudyReminder";

describe("StudyReminder", () => {
  it("відображає початкові поля та кнопку встановлення таймера без кнопки скасування", () => {
    render(<StudyReminder />);

    expect(
      screen.getByPlaceholderText("Введіть нагадування..."),
    ).toHaveValue("хуки ");
    expect(screen.getByRole("spinbutton")).toHaveValue(5);
    expect(
      screen.getByRole("button", { name: "Встановити таймер" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Скасувати" }),
    ).not.toBeInTheDocument();
  });

  it("дозволяє змінити текст нагадування", async () => {
    const user = userEvent.setup();
    render(<StudyReminder />);

    const textInput = screen.getByPlaceholderText("Введіть нагадування...");
    await user.clear(textInput);
    await user.type(textInput, "Повторити Redux Toolkit");

    expect(textInput).toHaveValue("Повторити Redux Toolkit");
  });

  it("запускає та скасовує таймер із відповідною зміною кнопок", async () => {
    const user = userEvent.setup();
    render(<StudyReminder />);

    await user.click(screen.getByRole("button", { name: "Встановити таймер" }));

    expect(
      screen.getByRole("button", { name: "Перезапустити таймер" }),
    ).toBeInTheDocument();

    const cancelButton = screen.getByRole("button", { name: "Скасувати" });
    expect(cancelButton).toBeInTheDocument();

    await user.click(cancelButton);

    expect(
      screen.getByRole("button", { name: "Встановити таймер" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Скасувати" }),
    ).not.toBeInTheDocument();
  });
});
