import { Palette } from "lucide-react";
import React, { useState } from "react";
import ThemeCustomizer from "./BrowserHeader/ThemeCutomizer";
import { useTheme } from "../context/ThemeContext";

export default function NewTab({ onSearch }) {
  const [query, setQuery] = React.useState("");
  const [time, setTime] = React.useState(new Date());
  const [showPallete, setShowPallete] = useState(false);
  const { palette } = useTheme();
  const [primary, secondary, accent, text] = palette;
  // === centralized color scheme (easy theming) ===
  const theme = {
    card: "bg-primary backdrop-blur-xl border ",
    accent: "bg-accent",
    textPrimary: "text-text",
    textSecondary: "text-text",
  };

  // === live clock ===
  React.useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = () =>
    time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const formatDate = () =>
    time.toLocaleDateString([], {
      weekday: "short",
      month: "long",
      day: "numeric",
    });

  const getGreeting = () => {
    const hour = time.getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    if (hour < 21) return "Good Evening";
    return "Good Night";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query);
  };

  const quickLinks = [
    { name: "YouTube", url: "https://youtube.com", icon: "▶" },
    { name: "GitHub", url: "https://github.com", icon: "⚡" },
    { name: "Reddit", url: "https://reddit.com", icon: "R" },
    { name: "X", url: "https://x.com", icon: "𝕏" },
  ];

  return (
    <div
      className={`min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br px-4 transition-colors overflow-hidden bg-theme `}
      // style={{ background: secondary, color: text }}
    >
      {showPallete && (
        <div
          className="fixed inset-0 "
          onClick={() => {
            setShowPallete(false);
          }}
        ></div>
      )}
      {showPallete && (
        <div className="fixed sm:absolute sm:top-[5.61rem] sm:right-0 sm:w-1/3 w-full bottom-0 sm:bg-transparent backdrop-blur-md sm:backdrop-blur-none  z-20 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ">
          <ThemeCustomizer
            setShowPallete={setShowPallete}
            showPallete={showPallete}
          />
        </div>
      )}
      <button
        onClick={() => setShowPallete(!showPallete)}
        className="absolute bottom-5 right-5 hover:bg-primary  p-3 rounded-full cursor-pointer z-20 text-text"
      >
        <Palette size={16} />
      </button>
      {/* ———Content Wrapper——— */}
      <div
        className={`flex flex-col items-center space-y-12 w-full max-w-4xl transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] 
        transform ${
          showPallete
            ? "sm:translate-x-[-15rem] sm:scale-95 opacity-90"
            : "sm:translate-x-0 sm:scale-100 opacity-100"
        }`}
      >
        {/* Clock and Greeting */}
        <div className="text-center space-y-2">
          <h1 className="text-6xl font-semibold bg-gradient-to-r bg-accent text-transparent bg-clip-text">
            {formatTime()}
          </h1>
          <p className="text-lg font-light">{getGreeting()}</p>
          <p className={`text-sm ${theme.textSecondary}`}>{formatDate()}</p>
        </div>

        {/* Search bar */}
        <form
          onSubmit={handleSubmit}
          className={`w-full max-w-xl rounded-full flex items-center overflow-hidden ${theme.card} transition duration-300 hover:border-white/20`}
        >
          <input
            type="text"
            placeholder="Search or enter address"
            className="flex-1 px-6 py-3 bg-transparent text-text placeholder-gray-400 outline-none"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>

        {/* Quick links */}
        <div className="flex flex-wrap justify-center gap-8 mt-2">
          {quickLinks.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col items-center space-y-2"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br bg-accent text-2xl shadow-md transition-all group-hover:scale-110 group-hover:shadow-lg">
                {link.icon}
              </div>
              <span
                className={`text-sm ${theme.textSecondary} group-hover:text-white`}
              >
                {link.name}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
