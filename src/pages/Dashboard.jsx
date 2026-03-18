import React from "react";
import LevelCard from "../components/LevelCard";
import { levels } from "../utils/mathLogic";

const Dashboard = ({ onSelectLevel }) => {
  return (
    <div className="flex-1 overflow-y-auto p-2 sm:p-6 md:p-10 bg-app-bg transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <header className="mb-4 sm:mb-8 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-app-text mb-1 md:mb-4 tracking-tight">
            Level Select
          </h2>
          <p className="text-slate-500 text-sm sm:text-base md:text-lg">
            Choose your challenge and master the art of mental math.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {Object.values(levels).map((level) => (
            <LevelCard
              key={level.id}
              level={level}
              onSelect={onSelectLevel}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
