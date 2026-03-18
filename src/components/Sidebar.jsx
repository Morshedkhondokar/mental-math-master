import React from "react";
import {
  Plus,
  Minus,
  X as CloseIcon,
  Divide,
  Settings,
  Trophy,
  BrainCircuit,
  Sun,
  Moon,
} from "lucide-react";

const Sidebar = ({ currentTab, onTabChange, isOpen, onClose, onLogoClick }) => {
  const menuItems = [
    { id: "addition", icon: Plus, label: "Addition", active: true },
    { id: "subtraction", icon: Minus, label: "Subtraction", active: false },
    {
      id: "multiplication",
      icon: CloseIcon,
      label: "Multiplication",
      active: false,
    },
    { id: "division", icon: Divide, label: "Division", active: false },
  ];

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
          onClick={onClose}
        ></div>
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-app-card border-r border-app-border flex flex-col p-6 shadow-lg z-50 
                    transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 overflow-y-auto no-scrollbar
                    ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between mb-10 px-2">
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={onLogoClick}
          >
            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary-200 group-hover:scale-110 transition-transform">
              <BrainCircuit size={24} />
            </div>
            <h1 className="text-xl font-black text-app-text tracking-tight">
              Mental<span className="text-primary-600">Math</span>
            </h1>
          </div>
          <button
            onClick={onClose}
            className="md:hidden p-1 text-slate-500"
          >
            <CloseIcon size={24} />
          </button>
        </div>

        <nav className="flex-1 space-y-2">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 px-3">
            Math Modes
          </div>
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => item.active && onTabChange(item.id)}
              disabled={!item.active}
              className={`
              w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-200
              ${
                item.active
                  ? currentTab === item.id
                    ? "bg-primary-50 text-primary-600 shadow-sm"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                  : "text-slate-300 cursor-not-allowed"
              }
            `}
            >
              <item.icon
                size={20}
                className={
                  item.active && currentTab === item.id
                    ? "text-primary-600"
                    : "text-inherit"
                }
              />
              <span className="font-semibold">{item.label}</span>
              {!item.active && (
                <span className="ml-auto text-[10px] font-bold bg-slate-100 text-slate-400 px-2 py-0.5 rounded-full uppercase tracking-tight">
                  Soon
                </span>
              )}
            </button>
          ))}

          <div className="pt-8 text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 px-3">
            Profile & Stats
          </div>
          <button className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-slate-500 hover:bg-slate-50 transition-all">
            <Trophy size={20} />
            <span className="font-semibold">Leaderboard</span>
          </button>
          <button className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-slate-500 hover:bg-slate-50 transition-all">
            <Settings size={20} />
            <span className="font-semibold">Settings</span>
          </button>
        </nav>

        {/* Theme toggle removed - always dark mode */}
      </aside>
    </>
  );
};

export default Sidebar;
