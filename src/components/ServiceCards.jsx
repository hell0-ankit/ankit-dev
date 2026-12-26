import { Link } from "react-router-dom";

export default function ServiceCards({ items }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((s) => (
        <Link key={s.slug} to={`/services/${s.slug}`} className="card flex h-full flex-col">
          <img src={s.image} alt="" loading="lazy" className="mb-4 aspect-video w-full rounded-xl" />
          <h3 className="mb-2 text-xl">{s.title}</h3>
          <p className="description mb-4 text-slate-400">{s.summary}</p>
          <div className="mt-auto flex flex-wrap gap-2">{s.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
        </Link>
      ))}
    </div>
  );
}
