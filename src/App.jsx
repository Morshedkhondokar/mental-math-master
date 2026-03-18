import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Gameplay from "./pages/Gameplay";
import { Menu } from "lucide-react";

function App() {
  const [currentTab, setCurrentTab] = useState("addition");
  const [selectedLevelId, setSelectedLevelId] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    // Force dark mode globally
    document.documentElement.classList.add("dark");
  }, []);

  const handleSelectLevel = (levelId) => {
    setSelectedLevelId(levelId);
    setIsSidebarOpen(false); // Close sidebar on level selection
  };

  const handleBackToDashboard = () => {
    setSelectedLevelId(null);
  };

  const handleTabChange = (tabId) => {
    setCurrentTab(tabId);
    setSelectedLevelId(null); // Return to dashboard when switching tabs
    setIsSidebarOpen(false); // Close sidebar on tab change
  };

  return (
    <div className="relative md:flex h-screen bg-app-bg overflow-hidden font-sans text-app-text transition-colors duration-300">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between p-4 bg-app-card border-b border-app-border">
        <h1
          className="text-lg font-bold cursor-pointer hover:text-primary-600 transition-colors"
          onClick={handleBackToDashboard}
        >
          Mental Math
        </h1>
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="p-2 text-app-text"
        >
          <Menu size={24} />
        </button>
      </header>

      {/* Sidebar */}
      <Sidebar
        currentTab={currentTab}
        onTabChange={handleTabChange}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onLogoClick={handleBackToDashboard}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {selectedLevelId ? (
          <Gameplay
            levelId={selectedLevelId}
            onBack={handleBackToDashboard}
          />
        ) : (
          <Dashboard onSelectLevel={handleSelectLevel} />
        )}
      </main>
    </div>
  );
}

export default App;
