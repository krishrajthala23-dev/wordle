export default function checkGuess(guess, solution) {
  const solutionLetters = solution.toLowerCase().split('')
  const guessLetters = guess.toLowerCase().split('')
  const formatted = guessLetters.map((key) => ({ key, color: 'grey' }))

  formatted.forEach((letter, index) => {
    if (letter.key === solutionLetters[index]) {
      letter.color = 'green'
      solutionLetters[index] = null
    }
  })

  formatted.forEach((letter) => {
    if (letter.color !== 'green') {
      const matchIndex = solutionLetters.indexOf(letter.key)
      if (matchIndex !== -1) {
        letter.color = 'yellow'
        solutionLetters[matchIndex] = null
      }
    }
  })

  return formatted
}