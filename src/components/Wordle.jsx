import { useEffect } from 'react'
import useWordle from './Hooks/Usewordle.js'
import Board from './Board.jsx'
import Keyboard from './Keyboard.jsx'

export default function Wordle({ solution, onPlayAgain }) {
  const { turn, currentGuess, guesses, isCorrect, usedKeys, message, handleKeyup } =
    useWordle(solution)

  useEffect(() => {
    const onKeyup = (event) => {
      const key = event.key
      if (key === 'Enter' || key === 'Backspace' || /^[A-Za-z]$/.test(key)) {
        handleKeyup(key)
      }
    }

    window.addEventListener('keyup', onKeyup)
    return () => window.removeEventListener('keyup', onKeyup)
  }, [handleKeyup])

  const gameOver = isCorrect || turn >= 6

  return (
    <div>
      <div className="message">{message}</div>
      <Board guesses={guesses} currentGuess={currentGuess} turn={turn} />
      <Keyboard usedKeys={usedKeys} onKey={handleKeyup} />

      {gameOver && (
        <div className="modal">
          <div>
            <h1>{isCorrect ? 'You won!' : 'Game over'}</h1>
            <p>The solution was:</p>
            <p className="solution">{solution}</p>
            <button className="play-again" type="button" onClick={onPlayAgain}>
              Play again
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
