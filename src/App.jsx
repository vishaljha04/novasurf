import React from "react";
import BrowserHeader from "./components/BrowserHeader";
import WebView from "./components/WebView";
import TabBar from "./components/TabBar";
import { useState } from "react";
import NewTab from "./components/NewTab";
import './Theme.css';
const App = () => {
  const [tabs, setTabs] = useState([{ title: "New Tab", url: "about:blank" }]);
  const [activeTab, setActiveTab] = useState(0);
  const handleSearch = (query) => {
    const url = query.startsWith("http")
      ? query
      : `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    setTabs((prev) => {
      const copy = [...prev];
      copy[activeTab] = { ...copy[activeTab], url };
      return copy;
    });
  };
  const handleNew = () =>
    setTabs([...tabs, { title: "New Tab", url: "about:blank" }]);

  const handleClose = (index) => {
    setTabs(tabs.filter((_, i) => i !== index));
    if (activeTab >= tabs.length - 1) setActiveTab(0);
  };

  return (
    <div className="h-screen w-screen flex flex-col  text-white overflow-hidden">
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
      {console.log("wow staretd", tabs[activeTab]?.url)}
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
