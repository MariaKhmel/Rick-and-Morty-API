import CharacterImage from './CharacterImage.jsx'

// Dot colour for the API's status values: Alive, Dead, unknown.
const STATUS_DOT = {
  alive: 'bg-lime-500',
  dead: 'bg-red-500',
}

// Empty text from the API is shown as "Unknown", never as a blank row.
function show(value) {
  const text = String(value ?? '').trim()
  if (text === '' || text.toLowerCase() === 'unknown') return 'Unknown'
  return text
}

export default function CharacterCard({ character, onSelect }) {
  const status = show(character.status)
  const dot = STATUS_DOT[status.toLowerCase()] ?? 'bg-slate-400'

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-lime-500/60 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-lime-400/60">
      <div className="aspect-square w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        <CharacterImage
          src={character.image}
          alt={character.name}
          loading="lazy"
          className="aspect-square h-full w-full transition duration-300 group-hover:scale-105"
        />
      </div>
      <h2 className="px-4 pt-3.5 text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100">
        {/* The button's ::after covers the whole card, so a click anywhere opens the details.
            The button is a block that truncates its own text: an inline-block inside a
            truncated heading would be hidden whole, overlay included. */}
        <button
          type="button"
          onClick={() => onSelect(character)}
          aria-haspopup="dialog"
          className="block w-full cursor-pointer truncate text-left after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:ring-[3px] focus-visible:after:ring-inset focus-visible:after:ring-lime-600 dark:focus-visible:after:ring-lime-400"
        >
          {character.name}
        </button>
      </h2>
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 px-4 pb-3.5 pt-2 text-sm">
        <dt className="text-slate-500 dark:text-slate-400">Status</dt>
        <dd className="flex min-w-0 items-center gap-1.5 text-slate-800 dark:text-slate-200">
          <span className={`h-2 w-2 shrink-0 rounded-full ${dot}`} aria-hidden="true" />
          <span className="truncate">{status}</span>
        </dd>
        <dt className="text-slate-500 dark:text-slate-400">Species</dt>
        <dd className="truncate text-slate-800 dark:text-slate-200">{show(character.species)}</dd>
      </dl>
    </article>
  )
}
