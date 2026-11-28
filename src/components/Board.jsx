import Row from './Row.jsx'

// The 6x5 game board: one Row per turn.
// - rows before the current turn show colored guesses
// - the current turn shows what's being typed
// - rows after are empty
export default function Board({ guesses, currentGuess, turn }) {
  return (
    <div className="grid">
      {guesses.map((guess, i) =>
        turn === i ? (
          <Row key={i} currentGuess={currentGuess} />
        ) : (
          <Row key={i} guess={guess} />
        )
      )}
    </div>
  )
}