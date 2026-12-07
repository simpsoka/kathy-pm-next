import { useEffect, useRef, useState } from 'react';
import projects from '../data/projects.json';

function Chips({ items }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((s) => (
        <li key={s} className="rounded-full bg-mint text-brand px-2.5 py-0.5 text-display text-xs font-bold">
          {s}
        </li>
      ))}
    </ul>
  );
}

function Media({ media, name }) {
  if (!media) return null;
  if (media.type === 'youtube') {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-t-[1.25rem] bg-black">
        <iframe
          src={media.src}
          title={`${name} demo`}
          className="h-full w-full"
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }
  if (media.type === 'video') {
    return (
      <video
        className="aspect-video w-full object-cover rounded-t-[1.25rem] bg-black"
        src={media.src}
        poster={media.poster}
        autoPlay
        muted
        loop
        playsInline
        controls
      />
    );
  }
  return <img src={media.src} alt={`${name} illustration`} className="aspect-video w-full object-cover rounded-t-[1.25rem]" />;
}

function Lightbox({ project, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (project && d && !d.open) d.showModal();
    if (!project && d?.open) d.close();
  }, [project]);

  return (
    <dialog
      ref={ref}
      className="lightbox"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()} // click backdrop to close
    >
      {project && (
        <div className="relative">
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 z-10 h-9 w-9 rounded-full bg-bg/90 text-ink text-xl leading-none hover:bg-sun"
          >
            ×
          </button>
          <Media media={project.media} name={project.name} />
          <div className="p-6 lg:p-8">
            <p className="text-display text-xs font-bold uppercase tracking-widest text-muted">{project.status}</p>
            <h3 className="mt-1 text-3xl !font-bold tracking-tight">{project.name}</h3>
            <p className="mt-3 text-lg leading-relaxed">{project.summary}</p>

            {project.details.length > 0 && (
              <ul className="mt-5 space-y-1.5 text-base">
                {project.details.map((d) => (
                  <li key={d} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sun" />
                    {d}
                  </li>
                ))}
              </ul>
            )}

            {project.fullStack.length > 0 && (
              <div className="mt-6">
                <h4 className="text-display text-xs font-bold uppercase tracking-widest text-muted mb-2">Stack</h4>
                <Chips items={project.fullStack} />
              </div>
            )}

            {project.links.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.links.map((l) => (
                  <a
                    key={l.url}
                    href={l.url}
                    target="_blank"
                    rel="noopener"
                    className="rounded-full border-2 border-brand px-4 py-1.5 text-display text-sm font-bold text-brand hover-sun"
                  >
                    {l.label} ↗
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}

// "What I'm building": cards that open a lightbox. Each project also
// gets a shareable URL hash, e.g. kathy.pm/#zigzag.
export default function Projects() {
  const [active, setActive] = useState(null);

  const open = (p) => {
    setActive(p);
    history.replaceState(null, '', `#${p.slug}`);
  };
  const close = () => {
    setActive(null);
    history.replaceState(null, '', window.location.pathname);
  };

  useEffect(() => {
    const slug = window.location.hash.slice(1);
    const match = projects.building.find((p) => p.slug === slug);
    if (match) setActive(match);
  }, []);

  return (
    <section id="projects" className="mt-20 scroll-mt-8">
      <h2 className="section-title">What I'm building</h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {projects.building.map((p) => (
          <li key={p.slug}>
            <button
              onClick={() => open(p)}
              className="group flex h-full w-full flex-col rounded-2xl border border-line bg-card p-5 text-left transition hover:-translate-y-0.5 hover:border-sun hover:shadow-[0_12px_30px_-18px_rgba(6,61,43,0.6)]"
            >
              <div className="flex w-full items-baseline justify-between gap-2">
                <h3 className="text-xl !font-bold">{p.name}</h3>
                <span className="text-display text-xs text-muted whitespace-nowrap">{p.status}</span>
              </div>
              <p className="mt-1 mb-4 text-lg leading-snug text-muted">{p.tagline}</p>
              <div className="mt-auto flex w-full items-end justify-between gap-2">
                <Chips items={p.stack} />
                <span className="text-brand text-display text-sm font-bold whitespace-nowrap opacity-60 group-hover:opacity-100">
                  More →
                </span>
              </div>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox project={active} onClose={close} />
    </section>
  );
}
