import { useEffect, useRef, useState } from 'react'

// The image server sometimes answers 429 Too Many Requests when many avatars
// load at once; the browser then shows a broken image. Retry a few times with
// a growing pause, then fall back to a placeholder. Used by the card and the
// detail modal, so neither ever shows a broken-image icon.
const MAX_RETRIES = 3
const RETRY_DELAY_MS = 1000

export default function CharacterImage({ src, alt, loading, className = '' }) {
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
    // Random extra pause so images that failed together don't retry together.
    const delay = RETRY_DELAY_MS * 2 ** attempt * (1 + Math.random())
    timer.current = setTimeout(() => {
      setWaiting(false)
      setAttempt((n) => n + 1)
    }, delay)
  }

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center text-sm text-slate-500 dark:text-slate-400 ${className}`}
      >
        Image unavailable
      </div>
    )
  }

  return (
    <img
      // A new key remounts the <img>, so the browser requests it again.
      key={attempt}
      src={src}
      alt={alt}
      loading={loading}
      width="300"
      height="300"
      onError={handleError}
      // Hide the broken-image icon while a retry is pending.
      className={`object-cover ${className} ${waiting ? 'invisible' : ''}`}
    />
  )
}
