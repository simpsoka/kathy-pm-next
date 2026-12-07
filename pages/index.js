import Bio from '../components/bio';
import Writing from '../components/writing';
import Projects from '../components/projects';
import Recommendations from '../components/recommendations';
import { getPosts } from '../lib/substack';

export default function Home({ posts }) {
  return (
    <>
      <Bio />
      <Writing posts={posts} />
      <Projects />
      <Recommendations />
    </>
  );
}

// Re-fetch the Substack feed in the background every 6 hours.
export async function getStaticProps() {
  return { props: { posts: await getPosts() }, revalidate: 60 * 60 * 6 };
}
