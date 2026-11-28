export default function Tile({ letter = '', color = '', filled = false, delay = 0 }) {
  const className = color || (filled ? 'filled' : undefined)
  const style = color ? { animationDelay: `${delay}s` } : undefined

  return (
    <div className={className} style={style}>
      {letter}
    </div>
  )
}