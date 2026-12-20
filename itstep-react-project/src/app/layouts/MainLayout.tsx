import { Suspense } from "react";
import { Outlet } from "react-router";

import { useThemeState } from "@/features/theme-switch";

import Header from "./Header";

export function MainLayout() {
  const theme = useThemeState();

  return (
    <div
      className={`flex flex-col min-h-dvh gap-4 ${theme === "light" ? "bg-gray-50 text-black" : "bg-slate-800 text-white"}`}
    >
      <Header />
      <main>
        <Suspense fallback={<div>Завантаження сторінки</div>}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}
