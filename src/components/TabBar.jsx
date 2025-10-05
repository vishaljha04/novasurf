import { X, Plus, Globe } from "lucide-react";

export default function TabBar({ tabs, activeTab, onSelect, onClose, onNew }) {
  // Dynamic tab width based on tab count
  const getTabWidth = () => {
    if (tabs.length > 15) return { min: "50px", max: "70px" };
    if (tabs.length > 10) return { min: "80px", max: "120px" };
    return { min: "120px", max: "220px" };
  };

  const { min, max } = getTabWidth();

  return (
    <div className="flex items-center bg-[#1e1e1e] h-9 px-2 select-none overflow-hidden">
      <div className="flex-1 flex items-center overflow-x-auto tabbar gap-1">
        {tabs.map((tab, i) => (
          <div
            key={i}
            onClick={() => onSelect(i)}
            className={`group flex items-center gap-2 cursor-pointer relative
              flex-grow basis-0
              transition-all duration-200 ease-in-out
              ${
                activeTab === i
                  ? "bg-[#2e2e2e] text-white px-3 py-2.5 rounded-t-xl shadow-inner"
                  : "bg-[#1e1e1e] text-gray-400 hover:text-white hover:bg-[#2a2a2a] px-3 py-2 rounded-xl"
              }
            `}
            style={{
              minWidth: min,
              maxWidth: max,
            }}
          >
            <Globe size={14} className="opacity-70 flex-shrink-0" />

            <span
              className={`text-xs truncate transition-all duration-300 overflow-hidden
                ${
                  tabs.length > 12
                    ? "w-0 opacity-0"
                    : tabs.length > 8
                    ? "max-w-[50px] opacity-60"
                    : "w-auto opacity-100 flex-1"
                }
                ${activeTab == i && "w-full"}
              `}
            >
              {tab.title}
            </span>

            {tabs.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onClose(i);
                }}
                className="ml-2 text-gray-500 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X size={12} />
              </button>
            )}
          </div>
        ))}

        <button
          title="New Tab"
          onClick={onNew}
          className=" p-2 text-gray-400 hover:text-white hover:bg-black/10 rounded-full transition-colors"
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
}
