import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import { Outlet } from "react-router";

import { useThemeState } from "@/features/theme-switch";

import Header from "./Header";

function PageLoader() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 text-gray-500">
      <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      <span className="text-sm font-medium">Завантаження сторінки...</span>
    </div>
  );
}

export function MainLayout() {
  const theme = useThemeState();

  return (
    <div
      className={`flex flex-col min-h-dvh gap-4 ${theme === "light" ? "bg-gray-50 text-black" : "bg-slate-800 text-white"}`}
    >
      <Header />
      <main>
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}
