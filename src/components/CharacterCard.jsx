import { useEffect, useRef, useState } from 'react'

// The image server sometimes answers 429 Too Many Requests when many avatars
// load at once; the browser then shows a broken image. Retry a few times with
// a growing pause, then fall back to a placeholder.
const MAX_RETRIES = 3
const RETRY_DELAY_MS = 1000

export default function CharacterCard({ character }) {
  const [attempt, setAttempt] = useState(0)
  const [failed, setFailed] = useState(false)
  const [waiting, setWaiting] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  function handleError() {
    if (attempt >= MAX_RETRIES) {
      setFailed(true)
      return
    }
    setWaiting(true)
    // Random extra pause so cards that failed together don't retry together.
    const delay = RETRY_DELAY_MS * 2 ** attempt * (1 + Math.random())
    timer.current = setTimeout(() => {
      setWaiting(false)
      setAttempt((n) => n + 1)
    }, delay)
  }

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-lime-500/60 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-lime-400/60">
      <div className="aspect-square w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        {failed ? (
          <div
            role="img"
            aria-label={character.name}
            className="flex h-full w-full items-center justify-center text-sm text-slate-500 dark:text-slate-400"
          >
            Image unavailable
          </div>
        ) : (
          <img
            // A new key remounts the <img>, so the browser requests it again.
            key={attempt}
            src={character.image}
            alt={character.name}
            loading="lazy"
            width="300"
            height="300"
            onError={handleError}
            // Hide the broken-image icon while a retry is pending.
            className={`aspect-square w-full object-cover transition duration-300 group-hover:scale-105 ${waiting ? 'invisible' : ''}`}
          />
        )}
      </div>
      <h2 className="truncate px-4 py-3.5 text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100">
        {character.name}
      </h2>
    </article>
  )
}
