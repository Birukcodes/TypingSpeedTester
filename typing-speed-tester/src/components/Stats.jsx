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
