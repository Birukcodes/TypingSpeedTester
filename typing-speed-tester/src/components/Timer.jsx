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
