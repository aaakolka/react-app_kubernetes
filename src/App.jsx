import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="app">
      <section className="card" aria-labelledby="app-title">
        <p className="eyebrow">Simple React App</p>
        <h1 id="app-title">Ready to build</h1>
        <p className="subtitle">
          A clean starting point for your next idea.
        </p>

        <div className="counter" aria-live="polite">
          <span>Count</span>
          <strong>{count}</strong>
        </div>

        <div className="actions">
          <button type="button" onClick={() => setCount((value) => value - 1)}>
            -1
          </button>
          <button
            type="button"
            className="primary"
            onClick={() => setCount((value) => value + 1)}
          >
            Add one
          </button>
          <button type="button" onClick={() => setCount(0)}>
            Reset
          </button>
        </div>
      </section>
    </main>
  )
}

export default App
