import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  EllipsisVertical,
  Home,
  Moon,
  RotateCcw,
  Sun,
} from "lucide-react";
import AddressBar from "./BrowserHeader/AddressBar";

export default function BrowserHeader() {
  const [url, setUrl] = useState("");
  const [night, setNight] = useState(true);
  const handleGo = () => {
    Electron.electronAPI.loadURL(url);
  };

  return (
    <header className="flex items-center justify-between gap-3 p-2 bg-[#2e2e2e] shadow-md">
      <div className=" items-center justify-between gap-3 hidden md:flex lg:flex">
        <button
          title="previous"
          className="p-1.5 hover:bg-[#1e1e1e]  rounded-full transition ease-in"
        >
          <ArrowLeft size={16} />
        </button>
        <button
          title="forword"
          className="p-2 hover:bg-[#1e1e1e] rounded-full transition ease-in"
        >
          <ArrowRight size={16} />
        </button>
        <button className="p-2 hover:bg-[#1e1e1e] rounded-full transition ease-in">
          <RotateCcw size={16} />
        </button>
        <button className="p-2 hover:bg-[#1e1e1e] rounded-full transition ease-in">
          <Home size={16} />
        </button>
      </div>

      <AddressBar />

      <div className="flex items-center justify-center">
        <button
          onClick={() => {
            setNight(!night);
          }}
          className="p-2 hover:bg-[#1e1e1e] rounded-full transition ease-in"
        >
          {night ? <Moon size={15} /> : <Sun size={15} />}
        </button>

        <button className="p-2 hover:bg-[#1e1e1e] rounded-full transition ease-in">
          <EllipsisVertical size={15} />
        </button>
      </div>
    </header>
  );
}
