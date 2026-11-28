import Tile from './Tile.jsx'

const WORD_LENGTH = 5

export default function Row({ guess, currentGuess }) {
  // A submitted row: colored, flipping tiles
  if (guess) {
    return (
      <div className="row past">
        {guess.map((l, i) => (
          <Tile key={i} letter={l.key} color={l.color} delay={i * 0.2} />
        ))}
      </div>
    )
  }

  // The row currently being typed
  if (currentGuess !== undefined) {
    const letters = currentGuess.split('')
    return (
      <div className="row current">
        {letters.map((letter, i) => (
          <Tile key={i} letter={letter} filled />
        ))}
        {[...Array(WORD_LENGTH - letters.length)].map((_, i) => (
          <Tile key={`empty-${i}`} />
        ))}
      </div>
    )
  }

  // An empty row
  return (
    <div className="row">
      {[...Array(WORD_LENGTH)].map((_, i) => (
        <Tile key={i} />
      ))}
    </div>
  )
}