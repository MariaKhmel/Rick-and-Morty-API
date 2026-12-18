import CharacterImage from './CharacterImage.jsx'

export default function CharacterCard({ character, onSelect }) {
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
      <h2 className="px-4 py-3.5 text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100">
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
    </article>
  )
}
