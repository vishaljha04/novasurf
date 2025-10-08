import { Search, Star, StarIcon, StarOff } from "lucide-react";
import { useState } from "react";

export default function AddressBar({ url, setUrl, handleGo }) {
  const [bookmark,setBookmark] = useState(false);
  return (
    <div className="flex items-center w-full max-w-4xl bg-secondary pl-4 rounded-full shadow-sm border-secondary">
      <input
        type="text"
        value={url}
        title="input"
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Search Google or type a URL"
        className="flex-1 bg-transparent text-sm text-text placeholder-gray-400 px-1 focus:outline-none focus:ring-0 focus:placeholder-gray-500 py-2 border-sec"
      />

      <button
        onClick={()=>setBookmark(!bookmark)}
        className=" rounded-r-full  transition ease-in hover:bg-primary p-1.5 rounded-full mr-1"
        title="Bookmark"
      >
        {bookmark ? <StarIcon size={16} className="text-text transition-colors" /> : <StarOff size={16} className="text-text transition-colors"/>}
      </button>
    </div>
  );
}
