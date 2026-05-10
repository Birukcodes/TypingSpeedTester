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
