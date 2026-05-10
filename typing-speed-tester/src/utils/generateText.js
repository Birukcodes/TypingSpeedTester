import { WORD_LIST } from '../constants/wordList.js';

/**
 * Returns a random sequence of common words joined by spaces.
 * @param {number} wordCount  Number of words to include (default 80)
 */
export function generateText(wordCount = 80) {
  const shuffled = [...WORD_LIST].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, wordCount).join(' ');
}
