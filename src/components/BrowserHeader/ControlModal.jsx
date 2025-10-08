import React, { useState } from "react";
import {
  Settings,
  History,
  Download,
  Palette,
  Plus,
  LogOut,
  X,
  Bookmark,
  AppWindow,
  Laptop,
  ArrowBigRight,
  ArrowRight,
  ArrowDownCircle,
  ArrowRightCircle,
} from "lucide-react";
import ThemeCustomizer from "./ThemeCutomizer";
const ControlModal = ({
  setShowCustomModal,
  showCustomModal,
  onNewTab,
  onSettings,
  onHistory,
  onDownloads,
  onThemes,
  onExit,
}) => {
  const [openTheme, setOpenTheme] = useState(false);
  return (
    <div className="fixed top-10 right-0 z-50">
      {/* Background overlay (click to close) */}
      <div
        className="fixed inset-0 "
        onClick={() => {
          setShowCustomModal(!showCustomModal);
        }}
      ></div>

      {/* Modal */}
      <div className="absolute top-0 right-0 bg-primary text-text rounded-xl shadow-2xl w-46 md:w-56 lg:w-66 animate-fadeIn">
        <div className="flex justify-between items-center px-3 py-2 border-b border-gray-700 gap-1">
          <div className="bg-primary rounded-2xl px-2 text-text pb-1 hover:bg-secondary">
            <span className=" font-medium text-xs md:text-sm">Customize and Control</span>
          </div>
          <button
            onClick={() => {
              setShowCustomModal(!showCustomModal);
            }}
            className="text-text hover:bg-secondary p-2 rounded-full transition "
          >
            <X size={15} />
          </button>
        </div>

        <div className="flex flex-col py-2 ">
          <MenuItem
            icon={<Plus size={16} />}
            label="New Tab"
            onClick={onNewTab}
          />
          <MenuItem
            icon={<AppWindow size={16} />}
            label="New Window"
            onClick={onNewTab}
          />
          <MenuItem
            icon={<History size={16} />}
            label="History"
            onClick={onHistory}
          />
          <MenuItem
            icon={<Bookmark size={16} />}
            label="Bookmark and save"
            onClick={onHistory}
          />
          <MenuItem
            icon={<Download size={16} />}
            label="Downloads"
            onClick={onDownloads}
          />
          {/* <MenuItem
            icon={<Palette size={16} />}
            label="Themes"
            onClick={() => setOpenTheme(!openTheme)}
          />
          <div className="absolute top-58 right-56 w-full h-full">
            {openTheme && <ThemeCustomizer />}
          </div> */}
          <MenuItem
            icon={<Laptop size={16} />}
            label="Screenshot"
            onClick={onThemes}
          />
          <MenuItem
            icon={<Settings size={16} />}
            label="Settings"
            onClick={onSettings}
          />

          <div className="border-t border-gray-700 my-2" />

          <MenuItem icon={<LogOut size={16} />} label="Exit" onClick={onExit} />
        </div>
      </div>
    </div>
  );
};

// Reusable menu item
const MenuItem = ({ icon, label, onClick }) => (
  <button
    onClick={onClick}
    className="flex items-center gap-3 px-3 py-2 hover:bg-secondary transition-colors w-full text-left text-xs md:text-sm"
  >
    {icon}
    <div className="flex items-center justify-between w-full text-xs md:text-sm">
      <span>{label}</span> <span><ArrowRightCircle size={14}/></span>
    </div>
  </button>
);

export default ControlModal;
