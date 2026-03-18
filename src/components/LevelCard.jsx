import React from "react";
import { Play } from "lucide-react";

const LevelCard = ({ level, onSelect }) => {
  const { id, title, description, color } = level;

  return (
    <div
      onClick={() => onSelect(id)}
      className="group relative flex flex-col items-start p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-app-card border border-app-border 
        hover:border-primary-500 hover:shadow-2xl transition-all duration-300 
        cursor-pointer transform hover:-translate-y-2"
    >
      <div
        className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl ${color} flex items-center justify-center text-white mb-3 sm:mb-4 
        shadow-lg group-hover:scale-110 transition-transform duration-300`}
      >
        <span className="text-lg sm:text-xl font-bold">{id}</span>
      </div>

      <h3 className="text-lg sm:text-xl font-bold text-app-text mb-1 sm:mb-2 group-hover:text-primary-600 transition-colors">
        {title}
      </h3>
      <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6">
        {description}
      </p>

      <div className="mt-auto flex items-center gap-2 text-primary-600 font-semibold group-hover:gap-4 transition-all text-sm sm:text-base">
        <span>Start Level</span>
        <Play
          size={16}
          className="sm:size-[18px]"
          fill="currentColor"
        />
      </div>

      {/* Decorative background element */}
      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
        <Play size={80} />
      </div>
    </div>
  );
};

export default LevelCard;
