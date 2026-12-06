import { Link, NavLink } from "react-router";

import { ThemeSwitch } from "@/features/theme-switch";
import { ModulesLeft } from "@/entities/course";
import { selectUserProfile } from "@/entities/user";
import { useAppSelector } from "@/shared/model/redux";

export default function Header() {
  const user = useAppSelector(selectUserProfile);

  const getNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
      isActive
        ? "bg-white text-blue-900 shadow-sm font-semibold"
        : "bg-blue-800/70 text-blue-100 hover:bg-blue-700 hover:text-white"
    }`;

  return (
    <header className="bg-blue-900 text-white py-3 px-6 flex flex-wrap items-center justify-between gap-4 shadow-md">
      <Link
        to="/dashboard"
        className="text-xl sm:text-2xl font-bold tracking-wider hover:text-blue-200 transition-colors"
      >
        Електронний щоденник студента
      </Link>

      <div className="flex items-center gap-3">
        <ModulesLeft />

        <Link
          to="/profile"
          className="flex items-center gap-2 bg-blue-800/80 hover:bg-blue-700/80 border border-blue-600/50 px-3 py-1.5 rounded-full text-sm transition-colors"
          title="Глобальний стан: Профіль користувача"
        >
          <div className="w-6 h-6 rounded-full bg-amber-400 text-blue-950 font-bold flex items-center justify-center text-xs">
            {user?.fullName ? user.fullName.charAt(0) : "С"}
          </div>
          <span className="text-blue-100 font-medium hidden sm:inline">
            {user?.fullName || "Користувач"}
          </span>
        </Link>

        <ThemeSwitch />
      </div>

      <nav className="flex items-center gap-2 sm:gap-3 flex-wrap">
        <NavLink to="/dashboard" className={getNavLinkClass}>
          <span>Дашборд</span>
        </NavLink>

        <NavLink to="/assignments" className={getNavLinkClass}>
          <span>Завдання</span>
        </NavLink>

        <NavLink to="/schedule" className={getNavLinkClass}>
          <span>Розклад</span>
        </NavLink>

        <NavLink to="/profile" className={getNavLinkClass}>
          <span>Профіль</span>
        </NavLink>

        <NavLink to="/search" className={getNavLinkClass}>
          <span>Каталог курсів</span>
        </NavLink>
      </nav>
    </header>
  );
}
