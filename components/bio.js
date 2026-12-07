import Image from 'next/image';
import Link from 'next/link';
import avatar from '../public/images/avatar-2026.jpg';

// DRAFT intro: edit freely. Written to be short, current, and in first person.
export default function Bio() {
  return (
    <section>
      <div className="flex items-center gap-5">
        <div className="w-20 lg:w-24 shrink-0 rounded-full ring-4 ring-mint">
          <Image src={avatar} alt="Kathy Korevec" className="rounded-full" priority />
        </div>
        <div>
          <h1 className="lg:text-5xl text-4xl font-extrabold tracking-tight">Kathy Korevec</h1>
          <p className="mt-1 text-lg lg:text-xl text-muted text-display !font-normal">
            I build tools for builders.
          </p>
        </div>
      </div>

      <div className="mt-10 space-y-5 text-xl leading-relaxed">
        <p>
          Hi, I'm Kathy. I grew up in Alaska and live in San Francisco, where I've spent the last
          15+ years building products for people who make things. I've worked on developer tools at{' '}
          Heroku, GitHub, and Vercel. At Google Labs I worked on Jules, an asynchronous coding agent, and
          most recently I worked on Codex at OpenAI.
        </p>
        <p>
          I care about craft, about staying close to the real work, and about tools that make people
          feel more capable. I write about that on{' '}
          <a href="#writing" className="link">my Substack</a>, and I build things on the side, from{' '}
          <a href="#projects" className="link">embroidery software to a flip-disc wall</a>. Some of my
          thinking on how products get made is in my{' '}
          <Link href="/philosophy" className="link">product philosophy</Link>, and the long version of
          my career is in my <Link href="/cv" className="link">CV</Link>.
        </p>
      </div>
    </section>
  );
}
