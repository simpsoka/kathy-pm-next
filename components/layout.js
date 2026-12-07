import Head from 'next/head';
import Link from 'next/link';
import { useEffect } from 'react';
import Logo from './logo';

const SUBSTACK = 'https://kathykorevec.substack.com';
const DESCRIPTION = 'Kathy Korevec builds products for builders. Essays, side projects, and a few kind words.';

export default function Layout({ children }) {
  const setTheme = (dark) => {
    try {
      window.localStorage.theme = dark ? 'dark' : 'default';
    } catch (e) {}
    document.documentElement.classList.toggle('dark', dark);
  };

  useEffect(() => {
    let stored;
    try {
      stored = window.localStorage.theme;
    } catch (e) {}
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(stored === 'dark' || (!stored && prefersDark));
  }, []);

  const toggleTheme = () => setTheme(!document.documentElement.classList.contains('dark'));

  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <meta name="description" content={DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#0B5D41" />
        <meta property="og:title" content="Kathy Korevec" />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:image" content="https://kathy.pm/images/avatar-2026.jpg" />
        <script type="text/javascript" dangerouslySetInnerHTML={{ __html: process.env.noflash }} />
        <title>Kathy Korevec</title>
        <link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml" />
        <link rel="icon" href="/favicon.ico?v=2" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2" />
        <link rel="alternate" type="application/rss+xml" title="KathyPM" href={`${SUBSTACK}/feed`} />
        <link rel="preload" href="/fonts/FreightTextProBook-Regular.woff2" as="font" crossOrigin="" />
        <link rel="preload" href="/fonts/jaf-bernino-sans-400.woff2" as="font" crossOrigin="" />
        <link rel="preload" href="/fonts/jaf-bernino-sans-700.woff2" as="font" crossOrigin="" />
      </Head>
      <div className="relative min-h-screen bg-bg text-ink">
        <div className="header-bar" />
        <div className="antialiased flex flex-col items-center min-h-screen py-2 px-5 max-w-3xl pb-16 mx-auto">
          <header className="flex lg:mt-12 mt-6 lg:mb-16 mb-10 justify-between w-full items-center">
            <Link href="/" aria-label="Home">
              <Logo className="w-16 h-16" />
            </Link>
            <nav className="flex items-center gap-6 text-sm font-bold uppercase tracking-wider">
              <a href={SUBSTACK} target="_blank" rel="noopener" className="nav-link hidden sm:block text-brand">
                Writing
              </a>
              <Link href="/#projects" className="nav-link hidden sm:block text-brand">
                Projects
              </Link>
              <Link
                href="/contact"
                className="say-hi hover-sun rounded-full bg-brand text-bg px-4 py-2"
              >
                Say hi <span className="hand-wave inline-block">👋</span>
              </Link>
            </nav>
          </header>
          <main className="w-full">{children}</main>
          <button
            className="dark-toggle-button rounded-full border-2 p-3 mt-16"
            aria-label="Toggle dark mode"
            onClick={toggleTheme}
          >
            <svg viewBox="0 0 166 163" className="w-7 h-7 dark-toggle" aria-hidden="true">
              <circle cx="83.25" cy="81.75" r="29.75" />
              <line x1="83" y1="14" x2="83" y2="27" />
              <line x1="83" y1="137" x2="83" y2="150" />
              <line x1="131.08" y1="33.92" x2="121.89" y2="43.11" />
              <line x1="44.11" y1="120.89" x2="34.92" y2="130.08" />
              <line x1="30.54" y1="34" x2="39.73" y2="43.19" />
              <line x1="117.51" y1="120.97" x2="126.7" y2="130.16" />
              <line x1="11" y1="82" x2="24.76" y2="82" />
              <line x1="141.24" y1="82" x2="155" y2="82" />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}
