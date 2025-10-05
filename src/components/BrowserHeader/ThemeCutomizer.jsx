import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";

export default function ThemeCustomizer() {
  const { theme, setTheme, accent, setAccent } = useContext(ThemeContext);

  const colors = [
    "#2563eb", // blue
    "#16a34a", // green
    "#dc2626", // red
    "#9333ea", // purple
    "#0891b2", // cyan
    "#eab308", // yellow
  ];

  const modes = ["light", "dark", "system"];

  return (
    <div className="p-4 bg-gray-100 dark:bg-neutral-800 rounded-lg w-72 border dark:border-neutral-700 space-y-4">
      <h2 className="text-base font-semibold dark:text-white">Appearance</h2>

      <div className="flex justify-around">
        {modes.map((m) => (
          <button
            key={m}
            onClick={() => setTheme(m === "system" ? getSystemTheme() : m)}
            className={`px-3 py-1 rounded-md capitalize font-medium ${
              theme === m
                ? "bg-accent text-white"
                : "bg-gray-200 dark:bg-neutral-700 text-gray-800 dark:text-gray-200"
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <div>
        <p className="text-sm font-medium mb-2 dark:text-gray-300">
          Color palette
        </p>
        <div className="grid grid-cols-6 gap-2">
          {colors.map((c) => (
            <button
              key={c}
              onClick={() => setAccent(c)}
              className={`w-8 h-8 rounded-full border-2 transition ${
                accent === c ? "border-accent scale-110" : "border-transparent"
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function getSystemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}
