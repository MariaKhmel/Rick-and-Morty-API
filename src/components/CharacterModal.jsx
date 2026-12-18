import { useEffect, useRef } from 'react'
import CharacterImage from './CharacterImage.jsx'

const FIELDS = [
  ['Status', 'status'],
  ['Species', 'species'],
  ['Type', 'type'],
  ['Gender', 'gender'],
]

// A value is shown only if it carries real information: no null, undefined,
// empty text or the API's "unknown".
function hasValue(value) {
  if (value === null || value === undefined) return false
  const text = String(value).trim()
  return text !== '' && text.toLowerCase() !== 'unknown'
}

export function visibleFields(character) {
  return FIELDS.filter(([, key]) => hasValue(character[key])).map(([label, key]) => ({
    label,
    value: String(character[key]).trim(),
  }))
}

export default function CharacterModal({ character, fallbackFocusRef, onClose }) {
  const dialogRef = useRef(null)
  // Where the pointer went down: a drag from inside to the backdrop must not close.
  const pressedOnBackdrop = useRef(false)

  // false once React has removed the dialog: our own close() in the cleanup
  // must not report a close back to the parent.
  const mounted = useRef(true)

  useEffect(() => {
    mounted.current = true
    const dialog = dialogRef.current
    // React removes the <dialog> before this cleanup runs, so the browser
    // cannot return focus itself: remember the card button and refocus it.
    const opener = document.activeElement
    dialog.showModal()
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    return () => {
      mounted.current = false
      document.body.style.overflow = overflow
      if (dialog.open) dialog.close()
      // A search may have replaced the cards meanwhile: then the card is gone,
      // so focus the search field instead of losing focus to the page.
      if (opener?.isConnected) opener.focus()
      else fallbackFocusRef?.current?.focus()
    }
  }, [])

  // Escape, the Android back button and any other way the browser closes the
  // dialog all end in a `close` event: clear the selection so the page unlocks
  // and the same card can be opened again.
  // The event is queued, so it can arrive late: skip it if the dialog is gone
  // or was opened again meanwhile (StrictMode runs the effect twice in dev).
  function handleNativeClose() {
    if (mounted.current && !dialogRef.current.open) onClose()
  }

  // The backdrop belongs to the <dialog> element, so the click target can't
  // tell it from the dialog's own scrollbar: compare the pointer with the box.
  function isOutside(event) {
    const box = dialogRef.current.getBoundingClientRect()
    return (
      event.clientX < box.left ||
      event.clientX > box.right ||
      event.clientY < box.top ||
      event.clientY > box.bottom
    )
  }

  function handlePointerDown(event) {
    pressedOnBackdrop.current = isOutside(event)
  }

  function handleClick(event) {
    // A click from the keyboard (Enter on a button) has no pointer position.
    if (event.detail > 0 && pressedOnBackdrop.current && isOutside(event)) onClose()
    pressedOnBackdrop.current = false
  }

  const fields = visibleFields(character)
  const titleId = `character-${character.id}-title`

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={handleNativeClose}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      // Never taller than the screen; on short screens the content scrolls.
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto overscroll-contain rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/60 backdrop:backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="relative">
        <CharacterImage
          src={character.image}
          alt={character.name}
          // Capped so the name and fields stay in view on short screens.
          className="aspect-square max-h-[55dvh] w-full bg-slate-100 dark:bg-slate-800"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          title="Close"
          className="group/close absolute right-3 top-3 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-700 shadow-md shadow-slate-900/20 backdrop-blur transition duration-200 hover:scale-110 hover:border-lime-500 hover:bg-white hover:text-lime-700 hover:shadow-lg hover:shadow-lime-500/40 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-600 motion-reduce:transition-none motion-reduce:hover:scale-100 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200 dark:shadow-black/50 dark:hover:border-lime-400 dark:hover:bg-slate-900 dark:hover:text-lime-300 dark:hover:shadow-lime-400/30 dark:focus-visible:ring-lime-400"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-5 w-5 transition-transform duration-200 group-hover/close:rotate-90 motion-reduce:transition-none motion-reduce:group-hover/close:rotate-0" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
      <div className="px-6 py-5">
        <h2 id={titleId} className="text-2xl font-bold tracking-tight">
          {character.name}
        </h2>
        {fields.length > 0 && (
          <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
            {fields.map(({ label, value }) => (
              <div key={label} className="contents">
                <dt className="font-medium text-slate-500 dark:text-slate-400">{label}</dt>
                <dd className="text-slate-900 dark:text-slate-100">{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </dialog>
  )
}
