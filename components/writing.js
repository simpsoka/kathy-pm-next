import publications from '../data/publications.json';
import talks from '../data/talks.json';

const SUBSTACK = 'https://kathykorevec.substack.com';

// "What I'm writing": the latest essays as title + opening lines.
export default function Writing({ posts, count = 3 }) {
  const essays = posts.filter((p) => p.type === 'essay').slice(0, count);
  return (
    <section id="writing" className="mt-20 scroll-mt-8">
      <h2 className="section-title">What I'm writing</h2>

      <div className="mt-6 space-y-8">
        {essays.map((p) => (
          <a key={p.url} href={p.url} target="_blank" rel="noopener" className="group block">
            <h3 className="text-2xl lg:text-3xl !font-bold tracking-tight leading-snug group-hover:text-brand transition-colors">
              {p.title}
              <span className="ml-2 inline-block text-sun opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition">→</span>
            </h3>
            <p className="mt-2 text-lg leading-relaxed text-muted">{p.excerpt}</p>
          </a>
        ))}
      </div>

      <a
        href={SUBSTACK}
        target="_blank"
        rel="noopener"
        className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-brand px-5 py-2 text-display text-sm font-bold uppercase tracking-wider text-brand hover-sun"
      >
        All writing on Substack →
      </a>

      <details className="mt-8 text-lg group">
        <summary className="cursor-pointer text-muted hover:text-brand list-none">
          <span className="group-open:hidden">+ </span>
          <span className="hidden group-open:inline">− </span>
          Talks &amp; earlier writing
        </summary>
        <div className="mt-4 grid gap-8 sm:grid-cols-2">
          {[
            ['Earlier writing', publications],
            ['Talks & podcasts', talks],
          ].map(([label, items]) => (
            <div key={label}>
              <h3 className="text-display text-sm uppercase tracking-wider text-muted">{label}</h3>
              <ul className="mt-2 space-y-2">
                {items.map((i) => (
                  <li key={i.url}>
                    <a href={i.url} target="_blank" rel="noopener" className="link text-base">
                      {i.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </details>
    </section>
  );
}
