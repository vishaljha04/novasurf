import { Search } from "lucide-react";

export default function AddressBar({ url, setUrl, handleGo }) {
  return (
    <div className="flex items-center w-full max-w-4xl bg-[#2a2a2a] pl-4 rounded-full shadow-sm border border-[#3a3a3a]/70">

      <input
        type="text"
        value={url}
        title="input"
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Search Google or type a URL"
        className="flex-1 bg-transparent text-sm text-gray-100 placeholder-gray-400 px-1 py-2
                   focus:outline-none focus:ring-0 focus:placeholder-gray-500"
      />

      <button
        onClick={handleGo}
        className="px-5 py-[10px] border-l border-gray-600/70 hover:bg-[#1e1e1e] rounded-r-full  transition ease-in"
        title="Search"
      >
        <Search size={16} className="text-gray-300 hover:text-white transition-colors" />
      </button>
    </div>
  );
}