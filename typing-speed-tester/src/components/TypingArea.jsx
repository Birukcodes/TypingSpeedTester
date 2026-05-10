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
