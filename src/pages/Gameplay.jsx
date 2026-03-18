import React, { useEffect } from "react";
import { ChevronLeft, Trophy, Zap, RefreshCcw } from "lucide-react";
import { useGameLogic } from "../hooks/useGameLogic";
import { levels } from "../utils/mathLogic";
import TimerBar from "../components/TimerBar";
import Keypad from "../components/Keypad";

const Gameplay = ({ levelId, onBack }) => {
  const level = levels[levelId];
  const {
    currentQuestion,
    userInput,
    score,
    timeLeft,
    isGameOver,
    isCorrect,
    streak,
    handleInput,
    checkAnswer,
    restartGame,
  } = useGameLogic(levelId);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isGameOver) return;
      if (e.key >= "0" && e.key <= "9") handleInput(e.key);
      else if (e.key === "Backspace") handleInput("backspace");
      else if (e.key === "Enter") checkAnswer();
      else if (e.key === "Escape") onBack();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleInput, checkAnswer, isGameOver, onBack]);

  if (!currentQuestion) return null;

  return (
    <div className="flex-1 h-full bg-app-bg overflow-y-auto p-2 sm:p-6 md:p-8 transition-colors duration-300">
      <div className="max-w-2xl mx-auto">
        <header className="flex items-center justify-between mb-2 sm:mb-6 md:mb-10">
          <button
            onClick={onBack}
            className="flex items-center gap-1 sm:gap-2 text-slate-500 hover:text-primary-600 font-bold transition-all px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl hover:bg-app-card text-xs sm:text-sm md:text-base"
          >
            <ChevronLeft
              size={16}
              className="sm:size-[20px]"
            />
            <span className="hidden sm:inline">Back to Menu</span>
            <span className="sm:hidden">Back</span>
          </button>
          <div className="flex items-center gap-2 md:gap-4 w-full md:w-auto">
            <div className="flex-1 flex items-center justify-center gap-2 bg-app-card px-4 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl shadow-sm border border-app-border">
              <Trophy
                className="text-amber-500 sm:size-[20px]"
                size={18}
              />
              <span className="font-black text-app-text text-base sm:text-lg">
                {score}
              </span>
            </div>
            <div className="flex-1 flex items-center justify-center gap-2 bg-app-card px-4 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl shadow-sm border border-app-border">
              <Zap
                className="text-primary-500 sm:size-[20px]"
                size={18}
              />
              <span className="font-black text-app-text text-base sm:text-lg">
                {streak}
              </span>
            </div>
          </div>
        </header>

        <div className="text-center mb-2 sm:mb-6 md:mb-8">
          <span
            className={`inline-block px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider text-white ${level.color}`}
          >
            Level {level.id}
          </span>
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-app-text mt-1 sm:mt-2">
            {level.title}
          </h2>
        </div>

        <div className="bg-app-card rounded-2xl sm:rounded-3xl md:rounded-[40px] shadow-lg shadow-primary-100/50 p-3 sm:p-8 md:p-10 border border-app-border flex flex-col items-center">
          <div className="w-full mb-4 sm:mb-8 md:mb-12">
            <TimerBar
              timeLeft={timeLeft}
              maxTime={10}
            />
          </div>

          <div className="flex flex-col items-center gap-3 sm:gap-6 md:gap-8 mb-4 sm:mb-8 md:mb-12">
            <div className="flex items-center gap-4 md:gap-8 text-4xl sm:text-6xl md:text-7xl font-black text-app-text select-none">
              <span>{currentQuestion.num1}</span>
              <span className="text-primary-600">+</span>
              <span>{currentQuestion.num2}</span>
            </div>
            <div
              className={`w-full max-w-[200px] sm:max-w-sm h-14 sm:h-20 md:h-24 rounded-xl sm:rounded-2xl md:rounded-3xl border-2 sm:border-4 flex items-center justify-center text-3xl sm:text-4xl md:text-6xl font-black transition-all duration-300 ${
                isCorrect === true
                  ? "bg-emerald-50 dark:bg-emerald-900/20 border-emerald-500 text-emerald-600"
                  : isCorrect === false
                    ? "bg-rose-50 dark:bg-rose-900/20 border-rose-500 text-rose-600 animate-shake"
                    : "bg-slate-100 dark:bg-slate-700 border-slate-200 dark:border-slate-600 text-app-text"
              }`}
            >
              {userInput || "?"}
            </div>
          </div>

          <Keypad
            onInput={handleInput}
            onSubmit={checkAnswer}
          />

          <button
            onClick={restartGame}
            className="mt-4 sm:mt-8 flex items-center gap-2 text-slate-400 hover:text-slate-600 font-bold transition-all text-xs sm:text-sm"
          >
            <RefreshCcw
              size={12}
              className="sm:size-[14px]"
            />
            Reset Score
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes shake {
          0%,
          100% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(-8px);
          }
          75% {
            transform: translateX(8px);
          }
        }
        .animate-shake {
          animation: shake 0.2s ease-in-out 0s 2;
        }
      `}</style>
    </div>
  );
};

export default Gameplay;
