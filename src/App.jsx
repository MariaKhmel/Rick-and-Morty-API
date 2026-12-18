import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchCharacters } from './api.js'
import CharacterCard from './components/CharacterCard.jsx'
import CharacterModal from './components/CharacterModal.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import { useTheme } from './useTheme.js'

const SEARCH_DELAY_MS = 400

export default function App() {
  const [status, setStatus] = useState('loading') // 'loading' | 'error' | 'loaded'
  const [characters, setCharacters] = useState([])
  const [count, setCount] = useState(0)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [attempt, setAttempt] = useState(0)
  const [nextPage, setNextPage] = useState(null)
  const [loadingMore, setLoadingMore] = useState(false)
  const [loadMoreError, setLoadMoreError] = useState(null)
  const loadMoreController = useRef(null)
  const [selectedCharacter, setSelectedCharacter] = useState(null)
  const searchRef = useRef(null)
  const { theme, toggleTheme } = useTheme()

  // Wait until typing pauses before searching.
  useEffect(() => {
    const id = setTimeout(() => setSearchTerm(query.trim()), SEARCH_DELAY_MS)
    return () => clearTimeout(id)
  }, [query])

  useEffect(() => {
    const controller = new AbortController()
    setStatus('loading')
    setError(null)
    setLoadingMore(false)
    setLoadMoreError(null)
    // An open details modal stays open: the debounced search can start right
    // after a card was clicked, and closing it then would look like a glitch.

    fetchCharacters({ name: searchTerm, signal: controller.signal })
      .then(({ results, count, nextPage }) => {
        setCharacters(results)
        setCount(count)
        setNextPage(nextPage)
        setStatus('loaded')
      })
      .catch((err) => {
        if (controller.signal.aborted) return
        setError(err)
        setStatus('error')
      })

    return () => {
      controller.abort()
      // A pending "Load more" belongs to the old search: drop it too.
      loadMoreController.current?.abort()
    }
  }, [searchTerm, attempt])

  const retry = useCallback(() => setAttempt((n) => n + 1), [])

  // Fetch the next page of the current list and add it below the cards.
  async function loadMore() {
    if (!nextPage || loadingMore) return
    const controller = new AbortController()
    loadMoreController.current = controller
    setLoadingMore(true)
    setLoadMoreError(null)
    try {
      const page = await fetchCharacters({ name: searchTerm, page: nextPage, signal: controller.signal })
      setCharacters((current) => {
        const seen = new Set(current.map((c) => c.id))
        return [...current, ...page.results.filter((c) => !seen.has(c.id))]
      })
      setNextPage(page.nextPage)
    } catch (err) {
      if (controller.signal.aborted) return
      setLoadMoreError(err)
    } finally {
      if (!controller.signal.aborted) setLoadingMore(false)
    }
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b border-slate-200/80 bg-white/80 backdrop-blur dark:border-slate-800/80 dark:bg-slate-950/80">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-lime-500 shadow-[0_0_12px] shadow-lime-500/60 dark:bg-lime-400" aria-hidden="true" />
            <span className="text-lg font-semibold tracking-tight">Rick and Morty</span>
          </div>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Rick and Morty <span className="text-lime-600 dark:text-lime-400">Characters</span>
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Browse characters from the Rick and Morty API
          </p>
        </div>

        <div className="relative mx-auto mb-10 max-w-xl">
          <label htmlFor="search" className="sr-only">
            Search by name
          </label>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 dark:text-slate-500"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            ref={searchRef}
            id="search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name…"
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-12 pr-4 text-base text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-lime-600 focus:outline-none focus:ring-2 focus:ring-lime-600/30 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-lime-400 dark:focus:ring-lime-400/30"
          />
        </div>

        {status === 'loading' && (
          <div role="status" className="flex flex-col items-center gap-3 py-20 text-slate-600 dark:text-slate-300">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-lime-600 dark:border-slate-700 dark:border-t-lime-400" />
            <p>Loading…</p>
          </div>
        )}

        {status === 'error' && (
          <div
            role="alert"
            className="mx-auto max-w-md rounded-xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-500/40 dark:bg-red-950/50"
          >
            <p className="mb-1 font-semibold text-red-700 dark:text-red-300">Could not load characters.</p>
            <p className="mb-4 text-sm text-red-600 dark:text-red-200">{error?.message}</p>
            <button
              type="button"
              onClick={retry}
              className="rounded-lg bg-red-600 px-4 py-2 font-medium text-white shadow-sm hover:bg-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 dark:bg-red-500 dark:hover:bg-red-400 dark:focus-visible:ring-offset-slate-950"
            >
              Try again
            </button>
          </div>
        )}

        {status === 'loaded' && characters.length === 0 && (
          <p className="py-20 text-center text-slate-500 dark:text-slate-400">
            No characters match “{searchTerm}”.
          </p>
        )}

        {status === 'loaded' && characters.length > 0 && (
          <>
            {searchTerm && (
              <p className="mb-6 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
                Found {count} {count === 1 ? 'character' : 'characters'}
              </p>
            )}
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {characters.map((character) => (
                <li key={character.id}>
                  <CharacterCard character={character} onSelect={setSelectedCharacter} />
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col items-center gap-3">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Showing {characters.length} of {count}
              </p>
              {loadMoreError && (
                <p role="alert" className="text-sm text-red-600 dark:text-red-300">
                  Could not load more characters. {loadMoreError.message}
                </p>
              )}
              <button
                type="button"
                onClick={loadMore}
                // No next page: everything is loaded, so the button is grey and inactive.
                disabled={loadingMore || !nextPage}
                className={`inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 font-medium shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                  nextPage
                    ? 'border-slate-200 bg-white text-slate-800 hover:border-lime-600 hover:text-lime-700 focus-visible:ring-lime-600 focus-visible:ring-offset-slate-50 disabled:cursor-wait disabled:opacity-70 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-lime-400 dark:hover:text-lime-300 dark:focus-visible:ring-lime-400 dark:focus-visible:ring-offset-slate-950'
                    : 'cursor-not-allowed border-slate-200 bg-slate-200 text-slate-400 shadow-none dark:border-slate-800 dark:bg-slate-800 dark:text-slate-500'
                }`}
              >
                {loadingMore && (
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-lime-600 dark:border-slate-600 dark:border-t-lime-400"
                  />
                )}
                {loadingMore ? 'Loading…' : loadMoreError ? 'Try again' : 'Load more'}
              </button>
            </div>
          </>
        )}
      </main>

      {selectedCharacter && (
        <CharacterModal
          key={selectedCharacter.id}
          character={selectedCharacter}
          fallbackFocusRef={searchRef}
          onClose={() => setSelectedCharacter(null)}
        />
      )}
    </div>
  )
}
