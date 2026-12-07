import Markdown from '../data/cv.mdx';

export default function Resume() {
  return (
    <article className="prose md:prose-xl prose-site max-w-none">
      <Markdown />
    </article>
  );
}
