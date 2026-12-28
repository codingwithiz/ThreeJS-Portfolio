import { Link } from 'react-router-dom';

import ShopHead from '../scenes/ShopHead.jsx';
import { readingTime } from '../content/posts.js';
import { usePosts } from '../lib/useContent.js';

const fmtDate = (d) => new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

const BlogIndex = () => {
  const posts = usePosts();

  return (
    <div className="home">
      <ShopHead shop="blog" title="Writing">
        Occasional notes on AI, automation, competitions and building things that ship.
      </ShopHead>
      <section className="sec" aria-label="Posts">
      <ul className="border-t border-edge">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link
              to={`/blog/${p.slug}`}
              className="group grid no-underline gap-x-8 gap-y-2 border-b border-edge py-6 md:grid-cols-[150px_minmax(0,1fr)]">
              <span className="label pt-1.5">
                {fmtDate(p.date)}
                <span className="md:block"> · {readingTime(p.content)} min</span>
              </span>
              <span>
                <span className="block font-display text-xl font-bold text-ink group-hover:text-accent">{p.title}</span>
                <span className="mt-2 block max-w-2xl text-ink-muted">{p.excerpt}</span>
                <span className="label mt-3 block">{p.tags.join(' · ')}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      </section>
    </div>
  );
};

export default BlogIndex;
