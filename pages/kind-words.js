import Head from 'next/head';
import Link from 'next/link';
import { RecommendationList } from '../components/recommendations';

export default function KindWordsPage() {
  return (
    <>
      <Head>
        <title>Kind words · Kathy Korevec</title>
      </Head>
      <Link href="/" className="text-display text-sm font-bold uppercase tracking-wider text-brand hover:text-brand-strong">
        ← Home
      </Link>
      <h1 className="mt-6 lg:text-5xl text-4xl font-extrabold tracking-tight">Kind words</h1>
      <p className="mt-4 text-xl text-muted">
        Notes from people I've had the luck to build with over the years.
      </p>
      <section className="mt-6">
        <RecommendationList />
      </section>
    </>
  );
}
