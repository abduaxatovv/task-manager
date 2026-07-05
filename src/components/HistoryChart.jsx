import { useMemo } from 'react';

// Chiziqli tarix grafigi — Task Manager'dagi kabi to'ldirilgan maydon grafigi
export default function HistoryChart({
  history,
  max = 100,
  height = 120,
  color = 'var(--black)',
  gridLines = 4,
  unit = '%',
  formatValue,
}) {
  const width = 400;
  const points = useMemo(() => {
    if (history.length === 0) return '';
    const step = width / (history.length - 1 || 1);
    return history
      .map((v, i) => {
        const x = i * step;
        const y = height - (clamp01(v / max) * height);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  }, [history, max, height]);

  const areaPoints = points ? `0,${height} ${points} ${width},${height}` : '';
  const latest = history[history.length - 1] ?? 0;

  return (
    <div className="chart-wrap">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className="chart-svg"
        role="img"
        aria-label={`Grafik, joriy qiymat ${formatValue ? formatValue(latest) : Math.round(latest) + unit}`}
      >
        {Array.from({ length: gridLines + 1 }).map((_, i) => (
          <line
            key={i}
            x1="0"
            x2={width}
            y1={(height / gridLines) * i}
            y2={(height / gridLines) * i}
            stroke="var(--line)"
            strokeWidth="1"
          />
        ))}
        {areaPoints && (
          <polygon points={areaPoints} fill={color} opacity="0.08" />
        )}
        {points && (
          <polyline
            points={points}
            fill="none"
            stroke={color}
            strokeWidth="1.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        )}
      </svg>
    </div>
  );
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}
