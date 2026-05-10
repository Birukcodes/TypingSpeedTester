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
