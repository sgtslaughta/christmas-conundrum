/** Five-pip die, drawn to match the toolbar's stroke icons (no emoji). */
export default function Die({ size = 20 }: { size?: number }) {
  return (
    <svg className="die" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
      {[[8.5, 8.5], [15.5, 8.5], [12, 12], [8.5, 15.5], [15.5, 15.5]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.4" fill="currentColor" stroke="none" />)}
    </svg>
  )
}
