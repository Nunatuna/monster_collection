import { useEffect, useRef, useState } from 'react'
import CanCard from './components/CanCard.jsx'
import Stars from './components/Stars.jsx'
import { cans } from './data/cans.js'
import { useRatings } from './data/useRatings.js'
import './App.css'

const collected = cans.filter((c) => c.collected)
const missing = cans.filter((c) => !c.collected)

const VIEWS = {
  all: { label: 'All', list: [...collected, ...missing] },
  collected: { label: 'Collected', list: collected },
  missing: { label: 'Not yet', list: missing },
}

export default function App() {
  const [filter, setFilter] = useState('all')
  const [openCan, setOpenCan] = useState(null)
  const [copyStatus, setCopyStatus] = useState('Copy ratings')
  const { ratings, rate } = useRatings()
  const dialog = useRef(null)

  useEffect(() => {
    if (openCan) dialog.current.showModal()
  }, [openCan])

  async function copyRatings() {
    const rated = Object.fromEntries(Object.entries(ratings).filter(([, n]) => n > 0))
    try {
      await navigator.clipboard.writeText(`export const ratings = ${JSON.stringify(rated, null, 2)}\n`)
      setCopyStatus('Ratings copied')
    } catch {
      setCopyStatus('Copying failed')
    }
    setTimeout(() => setCopyStatus('Copy ratings'), 2000)
  }

  return (
    <main className="app">
      <header className="app__header">
        <h1 className="app__title">Can Collection</h1>
        <p className="app__count">
          {collected.length} of {cans.length} collected
        </p>
        <progress className="app__progress" value={collected.length} max={cans.length} aria-label="Collection progress" />
      </header>

      <nav className="app__filters" aria-label="Filter cans">
        {Object.entries(VIEWS).map(([key, view]) => (
          <button
            key={key}
            type="button"
            className="app__filter"
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
          >
            {view.label} <span>{view.list.length}</span>
          </button>
        ))}
      </nav>

      {VIEWS[filter].list.length === 0 ? (
        <p className="app__empty">No cans in this view.</p>
      ) : (
        <div className="app__grid">
          {VIEWS[filter].list.map((can) => (
            <CanCard
              key={can.id}
              {...can}
              rating={ratings[can.id]}
              onRate={(n) => rate(can.id, n)}
              onOpen={() => setOpenCan(can)}
            />
          ))}
        </div>
      )}

      <footer className="app__footer">
        {/* <button type="button" onClick={copyRatings}>{copyStatus}</button> */}
      </footer>

      <dialog
        ref={dialog}
        className="viewer"
        aria-label={openCan?.name}
        onClose={() => setOpenCan(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        {openCan && (
          <div className="viewer__body">
            <img src={openCan.image} alt={openCan.name} />
            <h2>{openCan.name}</h2>
            <Stars name={openCan.name} value={ratings[openCan.id]} onRate={(n) => rate(openCan.id, n)} />
            <button type="button" className="viewer__close" onClick={() => dialog.current.close()}>
              Close
            </button>
          </div>
        )}
      </dialog>
    </main>
  )
}
