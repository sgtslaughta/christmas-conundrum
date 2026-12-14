const COUNT = 40
// deterministic pseudo-random in [0,1) so render stays pure
const r = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1

export default function Snow() {
  const flakes = Array.from({ length: COUNT }, (_, i) => ({
    left: r(i, 1) * 100,
    size: 2 + r(i, 2) * 4,
    dur: 8 + r(i, 3) * 10,
    delay: -r(i, 4) * 18,
    drift: r(i, 5) * 80 - 40,
  }))
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
      {flakes.map((f, i) => (
        <span
          key={i}
          className="flake"
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            animationDuration: `${f.dur}s`,
            animationDelay: `${f.delay}s`,
            ['--drift' as string]: `${f.drift}px`,
          }}
        />
      ))}
    </div>
  )
}
