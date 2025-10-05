import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  EllipsisIcon,
  ExternalLink,
  Home,
  Moon,
  RotateCw,
  Shell,
  ShipWheel,
  Sun,
} from "lucide-react";
import AddressBar from "./BrowserHeader/AddressBar";
import ControlModal from "./BrowserHeader/ControlModal";

export default function BrowserHeader() {
  const [url, setUrl] = useState("");
  const [night, setNight] = useState(true);
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [bookmark, setBookmark] = useState(false);
  const [isReloading, setIsReloading] = useState(false);
  const handleGo = () => {
    Electron.electronAPI.loadURL(url);
  };
  const handleReload = () => {
    if (isReloading) return;
    setIsReloading(true);
    setTimeout(() => {
      setIsReloading(false);
      window.location.reload(); // custom reload for UI
    }, 1000);
  };
  return (
    <header className="flex items-center justify-between gap-3 p-2 bg-[#2e2e2e] shadow-md">
      <div className=" items-center justify-between gap-2 hidden md:flex lg:flex">
        <button
          title="Previous"
          className="p-1.5 hover:bg-[#1e1e1e]  rounded-full transition ease-in"
        >
          <ArrowLeft size={16} />
        </button>
        <button
          title="Forword"
          className="p-2 hover:bg-[#1e1e1e] rounded-full transition ease-in"
        >
          <ArrowRight size={16} />
        </button>
        <button
          title="Reload"
          onClick={handleReload}
          className="p-2 hover:bg-[#1e1e1e] rounded-full transition ease-in text-gray-300 hover:text-white"
        >
          <RotateCw
            size={16}
            className={`transition-transform duration-700 ${
              isReloading ? "animate-spin" : ""
            }`}
          />
        </button>

        <button
          title="Home"
          className="p-2 hover:bg-[#1e1e1e] rounded-full transition ease-in"
        >
          <Home size={16} />
        </button>
      </div>

      <AddressBar />

      <div className="flex items-center justify-center gap-2">
        <div className=" items-center justify-center gap-2 hidden md:flex lg:flex">
          <button
            title="Surf Mode"
            className="p-1.5 hover:bg-[#1e1e1e] rounded-full transition ease-in "
          >
            <ShipWheel color="#2b7fff" size={19} />
          </button>
          {false && (
            <button
              onClick={() => setBookmark(!bookmark)}
              className="p-2 hover:bg-[#1e1e1e] rounded-full transition ease-in text-gray-300 hover:text-white"
              title={bookmark ? "Remove Bookmark" : "Add Bookmark"}
            >
              {bookmark ? (
                <BookmarkCheck size={18} strokeWidth={1.8} />
              ) : (
                <Bookmark size={18} strokeWidth={1.8} />
              )}
            </button>
          )}
          <button
            title={night ? "Night Mode" : "Light Mode"}
            onClick={() => {
              setNight(!night);
            }}
            className="p-2 hover:bg-[#1e1e1e] rounded-full transition-all "
          >
            {night ? <Moon size={16} /> : <Sun size={16} color="#ffb900" />}
          </button>
        </div>
        <button
          title="Options"
          onClick={() => setShowCustomModal(!showCustomModal)}
          className="p-2 hover:bg-[#1e1e1e] rounded-full transition ease-in"
        >
          <EllipsisIcon size={15} />
        </button>
        {
          //         onNewTab={}
          // onSettings={}
          // onHistory={}
          // onDownloads={}
          // onThemes={}
          // onExit={}
          showCustomModal && (
            <ControlModal
              setShowCustomModal={setShowCustomModal}
              showCustomModal={showCustomModal}
            />
          )
        }
      </div>
    </header>
  );
}
