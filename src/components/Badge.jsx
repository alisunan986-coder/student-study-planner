
export default function Badge({ tone = 'neutral', children }) {
  const toneClass = `badge--${tone}`
  return <span className={`badge ${toneClass}`}>{children}</span>
}

