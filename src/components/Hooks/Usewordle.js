import { useState } from 'react'
import { isValidWord } from '../../Data/Word.js'
import checkGuess from '../Utils/Checkguess.js'

const MAX_TURNS = 6
const WORD_LENGTH = 5

const useWordle = (solution) => {
  const [turn, setTurn] = useState(0)
  const [currentGuess, setCurrentGuess] = useState('')
  const [guesses, setGuesses] = useState([...Array(MAX_TURNS)]) // each guess is an array of {key, color}
  const [history, setHistory] = useState([]) // each guess is a string
  const [isCorrect, setIsCorrect] = useState(false)
  const [usedKeys, setUsedKeys] = useState({}) // {a: 'grey', b: 'green', ...}
  const [message, setMessage] = useState('')

  const flash = (text) => {
    setMessage(text)
    setTimeout(() => setMessage(''), 1500)
  }

  const addNewGuess = (formattedGuess) => {
    if (currentGuess === solution) setIsCorrect(true)

    setGuesses((prev) => {
      const next = [...prev]
      next[turn] = formattedGuess
      return next
    })
    setHistory((prev) => [...prev, currentGuess])
    setTurn((prev) => prev + 1)

    setUsedKeys((prev) => {
      const next = { ...prev }
      const rank = { grey: 0, yellow: 1, green: 2 }
      formattedGuess.forEach(({ key, color }) => {
        const current = next[key]
        if (current === undefined || rank[color] > rank[current]) next[key] = color
      })
      return next
    })

    setCurrentGuess('')
  }

  // Handles a single key press (physical or on-screen keyboard)
  const handleKeyup = (key) => {
    if (isCorrect || turn >= MAX_TURNS) return

    if (key === 'Enter') {
      if (currentGuess.length !== WORD_LENGTH) {
        flash('Not enough letters')
        return
      }
      if (history.includes(currentGuess)) {
        flash('You already tried that word')
        return
      }
      if (!isValidWord(currentGuess)) {
        flash('Not in word list')
        return
      }
      addNewGuess(checkGuess(currentGuess, solution))
      return
    }

    if (key === 'Backspace') {
      setCurrentGuess((prev) => prev.slice(0, -1))
      return
    }

    if (/^[A-Za-z]$/.test(key) && currentGuess.length < WORD_LENGTH) {
      setCurrentGuess((prev) => prev + key.toLowerCase())
    }
  }

  return { turn, currentGuess, guesses, isCorrect, usedKeys, message, handleKeyup }
}

export default useWordle