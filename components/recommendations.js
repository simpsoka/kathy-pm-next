import Image from 'next/image';
import Link from 'next/link';
import recommendations from '../data/recommendations';

function Avatar({ rec, size = 48 }) {
  return (
    <Image
      src={rec.avatar_url}
      alt={rec.full_name}
      height={size}
      width={size}
      className="rounded-full ring-2 ring-mint shrink-0"
      style={{ width: size, height: size }}
    />
  );
}

// Homepage: three short pull quotes and a link to the full page.
export default function KindWords() {
  const featured = recommendations.filter((r) => r.pull_quote);
  return (
    <section id="recs" className="mt-20 scroll-mt-8">
      <h2 className="section-title">Kind words</h2>
      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        {featured.map((rec) => (
          <li key={rec.full_name} className="flex flex-col rounded-2xl bg-mint p-5">
            <span className="text-display text-4xl leading-none text-sun" aria-hidden="true">“</span>
            <blockquote className="mt-1 text-lg leading-snug">{rec.pull_quote}</blockquote>
            <div className="mt-auto pt-5 flex items-center gap-3">
              <Avatar rec={rec} size={36} />
              <div className="leading-tight">
                <strong className="block text-display text-sm">{rec.full_name}</strong>
                <span className="block text-sm text-muted">{rec.role}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <Link href="/kind-words" className="link mt-5 inline-block text-lg">
        Read all {recommendations.length} recommendations →
      </Link>
    </section>
  );
}

// Full list, used on /kind-words.
export function RecommendationList() {
  return (
    <ul>
      {recommendations.map((rec) => (
        <li key={rec.full_name} className="flex gap-5 py-8 border-b border-line last:border-0">
          <Avatar rec={rec} size={56} />
          <div>
            <strong className="block text-xl text-display">{rec.full_name}</strong>
            <span className="block text-muted">{rec.role}</span>
            <p className="mt-3 text-lg leading-relaxed">{rec.body}</p>
            <span className="mt-2 block text-sm text-muted">{rec.published_date_text}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
