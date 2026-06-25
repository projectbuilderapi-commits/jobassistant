import {
  Check,
} from "lucide-react";

import {
  useTheme,
} from "../../contexts/ThemeContext";

const themes = [
  {
    name: "dark",
    color: "#3b82f6",
  },
  {
    name: "blue",
    color: "#2563eb",
  },
  {
    name: "purple",
    color: "#8b5cf6",
  },
  {
    name: "emerald",
    color: "#10b981",
  },
  {
    name: "light",
    color: "#64748b",
  },
] as const;

const ThemeController = () => {
  const {
    theme,
    setTheme,
  } = useTheme();

  return (
    <div>
      <h2
        className="
          text-base
          lg:text-lg
          font-semibold
          mb-4
        "
        style={{
          color: "var(--text)",
        }}
      >
        Choose Theme
      </h2>

      <div
        className="
          grid
          grid-cols-2
          lg:grid-cols-3
          gap-4
        "
      >
        {themes.map((item) => {
          const active =
            theme === item.name;

          return (
            <button
              key={item.name}
              onClick={() =>
                setTheme(item.name)
              }
              className="
                p-4
                rounded-3xl
                border
                transition-all
                text-left
              "
              style={{
                backgroundColor:
                  "var(--card)",

                borderColor:
                  active
                    ? "var(--primary)"
                    : "var(--border)",
              }}
            >
              <div
                className="
                  flex
                  justify-between
                  items-center
                  mb-4
                "
              >
                <div
                  className="
                    w-10
                    h-10
                    rounded-full
                  "
                  style={{
                    backgroundColor:
                      item.color,
                  }}
                />

                {active && (
                  <Check
                    size={18}
                    color="var(--primary)"
                  />
                )}
              </div>

              <h3
                className="
                  text-sm
                  font-semibold
                  capitalize
                "
                style={{
                  color:
                    "var(--text)",
                }}
              >
                {item.name}
              </h3>

              <p
                className="
                  text-xs
                  mt-1
                "
                style={{
                  color:
                    "var(--muted)",
                }}
              >
                {active
                  ? "Currently Active"
                  : "Select Theme"}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ThemeController;