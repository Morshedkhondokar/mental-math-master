import React from "react";
import { Delete, Check } from "lucide-react";

const Keypad = ({ onInput, onSubmit }) => {
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "⌫"];

  const handleKeyPress = (key) => {
    if (key === "C") {
      onInput("clear");
    } else if (key === "⌫") {
      onInput("backspace");
    } else {
      onInput(key);
    }
  };

  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-4 w-full max-w-xs mx-auto">
      {keys.map((key) => (
        <button
          key={key}
          onClick={() => handleKeyPress(key)}
          className={`
            h-12 sm:h-16 rounded-xl sm:rounded-2xl text-xl sm:text-2xl font-bold flex items-center justify-center
            transition-all duration-200 active:scale-95 shadow-md sm:shadow-lg
            ${
              key === "C"
                ? "bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 hover:bg-rose-200 dark:hover:bg-rose-900/50"
                : key === "⌫"
                  ? "bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 hover:bg-amber-200 dark:hover:bg-amber-900/50"
                  : "bg-app-card text-app-text hover:bg-slate-50 dark:hover:bg-slate-700 border border-app-border"
            }
          `}
        >
          {key === "⌫" ? (
            <Delete
              size={24}
              className="sm:size-[28px]"
            />
          ) : (
            key
          )}
        </button>
      ))}
      <button
        onClick={onSubmit}
        className="col-span-3 h-12 sm:h-16 mt-1 sm:mt-2 rounded-xl sm:rounded-2xl bg-primary-600 dark:bg-primary-500 text-white text-lg sm:text-xl font-bold
          flex items-center justify-center gap-2 transition-all duration-200 
          hover:bg-primary-700 dark:hover:bg-primary-600 active:scale-95 shadow-md sm:shadow-lg"
      >
        <Check
          size={20}
          className="sm:size-[24px]"
        />{" "}
        Submit
      </button>
    </div>
  );
};

export default Keypad;
