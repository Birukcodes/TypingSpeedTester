import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { generateText } from '../utils/generateText.js';

/**
 * Core typing-test state machine.
 *
 * @param {number} duration  Test duration in seconds
 * @returns {object}         All state + handlers consumed by UI components
 */
export function useTypingTest(duration) {
  const [text,     setText]     = useState(() => generateText(80));
  const [typed,    setTyped]    = useState('');
  const [started,  setStarted]  = useState(false);
  const [finished, setFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(duration);

  const timerRef = useRef(null);

  // ── Reset when duration prop changes ──────────────────────────────────────
  useEffect(() => {
    reset(duration);
  }, [duration]); // eslint-disable-line

  // ── Countdown timer ───────────────────────────────────────────────────────
  useEffect(() => {
    if (!started || finished) return;
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          setFinished(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [started, finished]);

  // ── Finish when all text is typed ─────────────────────────────────────────
  useEffect(() => {
    if (started && !finished && typed.length >= text.length) {
      clearInterval(timerRef.current);
      setFinished(true);
    }
  }, [typed.length, started, finished, text.length]);

  // ── Stats (memoised for performance) ──────────────────────────────────────
  const stats = useMemo(() => {
    const elapsed = duration - timeLeft;
    if (!started || elapsed === 0 || typed.length === 0) {
      return { wpm: 0, accuracy: 100, rawKpm: 0 };
    }
    let correct = 0;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === text[i]) correct++;
    }
    const accuracy = Math.round((correct / typed.length) * 100);
    const mins     = elapsed / 60;
    const wpm      = Math.round((correct / 5) / mins);
    const rawKpm   = Math.round(typed.length / mins);
    return { wpm, accuracy, rawKpm };
  }, [typed, timeLeft, duration, text, started]);

  // ── Input handler (performance-safe) ─────────────────────────────────────
  const handleInput = useCallback((e) => {
    if (finished) return;
    const val = e.target.value;
    if (val.length > text.length) return;          // clamp
    if (!started && val.length > 0) setStarted(true);
    setTyped(val);
  }, [finished, started, text.length]);

  // ── Restart ───────────────────────────────────────────────────────────────
  const reset = useCallback((dur = duration) => {
    clearInterval(timerRef.current);
    setText(generateText(80));
    setTyped('');
    setStarted(false);
    setFinished(false);
    setTimeLeft(dur);
  }, [duration]);

  return {
    text, typed, started, finished,
    timeLeft, stats,
    handleInput, reset,
  };
}
