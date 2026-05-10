import { useState, useEffect, useRef, useCallback, useMemo } from "react";

// ─────────────────────────── Word List ────────────────────────────────────────
const WORD_LIST = [
  "the","be","to","of","and","a","in","that","have","it","for","not","on","with","he","as","you","do","at","this",
  "but","his","by","from","they","we","say","her","she","or","an","will","my","one","all","would","there","their","what","so",
  "up","out","if","about","who","get","which","go","me","when","make","can","like","time","no","just","him","know","take","people",
  "into","year","your","good","some","could","them","see","other","than","then","now","look","only","come","its","over","think","also","back",
  "after","use","two","how","our","work","first","well","way","even","new","want","because","any","these","give","day","most","us","great",
  "between","need","large","often","hand","high","place","hold","turn","four","head","black","short","class","wind","question","happen","complete","ship","area",
  "half","rock","order","fire","south","problem","piece","told","knew","pass","since","top","whole","king","space","heard","best","hour","better","true",
  "during","hundred","five","remember","step","early","west","ground","interest","reach","fast","sing","listen","six","table","travel","less","morning","simple","several",
  "toward","war","lay","against","pattern","slow","center","love","person","money","serve","appear","road","map","rain","rule","pull","cold","notice","voice",
  "unit","power","town","fine","dark","machine","note","wait","plan","figure","star","box","field","rest","correct","able","done","stood","contain","front",
  "teach","final","gave","green","object","warm","free","minute","strong","special","behind","point","play","small","number","off","always","move","try","change",
  "follow","around","stop","face","watch","far","real","almost","let","above","girl","sometimes","mountain","cut","young","talk","soon","list","song","leave",
  "family","body","music","color","stand","sun","fish","mark","dog","horse","room","easy","friends","ever","usually","light","open","together","next","white",
  "begin","got","walk","example","ease","paper","group","book","letter","until","mile","river","carry","state","once","hear","without","second","later","miss",
  "idea","enough","eat","plant","cover","food","keep","children","side","feet","land","here","city","earth","tree","never","start","might","story","saw",
  "far","sea","draw","left","late","run","while","press","close","night","real","life","few","north","open","seem","together","next","white","children",
  "example","paper","group","always","music","those","both","mark","letter","until","mile","river","carry","state","once","book","hear","stop","without","second"
];

function generateText(wordCount = 80) {
  const shuffled = [...WORD_LIST].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, wordCount).join(" ");
}

// ─────────────────────────── Themes ──────────────────────────────────────────
const THEMES = {
  dark: {
    bg:       "#02122F",
    surface:  "#0c1e38",
    card:     "#23354D",
    border:   "#495B7D",
    text:     "#F0ECDD",
    muted:    "#8BA3C5",
    dim:      "#2d4565",
    accent:   "#8BA3C5",
    correct:  "#7ecfb0",
    incorrect:"#e07070",
    cursor:   "#F0ECDD",
    untyped:  "#334f70",
  },
  light: {
    bg:       "#FAF3EC",
    surface:  "#F0E4D5",
    card:     "#EAD9C8",
    border:   "#CF9D7B",
    text:     "#0C1519",
    muted:    "#724B39",
    dim:      "#c8a882",
    accent:   "#724B39",
    correct:  "#4a8c63",
    incorrect:"#c0392b",
    cursor:   "#724B39",
    untyped:  "#c0966e",
  },
};

const DURATIONS = [15, 30, 60];

// ─────────────────────────── Timer ───────────────────────────────────────────
function Timer({ timeLeft, duration, theme }) {
  const pct = timeLeft / duration;
  const color = pct <= 0.25 ? "#e06c6c" : pct <= 0.5 ? "#e0a84a" : theme.muted;
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
        fontWeight: 700,
        color,
        letterSpacing: "-2px",
        lineHeight: 1,
        transition: "color 0.5s",
      }}>
        {String(timeLeft).padStart(2, "0")}
      </div>
      <div style={{
        fontSize: "0.58rem",
        color: theme.dim,
        letterSpacing: "3px",
        textTransform: "uppercase",
        marginTop: "4px",
        fontFamily: "'Space Mono', monospace",
      }}>
        sec
      </div>
      <div style={{
        height: "2px",
        background: theme.dim,
        borderRadius: "1px",
        overflow: "hidden",
        width: "48px",
        margin: "8px auto 0",
      }}>
        <div style={{
          height: "100%",
          width: `${pct * 100}%`,
          background: color,
          transition: "width 1s linear, background 0.5s",
          borderRadius: "1px",
        }} />
      </div>
    </div>
  );
}

// ─────────────────────────── StatBox ─────────────────────────────────────────
function StatBox({ label, value, theme, large = false }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: large ? "clamp(2.2rem, 5vw, 3.8rem)" : "clamp(1.3rem, 3vw, 2rem)",
        fontWeight: 700,
        color: theme.text,
        lineHeight: 1,
        letterSpacing: large ? "-2px" : "-0.5px",
      }}>
        {value}
      </div>
      <div style={{
        fontSize: "0.58rem",
        color: theme.dim,
        textTransform: "uppercase",
        letterSpacing: "3px",
        marginTop: "4px",
        fontFamily: "'Space Mono', monospace",
      }}>
        {label}
      </div>
    </div>
  );
}

// ─────────────────────────── TypingArea ──────────────────────────────────────
function TypingArea({ text, typed, theme, inputRef, onInput, finished, onAreaClick }) {
  const wrapRef  = useRef(null);
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const wrap   = wrapRef.current;
    if (cursor && wrap) {
      const top = cursor.offsetTop;
      wrap.scrollTop = Math.max(0, top - wrap.clientHeight * 0.38);
    }
  }, [typed.length]);

  return (
    <div onClick={onAreaClick} style={{ position: "relative", cursor: "text", userSelect: "none" }}>
      {/* Gradient fades */}
      {["top", "bottom"].map(pos => (
        <div key={pos} style={{
          position: "absolute",
          [pos]: 0, left: 0, right: 0,
          height: "36px",
          background: `linear-gradient(to ${pos === "top" ? "bottom" : "top"}, ${theme.surface}, transparent)`,
          zIndex: 2,
          pointerEvents: "none",
        }} />
      ))}

      <div ref={wrapRef} style={{ height: "132px", overflow: "hidden", position: "relative" }}>
        <div style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "clamp(0.95rem, 2.2vw, 1.2rem)",
          lineHeight: "44px",
          letterSpacing: "0.04em",
          whiteSpace: "pre-wrap",
          wordBreak: "break-word",
        }}>
          {Array.from(text).map((char, i) => {
            const isTyped    = i < typed.length;
            const correct    = isTyped && typed[i] === char;
            const incorrect  = isTyped && typed[i] !== char;
            const isCurrent  = i === typed.length && !finished;

            return (
              <span
                key={i}
                ref={isCurrent ? cursorRef : null}
                style={{
                  position: "relative",
                  color: correct ? theme.correct : incorrect ? theme.incorrect : theme.untyped,
                  ...(incorrect && char === " " ? {
                    background: theme.incorrect + "2e",
                    borderRadius: "3px",
                  } : {}),
                }}
              >
                {isCurrent && (
                  <span style={{
                    position: "absolute",
                    left: "-1px",
                    top: "7px",
                    bottom: "7px",
                    width: "2px",
                    borderRadius: "2px",
                    backgroundColor: theme.cursor,
                    animation: "blink 1.1s step-end infinite",
                    boxShadow: `0 0 6px ${theme.cursor}88`,
                  }} />
                )}
                {char}
              </span>
            );
          })}
        </div>
      </div>

      <input
        ref={inputRef}
        value={typed}
        onChange={onInput}
        disabled={finished}
        style={{
          position: "absolute",
          opacity: 0,
          top: 0, left: 0,
          width: "1px", height: "1px",
          pointerEvents: "none",
        }}
        autoFocus
        spellCheck={false}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        data-gramm="false"
      />
    </div>
  );
}

// ─────────────────────────── Results ─────────────────────────────────────────
function Results({ stats, personalBest, theme, onRestart, duration }) {
  const isNewPB = !!(personalBest && personalBest.wpm === stats.wpm);

  return (
    <div style={{ animation: "fadeUp 0.5s ease", textAlign: "center", padding: "8px 0" }}>
      <p style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: "0.62rem",
        color: isNewPB ? theme.correct : theme.muted,
        letterSpacing: "5px",
        textTransform: "uppercase",
        marginBottom: "32px",
      }}>
        {isNewPB ? "✦  new personal best  ✦" : "─  results  ─"}
      </p>

      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "clamp(20px, 7vw, 72px)",
        marginBottom: "36px",
        flexWrap: "wrap",
      }}>
        <StatBox label="wpm"      value={stats.wpm}           theme={theme} large />
        <StatBox label="accuracy" value={`${stats.accuracy}%`} theme={theme} large />
        <StatBox label="raw kpm"  value={stats.rawKpm}         theme={theme} large />
      </div>

      {personalBest && !isNewPB && (
        <p style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "0.68rem",
          color: theme.dim,
          marginBottom: "28px",
          letterSpacing: "2px",
        }}>
          personal best: {personalBest.wpm} wpm ({personalBest.duration}s)
        </p>
      )}

      <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
        <button
          onClick={onRestart}
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "0.72rem",
            padding: "11px 32px",
            borderRadius: "6px",
            border: `1px solid ${theme.accent}`,
            background: theme.accent,
            color: theme.bg,
            cursor: "pointer",
            letterSpacing: "3px",
            textTransform: "uppercase",
            fontWeight: 700,
            transition: "opacity 0.2s",
          }}
          onMouseEnter={e => e.currentTarget.style.opacity = "0.82"}
          onMouseLeave={e => e.currentTarget.style.opacity = "1"}
        >
          ↩ try again
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────── App ─────────────────────────────────────────────
export default function App() {
  const [isDark,    setIsDark]    = useState(true);
  const [duration,  setDuration]  = useState(30);
  const [text,      setText]      = useState(() => generateText(80));
  const [typed,     setTyped]     = useState("");
  const [started,   setStarted]   = useState(false);
  const [finished,  setFinished]  = useState(false);
  const [timeLeft,  setTimeLeft]  = useState(30);
  // Note: in the full Vite project, personalBest uses localStorage
  const [personalBest, setPersonalBest] = useState(null);

  const inputRef = useRef(null);
  const theme    = THEMES[isDark ? "dark" : "light"];

  // ── Stats ──────────────────────────────────────────────────────────────────
  const stats = useMemo(() => {
    const elapsed = duration - timeLeft;
    if (!started || elapsed === 0 || typed.length === 0) return { wpm: 0, accuracy: 100, rawKpm: 0 };
    let correct = 0;
    for (let i = 0; i < typed.length; i++) if (typed[i] === text[i]) correct++;
    const accuracy = Math.round((correct / typed.length) * 100);
    const mins     = elapsed / 60;
    const wpm      = Math.round((correct / 5) / mins);
    const rawKpm   = Math.round(typed.length / mins);
    return { wpm, accuracy, rawKpm };
  }, [typed, timeLeft, duration, text, started]);

  // ── Timer ──────────────────────────────────────────────────────────────────
  useEffect(() => {
    if (!started || finished) return;
    const id = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(id); setFinished(true); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [started, finished]);

  // ── Finish on text completion ──────────────────────────────────────────────
  useEffect(() => {
    if (started && !finished && typed.length >= text.length) setFinished(true);
  }, [typed.length, started, finished, text.length]);

  // ── Personal Best ──────────────────────────────────────────────────────────
  useEffect(() => {
    if (!finished || stats.wpm === 0) return;
    if (!personalBest || stats.wpm > personalBest.wpm) {
      const pb = { wpm: stats.wpm, accuracy: stats.accuracy, duration };
      setPersonalBest(pb);
      // In full project → localStorage.setItem("keystroke_pb", JSON.stringify(pb));
    }
  }, [finished]); // eslint-disable-line

  // ── Input handler ──────────────────────────────────────────────────────────
  const handleInput = useCallback((e) => {
    if (finished) return;
    const val = e.target.value;
    if (val.length > text.length) return;
    if (!started && val.length > 0) setStarted(true);
    setTyped(val);
  }, [finished, started, text.length]);

  // ── Restart ────────────────────────────────────────────────────────────────
  const restart = useCallback(() => {
    setText(generateText(80));
    setTyped("");
    setStarted(false);
    setFinished(false);
    setTimeLeft(duration);
    setTimeout(() => inputRef.current?.focus(), 20);
  }, [duration]);

  const selectDuration = useCallback((d) => {
    setDuration(d);
    setText(generateText(80));
    setTyped("");
    setStarted(false);
    setFinished(false);
    setTimeLeft(d);
    setTimeout(() => inputRef.current?.focus(), 20);
  }, []);

  // ── Tab + Enter → restart ──────────────────────────────────────────────────
  useEffect(() => {
    let tabHeld = false;
    const kd = (e) => {
      if (e.key === "Tab") { tabHeld = true; e.preventDefault(); }
      if (e.key === "Enter" && tabHeld) restart();
    };
    const ku = (e) => { if (e.key === "Tab") tabHeld = false; };
    window.addEventListener("keydown", kd);
    window.addEventListener("keyup",   ku);
    return () => { window.removeEventListener("keydown", kd); window.removeEventListener("keyup", ku); };
  }, [restart]);

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes blink   { 0%,100%{opacity:1}50%{opacity:0} }
        @keyframes fadeUp  { from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)} }
        @keyframes pulse   { 0%,100%{opacity:.6}50%{opacity:1} }
        button:focus       { outline: none; }
        ::selection        { background: ${theme.accent}44; }

        .dur-btn:hover { background: ${theme.dim} !important; color: ${theme.text} !important; }
        .theme-btn:hover { color: ${theme.text} !important; border-color: ${theme.muted} !important; }
      `}</style>

      <div style={{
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
      }}>

        {/* ══════════ Header ══════════ */}
        <header style={{
          width: "100%", maxWidth: "740px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "clamp(28px, 6vw, 56px)",
          flexWrap: "wrap",
          gap: "12px",
        }}>
          {/* Logo */}
          <div style={{
            fontSize: "clamp(0.8rem, 2vw, 1rem)",
            letterSpacing: "5px",
            textTransform: "uppercase",
            fontWeight: 700,
          }}>
            <span style={{ color: theme.accent }}>KEY</span>
            <span style={{ color: theme.muted }}>STROKE</span>
          </div>

          {/* Duration selector */}
          <div style={{ display: "flex", gap: "6px" }}>
            {DURATIONS.map(d => {
              const active = d === duration;
              return (
                <button
                  key={d}
                  className="dur-btn"
                  onClick={() => selectDuration(d)}
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "0.68rem",
                    padding: "5px 13px",
                    borderRadius: "20px",
                    border: `1px solid ${active ? theme.accent : theme.dim}`,
                    background: active ? theme.accent : "transparent",
                    color: active ? theme.bg : theme.muted,
                    cursor: "pointer",
                    letterSpacing: "1px",
                    fontWeight: active ? 700 : 400,
                    transition: "all 0.18s",
                  }}
                >
                  {d}s
                </button>
              );
            })}
          </div>

          {/* Theme toggle */}
          <button
            className="theme-btn"
            onClick={() => setIsDark(d => !d)}
            title={isDark ? "Switch to light" : "Switch to dark"}
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "1rem",
              padding: "4px 10px",
              border: `1px solid ${theme.dim}`,
              borderRadius: "8px",
              background: "transparent",
              color: theme.dim,
              cursor: "pointer",
              transition: "all 0.18s",
              lineHeight: 1,
            }}
          >
            {isDark ? "☀" : "◑"}
          </button>
        </header>

        {/* ══════════ Main ══════════ */}
        <main style={{ width: "100%", maxWidth: "740px" }}>
          {!finished ? (
            <>
              {/* Live stats row */}
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: "clamp(8px, 2vw, 20px)",
                marginBottom: "clamp(20px, 4vw, 36px)",
                alignItems: "center",
              }}>
                <Timer timeLeft={timeLeft} duration={duration} theme={theme} />
                <StatBox label="wpm"  value={started ? stats.wpm         : "–"} theme={theme} />
                <StatBox label="acc"  value={started ? `${stats.accuracy}%` : "–"} theme={theme} />
                <StatBox label="raw"  value={started ? stats.rawKpm      : "–"} theme={theme} />
              </div>

              {/* Typing card */}
              <div style={{
                background: theme.surface,
                borderRadius: "14px",
                padding: "clamp(18px, 3.5vw, 30px)",
                marginBottom: "14px",
                boxShadow: isDark
                  ? "0 6px 48px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)"
                  : "0 4px 24px rgba(0,0,0,0.09), inset 0 1px 0 rgba(255,255,255,0.8)",
              }}>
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

              {/* Hint row */}
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: "0.58rem",
                color: theme.dim,
                letterSpacing: "2px",
                textTransform: "uppercase",
                flexWrap: "wrap",
                gap: "8px",
              }}>
                <span style={{ animation: !started ? "pulse 2.5s ease infinite" : "none" }}>
                  {started ? "tab + enter  →  restart" : "▶ start typing to begin"}
                </span>
                {personalBest && (
                  <span>pb: {personalBest.wpm} wpm</span>
                )}
              </div>
            </>
          ) : (
            /* Results card */
            <div style={{
              background: theme.surface,
              borderRadius: "14px",
              padding: "clamp(28px, 5vw, 52px) clamp(20px, 4vw, 40px)",
              boxShadow: isDark
                ? "0 6px 48px rgba(0,0,0,0.5)"
                : "0 4px 24px rgba(0,0,0,0.09)",
            }}>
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

        {/* ══════════ Footer ══════════ */}
        <footer style={{
          marginTop: "clamp(20px, 5vw, 44px)",
          fontSize: "0.52rem",
          color: theme.dim,
          letterSpacing: "4px",
          textTransform: "uppercase",
          opacity: 0.7,
        }}>
          keystroke  ·  wpm  ·  accuracy  ·  kpm
        </footer>
      </div>
    </>
  );
}
