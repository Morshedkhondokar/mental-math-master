import React from "react";

const TimerBar = ({ timeLeft, maxTime = 10 }) => {
  const percentage = (timeLeft / maxTime) * 100;

  // Color logic for the bar based on time left
  const getBarColor = () => {
    if (percentage > 50) return "bg-emerald-500";
    if (percentage > 20) return "bg-amber-500";
    return "bg-rose-500";
  };

  return (
    <div className="w-full h-4 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden shadow-inner">
      <div
        className={`h-full transition-all duration-100 ease-linear ${getBarColor()}`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
};

export default TimerBar;
