export default function CharacterCard({ character }) {
  return (
    <article className="overflow-hidden rounded-xl bg-slate-800 shadow-lg ring-1 ring-white/10 transition hover:-translate-y-1 hover:ring-lime-400/60">
      <img
        src={character.image}
        alt={character.name}
        loading="lazy"
        width="300"
        height="300"
        className="aspect-square w-full object-cover"
      />
      <h2 className="truncate px-4 py-3 text-lg font-semibold text-slate-100">
        {character.name}
      </h2>
    </article>
  )
}
