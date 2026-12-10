import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { StudyLogs } from "./StudyLogs";

describe("StudyLogs", () => {
  it("відображає кнопки з переданою назвою курсу та приховує історію за замовчуванням", () => {
    render(<StudyLogs courseTitle="TypeScript Pro" lessonNumber={3} />);

    expect(
      screen.getByRole("button", { name: "Пройти урок (TypeScript Pro)" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Показати історію логів" }),
    ).toBeInTheDocument();
    expect(screen.queryByText("Логів ще немає.")).not.toBeInTheDocument();
  });

  it("показує повідомлення про відсутність логів і перемикає текст кнопки", async () => {
    const user = userEvent.setup();
    render(<StudyLogs />);

    await user.click(
      screen.getByRole("button", { name: "Показати історію логів" }),
    );

    expect(screen.getByText("Логів ще немає.")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Приховати історію логів" }),
    ).toBeInTheDocument();
  });

  it("додає запис після проходження уроку, викликає onCompleteLesson та відображає лог", async () => {
    const user = userEvent.setup();
    const onCompleteLesson = vi.fn();
    render(
      <StudyLogs
        courseTitle="React Frontend"
        lessonNumber={2}
        onCompleteLesson={onCompleteLesson}
      />,
    );

    await user.click(
      screen.getByRole("button", { name: "Пройти урок (React Frontend)" }),
    );
    expect(onCompleteLesson).toHaveBeenCalledTimes(1);

    await user.click(
      screen.getByRole("button", { name: "Показати історію логів" }),
    );

    expect(screen.queryByText("Логів ще немає.")).not.toBeInTheDocument();
    expect(
      screen.getByText(/Пройдено урок №2 курсу 'React Frontend'/),
    ).toBeInTheDocument();
  });
});
