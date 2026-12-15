import map from '../data/storyMap.json'


/** Inline-SVG chapter map: visited chapters gilt and labelled, the rest fogged. */
export default function StoryMap({ visited }: { visited: string[] }) {
  const seen = new Set(visited)
  const names = map.nodes.filter((n) => seen.has(n.id)).map((n) => n.label)
  const row = map.nodes.filter((n) => n.y === 50).sort((a, b) => a.x - b.x).map((n) => n.id)
  const at = (id: string) => map.nodes.find((n) => n.id === id)!
  return (
    <svg
      viewBox="-4 6 108 90"
      role="img"
      aria-label={`Story map: you visited ${names.join(', ') || 'nothing yet'}`}
      className="mx-auto h-auto max-h-[38dvh] w-full max-w-xl"
    >
      <defs>
        {/* generous filter region: the default 10% margin clips the blur into a square */}
        <filter id="fog" x="-2" y="-2" width="5" height="5"><feGaussianBlur stdDeviation="1.2" /></filter>
      </defs>
      {map.edges.map(([a, b]) => {
        const lit = seen.has(a) && seen.has(b)
        const [p, q] = [at(a), at(b)]
        return (
          <line
            key={a + b}
            x1={p.x} y1={p.y} x2={q.x} y2={q.y}
            stroke={lit ? '#c9a227' : '#f4e9d0'}
            strokeWidth={lit ? 1.2 : 0.6}
            opacity={lit ? 1 : 0.3}
          />
        )
      })}
      {map.nodes.map((n) => {
        const on = seen.has(n.id)
        // Main row alternates labels above/below; below-labels on the right half end at their dot so they never collide.
        const above = n.y < 50 || (n.y === 50 && row.indexOf(n.id) % 2 === 1)
        const right = !above && n.x > 65
        return (
          <g key={n.id} opacity={on ? 1 : 0.3} filter={on ? undefined : 'url(#fog)'}>
            <circle cx={n.x} cy={n.y} r={2.6} fill={on ? '#c9a227' : '#f4e9d0'} stroke="#3b2a1a" strokeWidth={0.4} />
            {on && (
              <text x={right ? n.x + 2.5 : n.x} y={n.y + (above ? -5 : 8)} textAnchor={right ? 'end' : 'middle'} fontSize={3.1} fill="#f4e9d0" fontFamily="var(--font-display)">
                {n.label}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}
