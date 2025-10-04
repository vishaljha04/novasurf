import React from "react";
import BrowserHeader from "./components/BrowserHeader";
import WebView from "./components/WebView";
import TabBar from "./components/TabBar";
import { useState } from "react";
import NewTab from "./components/NewTab";
const App = () => {
  const [tabs, setTabs] = useState([{ title: "New Tab", url: "about:blank" }]);
  const [activeTab, setActiveTab] = useState(0);
  const handleSearch = (query) => {
    if (!query.startsWith("http")) {
      window.electronAPI.loadURL(
        `https://www.google.com/search?q=${encodeURIComponent(query)}`
      );
    } else {
      window.electronAPI.loadURL(query);
    }
  };
  const handleNew = () =>
    setTabs([...tabs, { title: "New Tab", url: "about:blank" }]);

  const handleClose = (index) => {
    setTabs(tabs.filter((_, i) => i !== index));
    if (activeTab >= tabs.length - 1) setActiveTab(0);
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-[#2e2e2e] text-white">
      <TabBar
        tabs={tabs}
        activeTab={activeTab}
        onSelect={setActiveTab}
        onClose={handleClose}
        onNew={handleNew}
      />
      <div>
        <BrowserHeader />
      </div>

      <div className="flex-1 bg-[#1e1e1e] flex items-center justify-center text-gray-500 overflow-hidden">
        {tabs[activeTab]?.url === "about:blank" ? (
          <NewTab onSearch={handleSearch} />
        ) : (
          <WebView url={tabs[activeTab]?.url} />
        )}
      </div>
    </div>
  );
};

export default App;
