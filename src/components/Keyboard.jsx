const ROWS = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['Enter', 'z', 'x', 'c', 'v', 'b', 'n', 'm', 'Backspace'],
]

// On-screen keyboard. Each key is colored by the best result
// that letter has had so far (green > yellow > grey).
export default function Keyboard({ usedKeys, onKey }) {
  return (
    <div className="keypad">
      {ROWS.map((row, r) => (
        <div className="keypad-row" key={r}>
          {row.map((k) => (
            <button
              key={k}
              className={`key ${usedKeys[k] || ''} ${k.length > 1 ? 'wide' : ''}`}
              onClick={(e) => {
                onKey(k)
                e.currentTarget.blur() // keep focus off buttons so Enter doesn't double-fire
              }}
            >
              {k === 'Backspace' ? '⌫' : k}
            </button>
          ))}
        </div>
      ))}
    </div>
  )
}