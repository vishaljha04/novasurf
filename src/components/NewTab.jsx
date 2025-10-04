import React from "react";

export default function NewTab({ onSearch }) {
  const [query, setQuery] = React.useState("");
  const [time, setTime] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSubmit(e);
    }
  };

  const quickLinks = [
    {
      name: "YouTube",
      url: "https://youtube.com",
      icon: "▶",
      gradient: "from-red-500 to-red-600",
    },
    {
      name: "GitHub",
      url: "https://github.com",
      icon: "⚡",
      gradient: "from-gray-600 to-gray-700",
    },
    {
      name: "Reddit",
      url: "https://reddit.com",
      icon: "R",
      gradient: "from-orange-500 to-orange-600",
    },
    {
      name: "X",
      url: "https://x.com",
      icon: "𝕏",
      gradient: "from-blue-500 to-blue-600",
    },
  ];

  const formatTime = () => {
    return time.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  };

  const formatDate = () => {
    return time.toLocaleDateString("en-IN", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getGreeting = () => {
    const hour = time.getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    if (hour < 21) return "Good Evening";
    return "Good Night";
  };

  return (
    <div className="relative flex flex-col items-center justify-center w-full min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950 text-white overflow-hidden px-4">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div
          className="absolute top-40 right-10 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute -bottom-20 left-1/3 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center w-full max-w-4xl">
        {/* Time & Greeting */}
        <div className="text-center mb-8 transition-opacity duration-1000 opacity-100">
          <h1 className="text-5xl sm:text-7xl font-bold mb-2 bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent animate-pulse">
            {formatTime()}
          </h1>
          <p className="text-lg sm:text-xl text-purple-200 font-light mb-1">
            {getGreeting()}
          </p>
          <p className="text-sm text-purple-300 opacity-70">{formatDate()}</p>
        </div>

        {/* Search Box */}
        <div className="w-full max-w-2xl mb-16 group">
          <div className="relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
            <div className="relative flex bg-slate-900 bg-opacity-50 backdrop-blur-xl rounded-full border border-purple-500 border-opacity-30 overflow-hidden shadow-2xl">
              <input
                type="text"
                placeholder="Search the web or enter URL..."
                className="flex-1 bg-transparent px-5 py-3 sm:py-3 text-white placeholder-purple-300 placeholder-opacity-50 focus:outline-none text-base sm:text-lg"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <button
                onClick={handleSubmit}
                className="px-6 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold transition-all duration-300 transform hover:scale-105"
              >
                →
              </button>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap justify-center gap-8">
          {quickLinks.map((link) => (
            <button
              key={link.url}
              onClick={() => onSearch(link.url)}
              className="group flex flex-col items-center transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative">
                <div
                  className={`absolute -inset-1 bg-gradient-to-r ${link.gradient} rounded-2xl blur opacity-50 group-hover:opacity-100 transition duration-300`}
                ></div>
                <div
                  className={`relative w-15 h-15 sm:w-15 sm:h-15 bg-gradient-to-br ${link.gradient} rounded-2xl flex items-center justify-center text-2xl sm:text-3xl font-bold text-white shadow-xl transform group-hover:scale-110 transition-all duration-300`}
                >
                  {link.icon}
                </div>
              </div>
              <span className="mt-3 text-sm sm:text-base font-medium text-purple-200 group-hover:text-white transition-colors">
                {link.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
