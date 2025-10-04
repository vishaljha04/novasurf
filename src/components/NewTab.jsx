import React from "react";

export default function NewTab({ onSearch }) {
  const [query, setQuery] = React.useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query);
  };

  const quickLinks = [
    { name: "YouTube", url: "https://youtube.com", color: "red-500" },
    { name: "GitHub", url: "https://github.com", color: "gray-500" },
    { name: "Reddit", url: "https://reddit.com", color: "orange-500" },
    { name: "X", url: "https://x.com", color: "blue-500" },
  ];

  return (
    <div className="flex flex-col items-center justify-center w-full min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-gray-200 select-none px-4 ">
      {/* Logo / Branding */}
      <h1 className="text-5xl sm:text-6xl font-bold text-emerald-400 mb-10 tracking-tight">
        Novasurf
      </h1>

      {/* Search Box */}
      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-xl bg-gray-800 rounded-full border border-gray-700 shadow-md overflow-hidden transition-shadow hover:shadow-lg"
      >
        <input
          type="text"
          placeholder="Search Google or type a URL"
          className="flex-1 bg-transparent px-6 py-3 sm:py-4 text-gray-200 placeholder-gray-400 focus:outline-none text-sm sm:text-base"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          type="submit"
          className="px-6 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold transition-colors"
        >
          Search
        </button>
      </form>

      {/* Quick Links */}
      <div className="flex flex-wrap justify-center gap-6 mt-14">
        {quickLinks.map((link) => (
          <button
            key={link.url}
            onClick={() => onSearch(link.url)}
            className="flex flex-col items-center transition transform hover:scale-105 hover:text-white"
          >
            <div
              className={`w-16 h-16 sm:w-20 sm:h-20 bg-gray-800 rounded-full flex items-center justify-center text-lg sm:text-xl font-bold text-${link.color} shadow-md hover:shadow-lg transition`}
            >
              {link.name[0]}
            </div>
            <span className="mt-2 text-xs sm:text-sm">{link.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
