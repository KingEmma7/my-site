import { cn } from '@/lib/utils/cn';
export const metadata = { title: 'Today I Learned' };

const entries = [
  {
    slug: 'search-scope',
    title: 'Inspect the input to the calculation',
    content: 'The final SQL filter can hide extra work. Check which rows reach the calculation as well as which rows come back.',
    publishedAt: '2026-12-29',
    category: 'SQL',
    url: 'https://github.com/pyrite-wiki/pyrite/pull/3020',
  },
  {
    slug: 'nested-binaries',
    title: 'A package name can hide a second executable',
    content: 'A nested copy of a Yarn package can provide a command that the top-level copy lacks. A plan that only checks the top-level copy can skip a failing test.',
    publishedAt: '2026-12-26',
    category: 'CI',
    url: 'https://github.com/DiffCI/core/pull/562#issuecomment-8095551626',
  },
  {
    slug: 'popover-measurement',
    title: 'Wait for the layout box',
    content: 'When an offscreen trigger comes into view, a dropdown can still be hidden during the first measurement. Measure again once it has a layout box.',
    publishedAt: '2026-12-24',
    category: 'React',
    url: 'https://github.com/mantinedev/mantine/pull/9617',
  },
];

export default function TILPage() {
  // Group by year-month
  const groupedEntries = entries.reduce(
    (acc, entry) => {
      const date = new Date(entry.publishedAt);
      const key = `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}`;
      const monthLabel = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long', timeZone: 'UTC',
      });

      const existing = acc.find((group) => group.key === key);
      if (existing) {
        existing.entries.push(entry);
      } else {
        acc.push({ key, label: monthLabel, entries: [entry] });
      }
      return acc;
    },
    [] as Array<{ key: string; label: string; entries: typeof entries }>
  );

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="section-container">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Today I Learned
          </h1>
          <p className="text-lg text-foreground-muted">
            Notes from the code and reviews behind my contributions.
          </p>
        </div>

        {/* Entries grouped by month */}
        <div className="space-y-12">
          {groupedEntries.map((group) => (
            <section key={group.key}>
              <h2 className="text-sm font-medium uppercase tracking-wider text-foreground-subtle mb-6">
                {group.label}
              </h2>
              <div className="space-y-4">
                {group.entries.map((entry) => (
                  <article
                    key={entry.slug}
                    className={cn(
                      'p-5 rounded-xl',
                      'bg-surface-elevated border border-border',
                      'hover:border-accent/20',
                      'transition-colors duration-200'
                    )}
                  >
                    <div className="flex items-start gap-4">
                      {/* Category badge */}
                      <span
                        className={cn(
                          'flex-shrink-0 px-2.5 py-1 text-xs font-medium rounded-md',
                          'bg-accent-muted text-accent'
                        )}
                      >
                        {entry.category}
                      </span>

                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-foreground mb-1">
                          <a className="underline underline-offset-4" href={entry.url}>{entry.title}</a>
                        </h3>
                        <p className="text-sm text-foreground-muted">
                          {entry.content}
                        </p>
                        <time
                          dateTime={entry.publishedAt}
                          className="block mt-2 text-xs text-foreground-subtle"
                        >
                          {new Date(entry.publishedAt).toLocaleDateString('en-US', {
                            month: 'short', timeZone: 'UTC',
                            day: 'numeric',
                          })}
                        </time>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
