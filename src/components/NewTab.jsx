import React from "react";

export default function NewTab({ onSearch }) {
  const [query, setQuery] = React.useState("");
  const [time, setTime] = React.useState(new Date());

  // === centralized color scheme (easy theming) ===
  const theme = {
    background: "from-slate-900 via-slate-950 to-black",
    card: "bg-white/5 backdrop-blur-xl border border-white/10",
    accent: "from-blue-500 to-purple-500",
    textPrimary: "text-white",
    textSecondary: "text-gray-400",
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
      className={`min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br ${theme.background} ${theme.textPrimary} px-4 transition-colors`}
    >
      {/* ———Content Wrapper——— */}
      <div className="flex flex-col items-center space-y-12 w-full max-w-4xl">
        {/* Clock and Greeting */}
        <div className="text-center space-y-2">
          <h1 className="text-6xl font-semibold bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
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
            className="flex-1 px-6 py-3 bg-transparent text-white placeholder-gray-400 outline-none"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="submit"
            className="px-6 py-3 font-semibold bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white transition-all duration-300"
          >
            →
          </button>
        </form>

        {/* Quick links */}
        <div className="flex flex-wrap justify-center gap-8 mt-4">
          {quickLinks.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col items-center space-y-2"
            >
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 text-2xl shadow-md transition-all group-hover:scale-110 group-hover:shadow-lg">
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
