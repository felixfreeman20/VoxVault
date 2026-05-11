'use client'

import { useState } from 'react'

export default function Coinflip() {
  const [result, setResult] = useState("")

  function flip() {
    const r = Math.random() > 0.5 ? "Heads" : "Tails"
    setResult(r)
  }

  return (
    <main style={{padding: 40}}>
      <h1>Coinflip</h1>

      <button onClick={flip} style={{
        padding: "14px 24px",
        background: "#8b5cf6",
        border: "none",
        borderRadius: 12,
        color: "white"
      }}>
        Flip
      </button>

      <h2>{result}</h2>
    </main>
  )
}
