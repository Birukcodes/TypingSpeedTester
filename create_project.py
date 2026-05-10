#!/usr/bin/env python3
"""
KEYSTROKE — Typing Speed Tester
Auto-scaffold script: creates the full Vite + React project structure.

Usage:
    python create_project.py
    cd typing-speed-tester
    npm install
    npm run dev
"""

import os
import sys

# ─── Color helpers ────────────────────────────────────────────────────────────
G, Y, C, R, W = "\033[92m", "\033[93m", "\033[96m", "\033[91m", "\033[0m"
def ok(msg):   print(f"  {G}✓{W}  {msg}")
def info(msg): print(f"  {C}→{W}  {msg}")
def warn(msg): print(f"  {Y}!{W}  {msg}")

# ─── File map: path → content ─────────────────────────────────────────────────
FILES = {}

# ══════════════════════════════════════════════════════════════════════════════
#  package.json
# ══════════════════════════════════════════════════════════════════════════════
FILES["package.json"] = """\
{
  "name": "typing-speed-tester",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev":     "vite",
    "build":   "vite build",
    "preview": "vite preview",
    "lint":    "eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0"
  },
  "dependencies": {
    "react":     "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@types/react":            "^18.2.15",
    "@types/react-dom":        "^18.2.7",
    "@vitejs/plugin-react":    "^4.0.3",
    "vite":                    "^4.4.5",
    "tailwindcss":             "^3.3.3",
    "postcss":                 "^8.4.27",
    "autoprefixer":            "^10.4.14",
    "eslint":                  "^8.45.0",
    "eslint-plugin-react":     "^7.32.2",
    "eslint-plugin-react-hooks":"^4.6.0"
  }
}
"""

# ══════════════════════════════════════════════════════════════════════════════
#  vite.config.js
# ══════════════════════════════════════════════════════════════════════════════
FILES["vite.config.js"] = """\
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, open: true },
});
"""

# ══════════════════════════════════════════════════════════════════════════════
#  tailwind.config.js
# ══════════════════════════════════════════════════════════════════════════════
FILES["tailwind.config.js"] = """\
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: { extend: {} },
  plugins: [],
};
"""

# ══════════════════════════════════════════════════════════════════════════════
#  postcss.config.js
# ══════════════════════════════════════════════════════════════════════════════
FILES["postcss.config.js"] = """\
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
"""

# ══════════════════════════════════════════════════════════════════════════════
#  index.html
# ══════════════════════════════════════════════════════════════════════════════
FILES["index.html"] = """\
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Keystroke — a sleek typing speed tester" />
    <title>Keystroke · Typing Speed Tester</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
"""

# ══════════════════════════════════════════════════════════════════════════════
#  public/favicon.svg
# ══════════════════════════════════════════════════════════════════════════════
FILES["public/favicon.svg"] = """\
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="6" fill="#02122F"/>
  <text x="16" y="22" font-family="monospace" font-size="16" font-weight="bold"
        text-anchor="middle" fill="#8BA3C5">K</text>
</svg>
"""

# ══════════════════════════════════════════════════════════════════════════════
#  src/main.jsx
# ══════════════════════════════════════════════════════════════════════════════
FILES["src/main.jsx"] = """\
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
"""

# ══════════════════════════════════════════════════════════════════════════════
#  src/index.css
# ══════════════════════════════════════════════════════════════════════════════
FILES["src/index.css"] = """\
@tailwind base;
@tailwind components;
@tailwind utilities;

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0; }
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0);    }
}

@keyframes pulse {
  0%, 100% { opacity: 0.6; }
  50%       { opacity: 1;   }
}

button:focus { outline: none; }
"""

# ══════════════════════════════════════════════════════════════════════════════
#  src/constants/themes.js
# ══════════════════════════════════════════════════════════════════════════════
FILES["src/constants/themes.js"] = """\
/**
 * Theme palettes — colour roles mapped from the specified design tokens.
 *
 * Dark Mode tokens : #F0ECDD  #8BA3C5  #495B7D  #23354D  #02122F
 * Light Mode tokens: #0C1519  #162127  #3A3534  #724B39  #CF9D7B
 */

export const THEMES = {
  dark: {
    bg:        '#02122F',   // darkest  – page background
    surface:   '#0c1e38',   // slightly lighter – card background
    card:      '#23354D',   // mid dark – secondary surfaces
    border:    '#495B7D',   // UI borders / dividers
    text:      '#F0ECDD',   // primary text
    muted:     '#8BA3C5',   // secondary text / labels
    dim:       '#2d4565',   // very dim – hints, progress tracks
    accent:    '#8BA3C5',   // interactive accent
    correct:   '#7ecfb0',   // correct chars
    incorrect: '#e07070',   // incorrect chars
    cursor:    '#F0ECDD',   // typing cursor
    untyped:   '#334f70',   // not-yet-typed chars
  },
  light: {
    bg:        '#FAF3EC',   // warm off-white – page background
    surface:   '#F0E4D5',   // warm cream – card background
    card:      '#EAD9C8',   // warm tan – secondary surfaces
    border:    '#CF9D7B',   // warm brown borders  (#CF9D7B)
    text:      '#0C1519',   // near-black text     (#0C1519)
    muted:     '#724B39',   // brown muted text    (#724B39)
    dim:       '#c8a882',   // light dim           (#CF9D7B tint)
    accent:    '#724B39',   // warm-brown accent   (#724B39)
    correct:   '#4a8c63',   // correct chars
    incorrect: '#c0392b',   // incorrect chars
    cursor:    '#724B39',   // cursor              (#724B39)
    untyped:   '#c0966e',   // untyped             (#CF9D7B dark)
  },
};
"""

# ══════════════════════════════════════════════════════════════════════════════
#  src/constants/durations.js
# ══════════════════════════════════════════════════════════════════════════════
FILES["src/constants/durations.js"] = """\
export const DURATIONS = [15, 30, 60];
export const DEFAULT_DURATION = 30;
"""

# ══════════════════════════════════════════════════════════════════════════════
#  src/constants/wordList.js
# ══════════════════════════════════════════════════════════════════════════════
FILES["src/constants/wordList.js"] = """\
export const WORD_LIST = [
  'the','be','to','of','and','a','in','that','have','it','for','not','on','with','he',
  'as','you','do','at','this','but','his','by','from','they','we','say','her','she','or',
  'an','will','my','one','all','would','there','their','what','so','up','out','if','about',
  'who','get','which','go','me','when','make','can','like','time','no','just','him','know',
  'take','people','into','year','your','good','some','could','them','see','other','than',
  'then','now','look','only','come','its','over','think','also','back','after','use','two',
  'how','our','work','first','well','way','even','new','want','because','any','these','give',
  'day','most','us','great','between','need','large','often','hand','high','place','hold',
  'turn','four','head','black','short','class','wind','question','happen','complete','ship',
  'area','half','rock','order','fire','south','problem','piece','told','knew','pass','since',
  'top','whole','king','space','heard','best','hour','better','true','during','hundred','five',
  'remember','step','early','west','ground','interest','reach','fast','sing','listen','six',
  'table','travel','less','morning','simple','several','toward','war','lay','against',
  'pattern','slow','center','love','person','money','serve','appear','road','map','rain',
  'rule','pull','cold','notice','voice','unit','power','town','fine','dark','machine','note',
  'wait','plan','figure','star','box','field','rest','correct','able','done','stood',
  'contain','front','teach','final','gave','green','object','warm','free','minute','strong',
  'special','behind','point','play','small','number','off','always','move','try','change',
  'follow','around','stop','face','watch','far','real','almost','let','above','girl',
  'sometimes','mountain','cut','young','talk','soon','list','song','leave','family','body',
  'music','color','stand','sun','fish','mark','dog','horse','room','easy','friends','ever',
  'usually','light','open','together','next','white','begin','got','walk','example','paper',
  'group','book','letter','until','mile','river','carry','state','once','hear','without',
  'second','later','miss','idea','enough','eat','plant','cover','food','keep','children',
  'side','feet','land','city','earth','tree','never','start','might','story','saw','sea',
  'draw','left','late','run','while','press','close','night','life','few','north','seem',
];
"""

# ══════════════════════════════════════════════════════════════════════════════
#  src/utils/generateText.js
# ══════════════════════════════════════════════════════════════════════════════
FILES["src/utils/generateText.js"] = """\
import { WORD_LIST } from '../constants/wordList.js';

/**
 * Returns a random sequence of common words joined by spaces.
 * @param {number} wordCount  Number of words to include (default 80)
 */
export function generateText(wordCount = 80) {
  const shuffled = [...WORD_LIST].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, wordCount).join(' ');
}
"""

# ══════════════════════════════════════════════════════════════════════════════
#  src/hooks/useLocalStorage.js
# ══════════════════════════════════════════════════════════════════════════════
FILES["src/hooks/useLocalStorage.js"] = """\
import { useState } from 'react';

/**
 * useState wrapper that persists to localStorage.
 * @param {string} key          localStorage key
 * @param {*}      initialValue fallback when key is absent
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const v = value instanceof Function ? value(storedValue) : value;
      setStoredValue(v);
      window.localStorage.setItem(key, JSON.stringify(v));
    } catch (err) {
      console.warn('[useLocalStorage] could not persist:', err);
    }
  };

  return [storedValue, setValue];
}
"""

# ══════════════════════════════════════════════════════════════════════════════
#  src/hooks/useTypingTest.js
# ══════════════════════════════════════════════════════════════════════════════
FILES["src/hooks/useTypingTest.js"] = """\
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
"""

# ══════════════════════════════════════════════════════════════════════════════
#  src/components/Timer.jsx
# ══════════════════════════════════════════════════════════════════════════════
FILES["src/components/Timer.jsx"] = """\
/**
 * Timer — shows remaining seconds + a shrinking progress bar.
 * Colour shifts from muted → amber → red as time runs out.
 */
export default function Timer({ timeLeft, duration, theme }) {
  const pct   = timeLeft / duration;
  const color = pct <= 0.25 ? '#e06c6c' : pct <= 0.5 ? '#e0a84a' : theme.muted;

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{
        fontFamily: "'Space Mono', monospace",
        fontSize:   'clamp(2.2rem, 5vw, 3.8rem)',
        fontWeight: 700,
        color,
        letterSpacing: '-2px',
        lineHeight: 1,
        transition: 'color 0.5s',
      }}>
        {String(timeLeft).padStart(2, '0')}
      </div>

      <div style={{
        fontSize:      '0.58rem',
        color:          theme.dim,
        letterSpacing: '3px',
        textTransform: 'uppercase',
        marginTop:     '4px',
        fontFamily:    "'Space Mono', monospace",
      }}>
        sec
      </div>

      {/* Progress track */}
      <div style={{
        height:       '2px',
        background:    theme.dim,
        borderRadius: '1px',
        overflow:     'hidden',
        width:        '48px',
        margin:       '8px auto 0',
      }}>
        <div style={{
          height:     '100%',
          width:      `${pct * 100}%`,
          background:  color,
          transition: 'width 1s linear, background 0.5s',
          borderRadius: '1px',
        }} />
      </div>
    </div>
  );
}
"""

# ══════════════════════════════════════════════════════════════════════════════
#  src/components/StatBox.jsx
# ══════════════════════════════════════════════════════════════════════════════
FILES["src/components/StatBox.jsx"] = """\
/**
 * StatBox — displays a single numeric metric with a small label.
 * Pass large=true for the post-test results card layout.
 */
export default function StatBox({ label, value, theme, large = false }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{
        fontFamily:    "'Space Mono', monospace",
        fontSize:       large ? 'clamp(2.2rem, 5vw, 3.8rem)' : 'clamp(1.3rem, 3vw, 2rem)',
        fontWeight:     700,
        color:          theme.text,
        lineHeight:     1,
        letterSpacing:  large ? '-2px' : '-0.5px',
      }}>
        {value}
      </div>
      <div style={{
        fontSize:      '0.58rem',
        color:          theme.dim,
        textTransform: 'uppercase',
        letterSpacing: '3px',
        marginTop:     '4px',
        fontFamily:    "'Space Mono', monospace",
      }}>
        {label}
      </div>
    </div>
  );
}
"""

# ══════════════════════════════════════════════════════════════════════════════
#  src/components/Stats.jsx
# ══════════════════════════════════════════════════════════════════════════════
FILES["src/components/Stats.jsx"] = """\
import Timer   from './Timer.jsx';
import StatBox from './StatBox.jsx';

/**
 * Stats — live metrics row shown during the active test.
 * Renders Timer + WPM + Accuracy + Raw KPM in a 4-column grid.
 */
export default function Stats({ timeLeft, duration, stats, started, theme }) {
  const dash = '–';
  return (
    <div style={{
      display:             'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap:                 'clamp(8px, 2vw, 20px)',
      alignItems:          'center',
    }}>
      <Timer   timeLeft={timeLeft} duration={duration} theme={theme} />
      <StatBox label="wpm"  value={started ? stats.wpm              : dash} theme={theme} />
      <StatBox label="acc"  value={started ? `${stats.accuracy}%`   : dash} theme={theme} />
      <StatBox label="raw"  value={started ? stats.rawKpm           : dash} theme={theme} />
    </div>
  );
}
"""

# ══════════════════════════════════════════════════════════════════════════════
#  src/components/TypingArea.jsx
# ══════════════════════════════════════════════════════════════════════════════
FILES["src/components/TypingArea.jsx"] = """\
import { useRef, useEffect, useMemo } from 'react';

/**
 * TypingArea — the heart of the app.
 *
 * • Renders coloured characters: correct (green/brown), incorrect (red), untyped (dim).
 * • Renders an animated blinking cursor at the current position.
 * • Auto-scrolls to keep the cursor vertically centred.
 * • A visually-hidden <input> receives all keyboard events.
 */
export default function TypingArea({ text, typed, theme, inputRef, onInput, finished, onAreaClick }) {
  const wrapRef  = useRef(null);
  const cursorRef = useRef(null);

  // Auto-scroll to cursor
  useEffect(() => {
    const cursor = cursorRef.current;
    const wrap   = wrapRef.current;
    if (cursor && wrap) {
      const top = cursor.offsetTop;
      wrap.scrollTop = Math.max(0, top - wrap.clientHeight * 0.38);
    }
  }, [typed.length]);

  const chars = useMemo(() => Array.from(text), [text]);

  return (
    <div
      onClick={onAreaClick}
      style={{ position: 'relative', cursor: 'text', userSelect: 'none' }}
    >
      {/* Gradient fade — top */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        height: '36px',
        background: `linear-gradient(to bottom, ${theme.surface}, transparent)`,
        zIndex: 2, pointerEvents: 'none',
      }} />
      {/* Gradient fade — bottom */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        height: '36px',
        background: `linear-gradient(to top, ${theme.surface}, transparent)`,
        zIndex: 2, pointerEvents: 'none',
      }} />

      {/* Scrollable text container */}
      <div ref={wrapRef} style={{ height: '132px', overflow: 'hidden', position: 'relative' }}>
        <div style={{
          fontFamily:    "'Space Mono', monospace",
          fontSize:      'clamp(0.95rem, 2.2vw, 1.2rem)',
          lineHeight:    '44px',
          letterSpacing: '0.04em',
          whiteSpace:    'pre-wrap',
          wordBreak:     'break-word',
        }}>
          {chars.map((char, i) => {
            const isTyped   = i < typed.length;
            const correct   = isTyped && typed[i] === char;
            const incorrect = isTyped && typed[i] !== char;
            const isCurrent = i === typed.length && !finished;

            return (
              <span
                key={i}
                ref={isCurrent ? cursorRef : null}
                style={{
                  position: 'relative',
                  color:
                    correct   ? theme.correct :
                    incorrect ? theme.incorrect :
                                theme.untyped,
                  ...(incorrect && char === ' '
                    ? { background: theme.incorrect + '2e', borderRadius: '3px' }
                    : {}),
                }}
              >
                {isCurrent && (
                  <span style={{
                    position:        'absolute',
                    left:            '-1px',
                    top:             '7px',
                    bottom:          '7px',
                    width:           '2px',
                    borderRadius:    '2px',
                    backgroundColor:  theme.cursor,
                    animation:       'blink 1.1s step-end infinite',
                    boxShadow:       `0 0 6px ${theme.cursor}88`,
                  }} />
                )}
                {char}
              </span>
            );
          })}
        </div>
      </div>

      {/* Visually-hidden input – captures all keystrokes */}
      <input
        ref={inputRef}
        value={typed}
        onChange={onInput}
        disabled={finished}
        style={{
          position: 'absolute', opacity: 0,
          top: 0, left: 0, width: '1px', height: '1px',
          pointerEvents: 'none',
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
"""

# ══════════════════════════════════════════════════════════════════════════════
#  src/components/Results.jsx
# ══════════════════════════════════════════════════════════════════════════════
FILES["src/components/Results.jsx"] = """\
import StatBox from './StatBox.jsx';

/**
 * Results — post-test summary card.
 * Shows WPM, accuracy, raw KPM, personal best comparison, and a restart button.
 */
export default function Results({ stats, personalBest, theme, onRestart, duration }) {
  const isNewPB = !!(personalBest && personalBest.wpm === stats.wpm);

  return (
    <div style={{ animation: 'fadeUp 0.5s ease', textAlign: 'center', padding: '8px 0' }}>
      <p style={{
        fontFamily:    "'Space Mono', monospace",
        fontSize:      '0.62rem',
        color:          isNewPB ? theme.correct : theme.muted,
        letterSpacing: '5px',
        textTransform: 'uppercase',
        marginBottom:  '32px',
      }}>
        {isNewPB ? '✦  new personal best  ✦' : '─  results  ─'}
      </p>

      {/* Metric trio */}
      <div style={{
        display:        'flex',
        justifyContent: 'center',
        gap:            'clamp(20px, 7vw, 72px)',
        marginBottom:   '36px',
        flexWrap:       'wrap',
      }}>
        <StatBox label="wpm"      value={stats.wpm}             theme={theme} large />
        <StatBox label="accuracy" value={`${stats.accuracy}%`}  theme={theme} large />
        <StatBox label="raw kpm"  value={stats.rawKpm}           theme={theme} large />
      </div>

      {/* Previous PB */}
      {personalBest && !isNewPB && (
        <p style={{
          fontFamily:    "'Space Mono', monospace",
          fontSize:      '0.68rem',
          color:          theme.dim,
          marginBottom:  '28px',
          letterSpacing: '2px',
        }}>
          personal best: {personalBest.wpm} wpm ({personalBest.duration}s)
        </p>
      )}

      {/* Restart button */}
      <button
        onClick={onRestart}
        style={{
          fontFamily:    "'Space Mono', monospace",
          fontSize:      '0.72rem',
          padding:       '11px 32px',
          borderRadius:  '6px',
          border:        `1px solid ${theme.accent}`,
          background:     theme.accent,
          color:          theme.bg,
          cursor:        'pointer',
          letterSpacing: '3px',
          textTransform: 'uppercase',
          fontWeight:     700,
          transition:    'opacity 0.2s',
        }}
        onMouseEnter={e => { e.currentTarget.style.opacity = '0.82'; }}
        onMouseLeave={e => { e.currentTarget.style.opacity = '1'; }}
      >
        ↩ try again
      </button>
    </div>
  );
}
"""

# ══════════════════════════════════════════════════════════════════════════════
#  src/components/Header.jsx
# ══════════════════════════════════════════════════════════════════════════════
FILES["src/components/Header.jsx"] = """\
import { DURATIONS } from '../constants/durations.js';

/**
 * Header — logo, duration pill selector, and light/dark theme toggle.
 */
export default function Header({ isDark, onThemeToggle, duration, onDurationChange, theme }) {
  return (
    <header style={{
      width:          '100%',
      maxWidth:       '740px',
      display:        'flex',
      justifyContent: 'space-between',
      alignItems:     'center',
      marginBottom:   'clamp(28px, 6vw, 56px)',
      flexWrap:       'wrap',
      gap:            '12px',
    }}>
      {/* Logo */}
      <div style={{
        fontSize:      'clamp(0.8rem, 2vw, 1rem)',
        letterSpacing: '5px',
        textTransform: 'uppercase',
        fontWeight:     700,
        fontFamily:    "'Space Mono', monospace",
      }}>
        <span style={{ color: theme.accent }}>KEY</span>
        <span style={{ color: theme.muted }}>STROKE</span>
      </div>

      {/* Duration pills */}
      <div style={{ display: 'flex', gap: '6px' }}>
        {DURATIONS.map(d => {
          const active = d === duration;
          return (
            <button
              key={d}
              onClick={() => onDurationChange(d)}
              style={{
                fontFamily:    "'Space Mono', monospace",
                fontSize:      '0.68rem',
                padding:       '5px 13px',
                borderRadius:  '20px',
                border:        `1px solid ${active ? theme.accent : theme.dim}`,
                background:     active ? theme.accent : 'transparent',
                color:          active ? theme.bg : theme.muted,
                cursor:        'pointer',
                letterSpacing: '1px',
                fontWeight:     active ? 700 : 400,
                transition:    'all 0.18s',
              }}
            >
              {d}s
            </button>
          );
        })}
      </div>

      {/* Theme toggle */}
      <button
        onClick={onThemeToggle}
        title={isDark ? 'Switch to light' : 'Switch to dark'}
        style={{
          fontFamily:    "'Space Mono', monospace",
          fontSize:      '1rem',
          padding:       '4px 10px',
          border:        `1px solid ${theme.dim}`,
          borderRadius:  '8px',
          background:    'transparent',
          color:          theme.dim,
          cursor:        'pointer',
          transition:    'all 0.18s',
          lineHeight:     1,
        }}
      >
        {isDark ? '☀' : '◑'}
      </button>
    </header>
  );
}
"""

# ══════════════════════════════════════════════════════════════════════════════
#  src/App.jsx
# ══════════════════════════════════════════════════════════════════════════════
FILES["src/App.jsx"] = """\
import { useState, useEffect, useRef, useCallback } from 'react';
import { THEMES }           from './constants/themes.js';
import { DEFAULT_DURATION } from './constants/durations.js';
import { useTypingTest }    from './hooks/useTypingTest.js';
import { useLocalStorage }  from './hooks/useLocalStorage.js';
import Header      from './components/Header.jsx';
import Stats       from './components/Stats.jsx';
import TypingArea  from './components/TypingArea.jsx';
import Results     from './components/Results.jsx';

export default function App() {
  const [isDark,   setIsDark]   = useState(true);
  const [duration, setDuration] = useState(DEFAULT_DURATION);

  // Personal best persisted in localStorage
  const [personalBest, setPersonalBest] = useLocalStorage('keystroke_pb', null);

  const inputRef = useRef(null);
  const theme    = THEMES[isDark ? 'dark' : 'light'];

  const {
    text, typed, started, finished,
    timeLeft, stats,
    handleInput, reset,
  } = useTypingTest(duration);

  // Focus input on mount
  useEffect(() => { inputRef.current?.focus(); }, []);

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
      if (e.key === 'Tab')           { tabHeld = true; e.preventDefault(); }
      if (e.key === 'Enter' && tabHeld) restart();
    };
    const ku = (e) => { if (e.key === 'Tab') tabHeld = false; };
    window.addEventListener('keydown', kd);
    window.addEventListener('keyup',   ku);
    return () => {
      window.removeEventListener('keydown', kd);
      window.removeEventListener('keyup',   ku);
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

      <div style={{
        background:     theme.bg,
        color:          theme.text,
        minHeight:     '100vh',
        display:       'flex',
        flexDirection: 'column',
        alignItems:    'center',
        justifyContent:'center',
        padding:       'clamp(16px, 4vw, 48px) clamp(16px, 5vw, 32px)',
        transition:    'background 0.35s, color 0.35s',
        fontFamily:    "'Space Mono', monospace",
      }}>

        <Header
          isDark={isDark}
          onThemeToggle={() => setIsDark(d => !d)}
          duration={duration}
          onDurationChange={handleDurationChange}
          theme={theme}
        />

        <main style={{ width: '100%', maxWidth: '740px' }}>
          {!finished ? (
            <>
              {/* Live stats */}
              <div style={{ marginBottom: 'clamp(20px, 4vw, 36px)' }}>
                <Stats
                  timeLeft={timeLeft}
                  duration={duration}
                  stats={stats}
                  started={started}
                  theme={theme}
                />
              </div>

              {/* Typing card */}
              <div style={{
                background:   theme.surface,
                borderRadius: '14px',
                padding:      'clamp(18px, 3.5vw, 30px)',
                marginBottom: '14px',
                boxShadow: isDark
                  ? '0 6px 48px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)'
                  : '0 4px 24px rgba(0,0,0,0.09), inset 0 1px 0 rgba(255,255,255,0.8)',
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

              {/* Hint bar */}
              <div style={{
                display:        'flex',
                justifyContent: 'space-between',
                alignItems:     'center',
                fontSize:       '0.58rem',
                color:           theme.dim,
                letterSpacing:  '2px',
                textTransform:  'uppercase',
                flexWrap:       'wrap',
                gap:            '8px',
              }}>
                <span style={{ animation: !started ? 'pulse 2.5s ease infinite' : 'none' }}>
                  {started ? 'tab + enter  →  restart' : '▶ start typing to begin'}
                </span>
                {personalBest && <span>pb: {personalBest.wpm} wpm</span>}
              </div>
            </>
          ) : (
            /* Results card */
            <div style={{
              background:   theme.surface,
              borderRadius: '14px',
              padding:      'clamp(28px, 5vw, 52px) clamp(20px, 4vw, 40px)',
              boxShadow: isDark
                ? '0 6px 48px rgba(0,0,0,0.5)'
                : '0 4px 24px rgba(0,0,0,0.09)',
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

        <footer style={{
          marginTop:     'clamp(20px, 5vw, 44px)',
          fontSize:      '0.52rem',
          color:          theme.dim,
          letterSpacing: '4px',
          textTransform: 'uppercase',
          opacity:        0.7,
        }}>
          keystroke  ·  wpm  ·  accuracy  ·  kpm
        </footer>
      </div>
    </>
  );
}
"""

# ══════════════════════════════════════════════════════════════════════════════
#  README.md
# ══════════════════════════════════════════════════════════════════════════════
FILES["README.md"] = """\
# Keystroke — Typing Speed Tester

A sleek, responsive typing speed tester built with **React 18 + Vite + Tailwind CSS**.

---

## Features

| Feature | Detail |
|---|---|
| **Real-time WPM** | Correct chars / 5 / elapsed minutes |
| **Accuracy %** | Correct keystrokes ÷ total keystrokes |
| **Raw KPM** | All keystrokes ÷ elapsed minutes |
| **Timer** | 15 / 30 / 60 second modes |
| **Smooth cursor** | Blinking caret with glow, auto-scrolls |
| **Correct / incorrect highlighting** | Green correct, red incorrect, dim untyped |
| **Personal Best** | Saved to `localStorage` (persists across sessions) |
| **Light & Dark mode** | Toggle with exact design-token palettes |
| **Responsive** | Mobile-first, works from 320 px upward |
| **Keyboard shortcut** | `Tab + Enter` restarts instantly |

---

## Design Tokens

### Dark Mode
| Role | Hex |
|------|-----|
| Background | `#02122F` |
| Surface | `#23354D` |
| Border | `#495B7D` |
| Primary text | `#F0ECDD` |
| Secondary text / accent | `#8BA3C5` |

### Light Mode
| Role | Hex |
|------|-----|
| Primary text | `#0C1519` |
| Sub-text | `#3A3534` |
| Accent | `#724B39` |
| Highlight | `#CF9D7B` |

---

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (opens at http://localhost:5173)
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

**Requirements:** Node.js ≥ 18, npm ≥ 9

---

## Project Structure

```
typing-speed-tester/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx              # React entry point
    ├── App.jsx               # Root component & orchestration
    ├── index.css             # Global styles + keyframe animations
    ├── constants/
    │   ├── themes.js         # Dark / light colour palettes
    │   ├── durations.js      # [15, 30, 60] + default
    │   └── wordList.js       # ~200 common English words
    ├── utils/
    │   └── generateText.js   # Shuffle + slice word list
    ├── hooks/
    │   ├── useTypingTest.js  # Core state machine (timer, stats, input)
    │   └── useLocalStorage.js# Persistent useState wrapper
    └── components/
        ├── Header.jsx        # Logo + duration pills + theme toggle
        ├── Timer.jsx         # Countdown + progress bar
        ├── StatBox.jsx       # Single metric display
        ├── Stats.jsx         # Live stats row (Timer + 3× StatBox)
        ├── TypingArea.jsx    # Character renderer + hidden input
        └── Results.jsx       # Post-test summary card
```

---

## Customisation

- **Add words**: Edit `src/constants/wordList.js`
- **Add a new duration**: Add the value to `DURATIONS` in `src/constants/durations.js`
- **Change colours**: Edit `src/constants/themes.js`
- **Change word count**: Adjust the `generateText(80)` calls in `useTypingTest.js`

---

*Built with ❤️ and Space Mono.*
"""

# ─── Scaffold ─────────────────────────────────────────────────────────────────
ROOT = "typing-speed-tester"

def main():
    print()
    print(f"  {C}╔══════════════════════════════════════╗{W}")
    print(f"  {C}║  KEYSTROKE  —  Project Scaffolder    ║{W}")
    print(f"  {C}╚══════════════════════════════════════╝{W}")
    print()

    if os.path.exists(ROOT):
        warn(f"Directory '{ROOT}' already exists — files will be overwritten.")
    else:
        os.makedirs(ROOT)
        ok(f"Created root directory: {ROOT}/")
    print()

    for rel_path, content in FILES.items():
        full_path = os.path.join(ROOT, rel_path)
        dir_path  = os.path.dirname(full_path)
        if dir_path and not os.path.exists(dir_path):
            os.makedirs(dir_path, exist_ok=True)
            info(f"mkdir {os.path.relpath(dir_path, ROOT)}/")
        with open(full_path, "w", encoding="utf-8") as f:
            f.write(content)
        ok(rel_path)

    print()
    print(f"  {G}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━{W}")
    print(f"  {G}  All {len(FILES)} files written successfully!{W}")
    print(f"  {G}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━{W}")
    print()
    print(f"  {Y}Next steps:{W}")
    print(f"    {C}cd {ROOT}{W}")
    print(f"    {C}npm install{W}")
    print(f"    {C}npm run dev{W}")
    print()
    print(f"  App will open at  {G}http://localhost:5173{W}")
    print()

if __name__ == "__main__":
    main()
