import { Link, NavLink } from "react-router";
import ThemeSwitch from "./ThemeSwitch";
import ModulesLeft from "./ModulesLeft";

export default function Header() {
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

      <ModulesLeft />

      <ThemeSwitch />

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
