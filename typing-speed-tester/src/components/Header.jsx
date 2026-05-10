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
