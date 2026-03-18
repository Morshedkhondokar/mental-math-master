import { useState, useEffect, useCallback, useRef } from 'react';
import { generateQuestion } from '../utils/mathLogic';

const TIMER_SECONDS = 10;

/**
 * Custom hook to manage the mental math game state and logic.
 * Handles timer, scoring, question generation, and user input validation.
 */
export const useGameLogic = (levelId) => {
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isCorrect, setIsCorrect] = useState(null); // null, true, false
  const [streak, setStreak] = useState(0);

  const timerRef = useRef(null);

  // Function to generate a new question
  const nextQuestion = useCallback(() => {
    const question = generateQuestion(levelId);
    setCurrentQuestion(question);
    setUserInput('');
    setTimeLeft(TIMER_SECONDS);
    setIsCorrect(null);
  }, [levelId]);

  // Handle timer countdown
  useEffect(() => {
    if (isGameOver) return;

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0.1) {
          clearInterval(timerRef.current);
          handleTimeUp();
          return 0;
        }
        return Math.max(0, prev - 0.1);
      });
    }, 100);

    return () => clearInterval(timerRef.current);
  }, [currentQuestion, isGameOver]);

  const handleTimeUp = () => {
    setIsCorrect(false);
    setStreak(0);
    // Automatically move to next question after 1 second of showing the error
    setTimeout(() => {
      nextQuestion();
    }, 1000);
  };

  // Handle number input from keypad or keyboard
  const handleInput = (val) => {
    if (isGameOver || isCorrect !== null) return;
    
    if (val === 'backspace') {
      setUserInput((prev) => prev.slice(0, -1));
    } else if (val === 'clear') {
      setUserInput('');
    } else {
      // Append digit
      setUserInput((prev) => prev + val);
    }
  };

  // Submit answer
  const checkAnswer = useCallback(() => {
    if (!userInput || isCorrect !== null) return;

    const userAns = parseInt(userInput);
    if (userAns === currentQuestion.answer) {
      setIsCorrect(true);
      setScore((prev) => prev + 10 + Math.floor(timeLeft)); // Bonus for speed
      setStreak((prev) => prev + 1);
      clearInterval(timerRef.current);
      
      // Brief delay before next question
      setTimeout(() => {
        nextQuestion();
      }, 500);
    } else {
      setIsCorrect(false);
      setStreak(0);
      // Let user retry or clear? For mental math, let's keep it moving.
      setTimeout(() => {
        setUserInput('');
        setIsCorrect(null);
      }, 800);
    }
  }, [userInput, currentQuestion, timeLeft, nextQuestion, isCorrect]);

  // Initial question
  useEffect(() => {
    nextQuestion();
    return () => clearInterval(timerRef.current);
  }, [nextQuestion]);

  return {
    currentQuestion,
    userInput,
    score,
    timeLeft,
    isGameOver,
    isCorrect,
    streak,
    handleInput,
    checkAnswer,
    restartGame: () => {
      setScore(0);
      setIsGameOver(false);
      setStreak(0);
      nextQuestion();
    }
  };
};
