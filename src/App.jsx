import { useCallback, useEffect, useState } from 'react'
import { fetchCharacters } from './api.js'
import CharacterCard from './components/CharacterCard.jsx'

const SEARCH_DELAY_MS = 400

export default function App() {
  const [status, setStatus] = useState('loading') // 'loading' | 'error' | 'loaded'
  const [characters, setCharacters] = useState([])
  const [count, setCount] = useState(0)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [attempt, setAttempt] = useState(0)

  // Wait until typing pauses before searching.
  useEffect(() => {
    const id = setTimeout(() => setSearchTerm(query.trim()), SEARCH_DELAY_MS)
    return () => clearTimeout(id)
  }, [query])

  useEffect(() => {
    const controller = new AbortController()
    setStatus('loading')
    setError(null)

    fetchCharacters({ name: searchTerm, signal: controller.signal })
      .then(({ results, count }) => {
        setCharacters(results)
        setCount(count)
        setStatus('loaded')
      })
      .catch((err) => {
        if (controller.signal.aborted) return
        setError(err)
        setStatus('error')
      })

    return () => controller.abort()
  }, [searchTerm, attempt])

  const retry = useCallback(() => setAttempt((n) => n + 1), [])

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 py-10 text-slate-100">
      <h1 className="mb-6 text-center text-4xl font-bold text-lime-400">
        Rick and Morty Characters
      </h1>

      <div className="mx-auto mb-8 max-w-md">
        <label htmlFor="search" className="sr-only">
          Search by name
        </label>
        <input
          id="search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name…"
          className="w-full rounded-lg bg-slate-800 px-4 py-2 text-slate-100 ring-1 ring-white/10 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-lime-400"
        />
      </div>

      {status === 'loading' && (
        <div role="status" className="flex flex-col items-center gap-3 py-20 text-slate-300">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-600 border-t-lime-400" />
          <p>Loading…</p>
        </div>
      )}

      {status === 'error' && (
        <div role="alert" className="mx-auto max-w-md rounded-lg bg-red-950/60 p-6 text-center ring-1 ring-red-500/50">
          <p className="mb-1 font-semibold text-red-300">Could not load characters.</p>
          <p className="mb-4 text-sm text-red-200">{error?.message}</p>
          <button
            type="button"
            onClick={retry}
            className="rounded-lg bg-red-500 px-4 py-2 font-medium text-white hover:bg-red-400"
          >
            Try again
          </button>
        </div>
      )}

      {status === 'loaded' && characters.length === 0 && (
        <p className="py-20 text-center text-slate-400">
          No characters match “{searchTerm}”.
        </p>
      )}

      {status === 'loaded' && characters.length > 0 && (
        <>
          {searchTerm && (
            <p className="mb-4 text-center text-slate-400">
              Found {count} {count === 1 ? 'character' : 'characters'}
            </p>
          )}
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {characters.map((character) => (
              <li key={character.id}>
                <CharacterCard character={character} />
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  )
}
