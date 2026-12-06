import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Theme = "light" | "dark";

const THEME_STORAGE_KEY = "app-theme";

function getInitialTheme(): Theme {
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  return saved === "dark" || saved === "light" ? saved : "light";
}

const ThemeStateContext = createContext<Theme | null>(null);
const ThemeDispatchContext = createContext<(() => void) | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  return (
    <ThemeStateContext value={theme}>
      <ThemeDispatchContext value={toggleTheme}>
        {children}
      </ThemeDispatchContext>
    </ThemeStateContext>
  );
}

export function useThemeState() {
  const context = useContext(ThemeStateContext);
  if (!context) {
    throw new Error("useThemeState must be used within a ThemeProvider");
  }
  return context;
}

export function useThemeDispatch() {
  const context = useContext(ThemeDispatchContext);
  if (!context) {
    throw new Error("useThemeDispatch must be used within a ThemeProvider");
  }
  return context;
}
