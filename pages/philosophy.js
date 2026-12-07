import Markdown from '../data/philosophy.mdx';

export default function Philosophy() {
  return (
    <article className="prose md:prose-xl prose-site max-w-none">
      <Markdown />
    </article>
  );
}
