export const metadata = { title: 'Writing' };

const posts = [
  {
    slug: 'six-weeks-of-open-source-contribution',
    title: 'Six weeks of open-source contribution',
    summary: 'What happened after submitting 38 pull requests, including the ones that stayed open.',
    period: 'October 2026',
  },
  {
    slug: 'what-maintainers-noticed-that-i-missed',
    title: 'What maintainers noticed that I missed',
    summary: 'How review comments changed the way I decide what a test needs to prove.',
    period: 'October 2026',
  },
  {
    slug: 'testing-the-behaviour-behind-the-fix',
    title: 'Testing the behaviour behind the fix',
    summary: 'Following a regression into the browser and checking what the person using the product actually sees.',
    period: 'September 2026',
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="section-container">
        <header className="max-w-2xl mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Writing</h1>
          <p className="text-lg text-foreground-muted">
            Selected articles from my Open Source Everyday series at Kemma Technologies.
          </p>
        </header>
        <div className="space-y-8">
          {posts.map((post) => (
            <article key={post.slug}>
              <a
                href={`https://www.kemmatechnologies.com/blog/${post.slug}`}
                className="block p-6 md:p-8 rounded-2xl bg-surface-elevated border border-border hover:border-accent transition-colors group"
              >
                <p className="text-sm text-foreground-muted mb-3">{post.period}</p>
                <h2 className="text-xl md:text-2xl font-semibold text-foreground group-hover:text-accent">
                  {post.title} <span aria-hidden="true">↗</span>
                </h2>
                <p className="mt-3 text-foreground-muted">{post.summary}</p>
              </a>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
