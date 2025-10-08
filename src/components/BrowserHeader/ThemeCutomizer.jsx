import { Check, Sun, Moon } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
export default function ThemeCustomizer(showPallete, setShowPallete) {
  const { mode, toggleMode, selectedPalette, changePalette, activeSet } =
    useTheme();

  return (
    <div className=" bg-primary flex items-center justify-center p-5 rounded-xl">
      <div className="w-full max-w-md bg-secondary rounded-lg shadow-2xl">
        <div className="flex items-center justify-between p-2 border-b border-gray-700">
          <h2 className="text-text text-sm font-medium hover:bg-primary transition-all ease-in px-2 py-1 rounded-2xl">
            Customise
          </h2>
        </div>

        <div className="p-6">
          <div className="mb-3">
            <h3 className="text-text text-sm font-medium mb-3 ml-2">
              Appearance
            </h3>

            <div className="flex gap-2 mb-4 border rounded-3xl p-1 bg-primary">
              <button
                onClick={() => toggleMode()}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full transition-all ${
                  mode === "light"
                    ? "bg-primary text-text"
                    : "bg-primary text-gray-300 hover:bg-secondary"
                }`}
              >
                {mode === "light" ? <Sun size={14} /> : <Moon size={14} />}
                <span className="text-xs capitalize">{mode}</span>
              </button>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-6">
              {activeSet.map((palette, index) => (
                <button
                  key={index}
                  onClick={() => changePalette(index)}
                  className="relative aspect-square rounded-full overflow-hidden transition-transform hover:scale-105"
                  style={{
                    background: `conic-gradient(from 0deg, ${palette[0]} 0deg 90deg,
                      ${palette[1]} 90deg 180deg,
                       ${palette[2]} 180deg 270deg,
                        ${palette[3]} 270deg 360deg)`,
                  }}
                >
                  {selectedPalette === index && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/70 ">
                      <Check size={20} className="text-white" />
                    </div>
                  )}
                  {index === 0 && (
                    <div className="text-black text-xs px-2 py-0.5 rounded">
                      Default
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
