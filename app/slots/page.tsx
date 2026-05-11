'use client'

import { useState } from 'react'

export default function Slots() {
  const symbols = ['🍒', '💎', '7️⃣', '🔥']
  const [roll, setRoll] = useState(['❔','❔','❔'])

  function spin() {
    const newRoll = [
      symbols[Math.floor(Math.random()*symbols.length)],
      symbols[Math.floor(Math.random()*symbols.length)],
      symbols[Math.floor(Math.random()*symbols.length)],
    ]

    setRoll(newRoll)
  }

  return (
    <main style={{padding: 40}}>
      <h1>Slots</h1>

      <div style={{
        fontSize: 64,
        margin: "30px 0"
      }}>
        {roll.join(' ')}
      </div>

      <button onClick={spin} style={{
        padding: "14px 24px",
        background: "#8b5cf6",
        border: "none",
        borderRadius: 12,
        color: "white"
      }}>
        Spin
      </button>
    </main>
  )
}
