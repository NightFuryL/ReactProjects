import Header from "@/components/Header";
import { useThemeState } from "@/context/ThemeContext";
import { Outlet } from "react-router";

export default function MainLayout() {
  const theme = useThemeState();

  return (
    <div
      className={`flex flex-col min-h-dvh gap-4 ${theme === "light" ? "bg-gray-50 text-black" : "bg-slate-800 text-white"}`}
    >
      <Header />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
