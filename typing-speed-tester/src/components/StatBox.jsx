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
