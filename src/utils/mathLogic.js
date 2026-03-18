/**
 * Mental Math Logic Utilities
 * This file contains logic for generating questions for 7 different levels of mental addition.
 */

/**
 * Generates a random integer between min and max (inclusive)
 */
const getRandomInt = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

/**
 * Level 1: Single-Digit
 * Random single-digit addition (e.g., 7 + 8)
 */
const generateLevel1 = () => {
  const num1 = getRandomInt(1, 9);
  const num2 = getRandomInt(1, 9);
  return { num1, num2, answer: num1 + num2 };
};

/**
 * Level 2: Double + Single
 * Add a single digit to a two-digit number, sum must be < 100 (e.g., 23 + 7)
 */
const generateLevel2 = () => {
  const num1 = getRandomInt(10, 90);
  const num2 = getRandomInt(1, 9);
  // Ensure sum < 100
  if (num1 + num2 >= 100) return generateLevel2();
  return { num1, num2, answer: num1 + num2 };
};

/**
 * Level 3: Base Number
 * Sum of numbers ending in zero (e.g., 40 + 50)
 */
const generateLevel3 = () => {
  const num1 = getRandomInt(1, 9) * 10;
  const num2 = getRandomInt(1, 9) * 10;
  return { num1, num2, answer: num1 + num2 };
};

/**
 * Level 4: Double-Digit Random
 * Combine Stage 2 & 3. Two-digit numbers with sum < 100 (e.g., 45 + 32)
 */
const generateLevel4 = () => {
  const num1 = getRandomInt(10, 80);
  const num2 = getRandomInt(10, 99 - num1);
  return { num1, num2, answer: num1 + num2 };
};

/**
 * Level 5: Sums Over 100
 * Two-digit numbers where sum > 100 (e.g., 87 + 45)
 */
const generateLevel5 = () => {
  const num1 = getRandomInt(50, 99);
  const num2 = getRandomInt(50, 99);
  const sum = num1 + num2;
  if (sum <= 100) return generateLevel5();
  return { num1, num2, answer: sum };
};

/**
 * Level 6: Close to Base/Tidings
 * Questions involving numbers near a base (e.g., 199 + 45 or 298 + 120)
 * "Tidings" logic: one number is close to a multiple of 10 or 100 (e.g., ending in 8 or 9)
 */
const generateLevel6 = () => {
  const bases = [100, 200, 300, 400, 500];
  const base = bases[getRandomInt(0, bases.length - 1)];
  const offset = getRandomInt(-2, -1); // e.g., 98, 99, 198, 199
  const num1 = base + offset;
  const num2 = getRandomInt(20, 150);
  return { num1, num2, answer: num1 + num2 };
};

/**
 * Level 7: Triple Digit
 * Adding three-digit numbers by breaking them into hundreds, tens, and units (e.g., 734 + 679)
 */
const generateLevel7 = () => {
  const num1 = getRandomInt(100, 900);
  const num2 = getRandomInt(100, 999);
  return { num1, num2, answer: num1 + num2 };
};

/**
 * Map of level IDs to their generation functions and descriptions
 */
export const levels = {
  1: {
    id: 1,
    title: "Single-Digit",
    description: "Basic addition with numbers 1-9",
    generator: generateLevel1,
    color: "bg-blue-500",
  },
  2: {
    id: 2,
    title: "Double + Single",
    description: "Two-digit plus single-digit (Sum < 100)",
    generator: generateLevel2,
    color: "bg-indigo-500",
  },
  3: {
    id: 3,
    title: "Base Number",
    description: "Multiples of 10 addition",
    generator: generateLevel3,
    color: "bg-emerald-500",
  },
  4: {
    id: 4,
    title: "Double-Digit",
    description: "Two-digit addition (Sum < 100)",
    generator: generateLevel4,
    color: "bg-teal-500",
  },
  5: {
    id: 5,
    title: "Over 100",
    description: "Two-digit addition (Sum > 100)",
    generator: generateLevel5,
    color: "bg-cyan-500",
  },
  6: {
    id: 6,
    title: "Tidings",
    description: "Numbers near a base (e.g., 199, 298)",
    generator: generateLevel6,
    color: "bg-violet-500",
  },
  7: {
    id: 7,
    title: "Triple Digit",
    description: "Three-digit addition breakdown",
    generator: generateLevel7,
    color: "bg-purple-500",
  },
};

/**
 * Generates a question based on the level ID
 */
export const generateQuestion = (levelId) => {
  const level = levels[levelId];
  if (!level) return generateLevel1();
  return level.generator();
};
