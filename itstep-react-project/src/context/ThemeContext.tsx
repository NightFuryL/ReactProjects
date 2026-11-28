import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

type Theme = "light" | "dark";

const ThemeStateContext = createContext<Theme | null>(null);
const ThemeDispatchContext = createContext<(() => void) | null>(null);

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");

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
    throw new Error("useThemeState must be called from ThemeStateContext");
  }
  return context;
}

export function useThemeDispatch() {
  const context = useContext(ThemeDispatchContext);
  if (!context) {
    throw new Error(
      "useThemeDispatch must be called from ThemeDispatchContext",
    );
  }
  return context;
}
