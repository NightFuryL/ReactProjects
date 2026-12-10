import { configureStore } from "@reduxjs/toolkit";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { MemoryRouter, Route, Routes } from "react-router";
import { describe, expect, it } from "vitest";

import { userReducer } from "@/entities/user";

import { LoginForm } from "./LoginForm";

function renderLoginForm() {
  const store = configureStore({
    reducer: {
      user: userReducer,
    },
  });
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });

  render(
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={["/login"]}>
          <Routes>
            <Route path="/login" element={<LoginForm />} />
            <Route path="/dashboard" element={<div>Дашборд студента</div>} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>
    </Provider>,
  );

  return { store, queryClient };
}

describe("LoginForm", () => {
  it("відображає заголовок, поля форми з початковими значеннями та кнопку входу", () => {
    renderLoginForm();

    expect(
      screen.getByRole("heading", { name: "Ласкаво просимо!" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("E-mail")).toHaveValue("lvumba@gmail.com");
    expect(screen.getByLabelText("Пароль")).toHaveValue("SecretPassword123");
    expect(screen.getByRole("button", { name: "Увійти" })).toBeInTheDocument();
  });

  it("показує повідомлення валідації при некоректних даних", async () => {
    const user = userEvent.setup();
    renderLoginForm();

    const emailInput = screen.getByLabelText("E-mail");
    const passwordInput = screen.getByLabelText("Пароль");

    await user.clear(emailInput);
    await user.type(emailInput, "not-an-email");
    await user.clear(passwordInput);
    await user.type(passwordInput, "123");
    await user.click(screen.getByRole("button", { name: "Увійти" }));

    expect(await screen.findByText("Невірний формат пошти")).toBeInTheDocument();
    expect(
      await screen.findByText("Пароль має бути не менше 8 символів"),
    ).toBeInTheDocument();
  });

  it("відправляє запит входу через MSW, оновлює стан користувача та перенаправляє на дашборд", async () => {
    const user = userEvent.setup();
    const { store } = renderLoginForm();

    const emailInput = screen.getByLabelText("E-mail");
    await user.clear(emailInput);
    await user.type(emailInput, "student@itstep.org");
    await user.click(screen.getByRole("button", { name: "Увійти" }));

    expect(await screen.findByText("Дашборд студента")).toBeInTheDocument();
    expect(store.getState().user.profile.email).toBe("student@itstep.org");
  });
});
