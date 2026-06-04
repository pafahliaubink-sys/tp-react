// Partie 5 - Compteur avec useState
// Demontre : useState, gestion d'evenements, rendu conditionnel, limite max

import { useState } from 'react'

const MAX = 10

function Counter() {
  // useState : [valeur actuelle, fonction de mise a jour]
  const [count, setCount] = useState(0)

  const increment = () => {
    if (count < MAX) setCount((currentCount) => currentCount + 1)
  }

  const decrement = () => {
    if (count > 0) setCount((currentCount) => currentCount - 1)
  }

  const reset = () => setCount(0)

  // Couleur dynamique selon la valeur
  const displayColor =
    count >= MAX ? '#A32D2D' : count > 5 ? '#633806' : '#1a1a18'

  return (
    <div className="panel">
      <div className="counter-section">
        <div className="counter-display" style={{ color: displayColor }}>
          {count}
        </div>
        <div className="counter-label">Valeur actuelle (max : {MAX})</div>

        <div className="counter-btns">
          <button onClick={decrement} disabled={count === 0}>
            - D&eacute;cr&eacute;menter
          </button>
          <button className="btn-primary" onClick={increment} disabled={count >= MAX}>
            + Incr&eacute;menter
          </button>
          <button onClick={reset}>Reinitialiser</button>
        </div>

        {/* Message conditionnel quand la limite est atteinte */}
        {count >= MAX && (
          <div className="msg msg--warn">
            Limite maximale atteinte ({MAX}). Cliquez sur Reinitialiser pour continuer.
          </div>
        )}
      </div>
    </div>
  )
}

export default Counter
