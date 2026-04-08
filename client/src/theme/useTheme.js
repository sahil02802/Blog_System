import { useEffect, useMemo, useState } from "react";
import {
  applyTheme,
  getStoredTheme,
  getSystemTheme,
  initializeTheme,
  persistTheme,
} from "./theme";

function useTheme() {
  const initialStoredTheme = getStoredTheme();
  const [theme, setTheme] = useState(() => initializeTheme());
  const [hasUserPreference, setHasUserPreference] = useState(
    Boolean(initialStoredTheme),
  );

  useEffect(() => {
    applyTheme(theme);
    if (hasUserPreference) {
      persistTheme(theme);
    }
  }, [theme, hasUserPreference]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const syncWithSystem = (event) => {
      if (getStoredTheme()) {
        return;
      }

      const nextTheme = event.matches ? "dark" : "light";
      setTheme(nextTheme);
    };

    mediaQuery.addEventListener("change", syncWithSystem);

    return () => {
      mediaQuery.removeEventListener("change", syncWithSystem);
    };
  }, []);

  const toggleTheme = () => {
    setHasUserPreference(true);
    setTheme((prevTheme) => (prevTheme === "dark" ? "light" : "dark"));
  };

  const isDark = useMemo(() => theme === "dark", [theme]);

  return {
    theme,
    isDark,
    toggleTheme,
    setTheme,
    systemTheme: getSystemTheme(),
  };
}

export default useTheme;
