const THEME_STORAGE_KEY = "postly-theme";

const getSystemTheme = () => {
  if (!window.matchMedia) {
    return "light";
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

const getStoredTheme = () => {
  const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  return storedTheme === "dark" || storedTheme === "light" ? storedTheme : null;
};

const resolveInitialTheme = () => {
  const storedTheme = getStoredTheme();
  return storedTheme || getSystemTheme();
};

const applyTheme = (theme) => {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.setAttribute("data-theme", theme);
};

const initializeTheme = () => {
  const initialTheme = resolveInitialTheme();
  applyTheme(initialTheme);
  return initialTheme;
};

const persistTheme = (theme) => {
  localStorage.setItem(THEME_STORAGE_KEY, theme);
};

export {
  THEME_STORAGE_KEY,
  getSystemTheme,
  getStoredTheme,
  resolveInitialTheme,
  applyTheme,
  initializeTheme,
  persistTheme,
};
