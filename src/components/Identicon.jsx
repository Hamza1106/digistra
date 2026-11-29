// GitHub-style identicon: a unique, symmetric 5x5 pattern generated from a name
function hash(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export default function Identicon({ name }) {
  let seed = hash(name.toLowerCase())
  const rand = () => {
    seed = Math.imul(seed ^ (seed >>> 15), 2246822507) >>> 0
    seed = Math.imul(seed ^ (seed >>> 13), 3266489909) >>> 0
    return ((seed ^= seed >>> 16) >>> 0) / 4294967296
  }

  const cells = []
  for (let y = 0; y < 5; y++) {
    for (let x = 0; x < 3; x++) {
      const r = rand()
      if (r < 0.5) continue
      const opacity = r > 0.82 ? 1 : r > 0.66 ? 0.6 : 0.3
      cells.push({ x, y, opacity })
      if (x < 2) cells.push({ x: 4 - x, y, opacity }) // mirror
    }
  }

  return (
    <svg className="identicon" viewBox="0 0 5 5" aria-hidden="true">
      {cells.map((c, i) => (
        <rect key={i} x={c.x + 0.06} y={c.y + 0.06} width="0.88" height="0.88" rx="0.12"
          fill="var(--accent-text)" opacity={c.opacity} style={{ '--i': i }} />
      ))}
    </svg>
  )
}
