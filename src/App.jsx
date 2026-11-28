import { useState } from 'react'
import Wordle from './components/Wordle.jsx'
import { pickRandomWord } from './Data/Word.js'
import './App.css'

function App() {
  // `round` changes on "Play again", which remounts <Wordle /> with a fresh game
  const [round, setRound] = useState(0)
  const [solution, setSolution] = useState(() => pickRandomWord())

  const playAgain = () => {
    setSolution(pickRandomWord())
    setRound((r) => r + 1)
  }

  return (
    <div className="App">
      <h1>Wordle</h1>
      <Wordle key={round} solution={solution} onPlayAgain={playAgain} />
    </div>
  )
}

export default App