import { useState, useEffect, useRef, useCallback } from "react";
import { THEMES } from "./constants/themes.js";
import { DEFAULT_DURATION } from "./constants/durations.js";
import { useTypingTest } from "./hooks/useTypingTest.js";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
import Header from "./components/Header.jsx";
import Stats from "./components/Stats.jsx";
import TypingArea from "./components/TypingArea.jsx";
import Results from "./components/Results.jsx";

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [duration, setDuration] = useState(DEFAULT_DURATION);

  // Personal best persisted in localStorage
  const [personalBest, setPersonalBest] = useLocalStorage("keystroke_pb", null);

  const inputRef = useRef(null);
  const theme = THEMES[isDark ? "dark" : "light"];

  const {
    text,
    typed,
    started,
    finished,
    timeLeft,
    stats,
    handleInput,
    reset,
  } = useTypingTest(duration);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Save personal best after test
  useEffect(() => {
    if (!finished || stats.wpm === 0) return;
    if (!personalBest || stats.wpm > personalBest.wpm) {
      setPersonalBest({ wpm: stats.wpm, accuracy: stats.accuracy, duration });
    }
  }, [finished]); // eslint-disable-line

  // Restart handler (also used by Tab+Enter shortcut)
  const restart = useCallback(() => {
    reset(duration);
    setTimeout(() => inputRef.current?.focus(), 20);
  }, [duration, reset]);

  // Duration selector — resets test immediately
  const handleDurationChange = useCallback((d) => {
    setDuration(d);
    // reset() reacts to the duration change via its useEffect
    setTimeout(() => inputRef.current?.focus(), 20);
  }, []);

  // Tab + Enter keyboard shortcut
  useEffect(() => {
    let tabHeld = false;
    const kd = (e) => {
      if (e.key === "Tab") {
        tabHeld = true;
        e.preventDefault();
      }
      if (e.key === "Enter" && tabHeld) restart();
    };
    const ku = (e) => {
      if (e.key === "Tab") tabHeld = false;
    };
    window.addEventListener("keydown", kd);
    window.addEventListener("keyup", ku);
    return () => {
      window.removeEventListener("keydown", kd);
      window.removeEventListener("keyup", ku);
    };
  }, [restart]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap');
        body { background: ${theme.bg}; }
        ::selection { background: ${theme.accent}44; }
        .dur-btn:hover  { background: ${theme.dim}   !important; color: ${theme.text} !important; }
        .theme-btn:hover{ border-color: ${theme.muted}!important; color: ${theme.text} !important; }
      `}</style>

      <div
        style={{
          background: theme.bg,
          color: theme.text,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "clamp(16px, 4vw, 48px) clamp(16px, 5vw, 32px)",
          transition: "background 0.35s, color 0.35s",
          fontFamily: "'Space Mono', monospace",
        }}
      >
        <Header
          isDark={isDark}
          onThemeToggle={() => setIsDark((d) => !d)}
          duration={duration}
          onDurationChange={handleDurationChange}
          theme={theme}
        />

        <main style={{ width: "100%", maxWidth: "740px" }}>
          {!finished ? (
            <>
              {/* Live stats */}
              <div style={{ marginBottom: "clamp(20px, 4vw, 36px)" }}>
                <Stats
                  timeLeft={timeLeft}
                  duration={duration}
                  stats={stats}
                  started={started}
                  theme={theme}
                />
              </div>

              {/* Typing card */}
              <div
                style={{
                  background: theme.surface,
                  borderRadius: "14px",
                  padding: "clamp(18px, 3.5vw, 30px)",
                  marginBottom: "14px",
                  boxShadow: isDark
                    ? "0 6px 48px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)"
                    : "0 4px 24px rgba(0,0,0,0.09), inset 0 1px 0 rgba(255,255,255,0.8)",
                }}
              >
                <TypingArea
                  text={text}
                  typed={typed}
                  theme={theme}
                  inputRef={inputRef}
                  onInput={handleInput}
                  finished={finished}
                  onAreaClick={() => inputRef.current?.focus()}
                />
              </div>

              {/* Hint bar */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: "0.58rem",
                  color: theme.dim,
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  flexWrap: "wrap",
                  gap: "8px",
                }}
              >
                <span
                  style={{
                    animation: !started ? "pulse 2.5s ease infinite" : "none",
                  }}
                >
                  {started
                    ? "tab + enter  →  restart"
                    : "▶ start typing to begin"}
                </span>
                {personalBest && <span>pb: {personalBest.wpm} wpm</span>}
              </div>
            </>
          ) : (
            /* Results card */
            <div
              style={{
                background: theme.surface,
                borderRadius: "14px",
                padding: "clamp(28px, 5vw, 52px) clamp(20px, 4vw, 40px)",
                boxShadow: isDark
                  ? "0 6px 48px rgba(0,0,0,0.5)"
                  : "0 4px 24px rgba(0,0,0,0.09)",
              }}
            >
              <Results
                stats={stats}
                personalBest={personalBest}
                theme={theme}
                onRestart={restart}
                duration={duration}
              />
            </div>
          )}
        </main>

        <footer
          style={{
            marginTop: "clamp(24px, 6vw, 52px)",
            width: "100%",
            maxWidth: "740px",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            padding: "0 6px",
            fontSize: "0.75rem",
            color: theme.dim,
            letterSpacing: "2px",
            opacity: 0.8,
          }}
        >
          <span>© {new Date().getFullYear()} Biruk Aklilu</span>
          <span>Typing practice for speed, accuracy, and focus</span>
        </footer>
      </div>
    </>
  );
}
