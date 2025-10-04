import { X, Plus, Globe } from "lucide-react";
export default function TabBar({ tabs, activeTab, onSelect, onClose, onNew }) {
  return (
    <div className="flex items-center bg-[#1e1e1e] h-9 px-2 select-none">
      <div className="flex-1 flex items-center space-x-1 overflow-x-auto tabbar">
        {tabs.map((tab, i) => (
          <div
            key={i}
            onClick={() => onSelect(i)}
            className={`flex items-center gap-2 cursor-pointer relative
  ${
    activeTab === i
      ? "bg-[#2e2e2e] text-white px-3 py-2.5 rounded-t-xl shadow-inner"
      : "bg-[#1e1e1e] text-gray-400 hover:text-white hover:bg-[#2a2a2a] px-3 py-2 rounded-xl"
  }
  transition-colors duration-200
`}
          >
            <Globe size={14} className="opacity-70" />
            <span className="text-xs truncate max-w-[120px]">{tab.title}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClose(i);
              }}
              className="ml-2 text-gray-500 hover:text-white"
            >
              <X size={12} />
            </button>
          </div>
        ))}
      </div>

      <button
        title="New Tab"
        onClick={onNew}
        className="ml-2 p-2 text-gray-400 hover:text-white hover:bg-black/10 rounded-full transition-colors"
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
