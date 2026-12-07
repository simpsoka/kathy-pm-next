// Pulls posts from Kathy's Substack RSS feed at build time.
// Pages that use this re-generate in the background (ISR), so new posts
// show up on the site without a redeploy. If the feed can't be reached,
// we fall back to the snapshot in data/substack.json.
import fallback from '../data/substack.json';

const FEED_URL = 'https://kathykorevec.substack.com/feed';

const decode = (s = '') =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .trim();

const tag = (xml, name) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1]) : '';
};

// Build a short preview from the post body: the opening paragraph(s),
// up to ~260 characters, cut at a word boundary.
const MAX_PREVIEW = 260;
export function excerpt(html = '') {
  const paras = (html.match(/<p[^>]*>([\s\S]*?)<\/p>/g) || [])
    .map((p) => decode(p.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim())
    .filter((p) => p && !/^(dear |hi |hello )?[\w ]{0,20},$/i.test(p)); // skip "Dear Kath," style openers
  let out = '';
  for (const p of paras) {
    out = out ? `${out} ${p}` : p;
    if (out.length >= 140) break;
  }
  if (out.length <= MAX_PREVIEW) return out;
  return out.slice(0, out.lastIndexOf(' ', MAX_PREVIEW)).replace(/[,;:.\s]+$/, '') + '…';
}

// Podcast episodes ("KathyPM Out Loud") get tagged so the UI can label them.
const isAudio = (item) => /out loud/i.test(item.title) || item.hasAudio;

export function parseFeed(xml) {
  const items = xml.match(/<item>[\s\S]*?<\/item>/g) || [];
  return items.map((raw) => {
    const item = {
      title: tag(raw, 'title'),
      url: tag(raw, 'link'),
      date: new Date(tag(raw, 'pubDate')).toISOString(),
      subtitle: tag(raw, 'description'),
      hasAudio: /<enclosure[^>]+audio/.test(raw),
      body: tag(raw, 'content:encoded'),
    };
    return {
      title: item.title,
      url: item.url,
      date: item.date,
      subtitle: item.subtitle,
      excerpt: excerpt(item.body) || item.subtitle,
      type: isAudio(item) ? 'audio' : 'essay',
    };
  });
}

export async function getPosts() {
  try {
    const res = await fetch(FEED_URL, { headers: { 'User-Agent': 'kathy.pm' } });
    if (!res.ok) throw new Error(`Feed returned ${res.status}`);
    const posts = parseFeed(await res.text());
    if (!posts.length) throw new Error('Feed had no posts');
    return posts;
  } catch (err) {
    console.warn(`[substack] using fallback posts: ${err.message}`);
    return fallback;
  }
}

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
