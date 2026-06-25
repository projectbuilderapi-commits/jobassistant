import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Theme =
  | "dark"
  | "blue"
  | "purple"
  | "emerald"
  | "light";

type ThemeContextType = {
  theme: Theme;
  setTheme: (
    theme: Theme
  ) => void;
};

const ThemeContext =
  createContext<
    ThemeContextType | undefined
  >(undefined);

const themes: Theme[] = [
  "dark",
  "blue",
  "purple",
  "emerald",
  "light",
];

const applyTheme = (
  theme: Theme
) => {
  const root =
    document.documentElement;

  switch (theme) {
    case "dark":
      root.style.setProperty(
        "--bg",
        "#0f172a"
      );
      root.style.setProperty(
        "--card",
        "#1e293b"
      );
      root.style.setProperty(
        "--text",
        "#ffffff"
      );
      root.style.setProperty(
        "--primary",
        "#3b82f6"
      );
      root.style.setProperty(
        "--muted",
        "#94a3b8"
      );
      root.style.setProperty(
        "--border",
        "#334155"
      );
      break;

    case "blue":
      root.style.setProperty(
        "--bg",
        "#0c1426"
      );
      root.style.setProperty(
        "--card",
        "#172554"
      );
      root.style.setProperty(
        "--text",
        "#ffffff"
      );
      root.style.setProperty(
        "--primary",
        "#2563eb"
      );
      root.style.setProperty(
        "--muted",
        "#93c5fd"
      );
      root.style.setProperty(
        "--border",
        "#1e40af"
      );
      break;

    case "purple":
      root.style.setProperty(
        "--bg",
        "#1e1033"
      );
      root.style.setProperty(
        "--card",
        "#312e81"
      );
      root.style.setProperty(
        "--text",
        "#ffffff"
      );
      root.style.setProperty(
        "--primary",
        "#8b5cf6"
      );
      root.style.setProperty(
        "--muted",
        "#c4b5fd"
      );
      root.style.setProperty(
        "--border",
        "#4c1d95"
      );
      break;

    case "emerald":
      root.style.setProperty(
        "--bg",
        "#022c22"
      );
      root.style.setProperty(
        "--card",
        "#064e3b"
      );
      root.style.setProperty(
        "--text",
        "#ffffff"
      );
      root.style.setProperty(
        "--primary",
        "#10b981"
      );
      root.style.setProperty(
        "--muted",
        "#a7f3d0"
      );
      root.style.setProperty(
        "--border",
        "#065f46"
      );
      break;

    case "light":
      root.style.setProperty(
        "--bg",
        "#f8fafc"
      );
      root.style.setProperty(
        "--card",
        "#ffffff"
      );
      root.style.setProperty(
        "--text",
        "#0f172a"
      );
      root.style.setProperty(
        "--primary",
        "#2563eb"
      );
      root.style.setProperty(
        "--muted",
        "#64748b"
      );
      root.style.setProperty(
        "--border",
        "#e2e8f0"
      );
      break;
  }
};

export const ThemeProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [theme, setTheme] =
    useState<Theme>(() => {
      const saved =
        localStorage.getItem(
          "theme"
        );

      return themes.includes(
        saved as Theme
      )
        ? (saved as Theme)
        : "dark";
    });

  useEffect(() => {
    localStorage.setItem(
      "theme",
      theme
    );

    applyTheme(theme);
  }, [theme]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context =
    useContext(ThemeContext);

  if (!context) {
    throw new Error(
      "useTheme must be used inside ThemeProvider"
    );
  }

  return context;
};