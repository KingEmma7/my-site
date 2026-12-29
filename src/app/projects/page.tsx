import { cn } from '@/lib/utils/cn';
import { featuredProjects, projects } from '@/lib/projects';

export const metadata = { title: 'Projects' };

export default function ProjectsPage() {
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="section-container">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Projects
          </h1>
          <p className="text-lg text-foreground-muted">
            Open-source contributions, tools for people in Ghana and client work.
          </p>
        </div>

        {/* Featured Projects */}
        <section className="mb-16">
          <h2 className="text-sm font-medium uppercase tracking-wider text-foreground-subtle mb-8">
            Featured Projects
          </h2>
          <div className="space-y-6">
            {featuredProjects.map((project) => (
              <a
                key={project.slug}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'block p-6 md:p-8 rounded-2xl',
                  'bg-surface-elevated border border-border',
                  'hover:border-accent/30 hover:shadow-lg',
                  'transition-all duration-300',
                  'group'
                )}
              >
                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3
                        className={cn(
                          'text-xl md:text-2xl font-semibold',
                          'text-foreground group-hover:text-accent',
                          'transition-colors duration-200'
                        )}
                      >
                        {project.title}
                      </h3>
                      <svg
                        className="w-4 h-4 text-foreground-subtle group-hover:text-accent transition-colors"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                    </div>
                    <p className="mt-2 text-foreground-muted">
                      {project.summary}
                    </p>

                    <div className="mt-4 space-y-2 text-sm text-foreground-muted">
                      <p>
                        <span className="font-medium text-foreground">Challenge ·</span>{' '}
                        {project.problem}
                      </p>
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.technologies.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className={cn(
                            'px-2.5 py-0.5 text-xs font-medium rounded-full',
                            'bg-accent-muted text-accent'
                          )}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Impact */}
                  <div
                    className={cn(
                      'lg:w-56 flex-shrink-0',
                      'p-4 rounded-xl bg-accent-muted',
                      'border border-accent/20'
                    )}
                  >
                    <p className="text-xs font-medium uppercase tracking-wider text-accent mb-2">
                      Result
                    </p>
                    <p className="text-sm font-medium text-foreground">
                      {project.impact}
                    </p>
                  </div>
                </div>

                {/* Arrow */}
                <div
                  className={cn(
                    'mt-6 flex items-center gap-2 text-sm',
                    'text-foreground-subtle group-hover:text-accent',
                    'transition-colors duration-200'
                  )}
                >
                  <span>{project.action}</span>
                  <svg
                    className={cn(
                      'w-4 h-4 transform transition-transform duration-200',
                      'group-hover:translate-x-1'
                    )}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Other Projects */}
        {otherProjects.length > 0 && (
          <section>
            <h2 className="text-sm font-medium uppercase tracking-wider text-foreground-subtle mb-8">
              Other Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {otherProjects.map((project) => (
                <a
                  key={project.slug}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'block p-6 rounded-xl',
                    'bg-surface-elevated border border-border',
                    'hover:border-accent/30 hover:shadow-md',
                    'transition-all duration-300',
                    'group'
                  )}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <h3
                      className={cn(
                        'text-lg font-semibold',
                        'text-foreground group-hover:text-accent',
                        'transition-colors duration-200'
                      )}
                    >
                      {project.title}
                    </h3>
                    <svg
                      className="w-3.5 h-3.5 text-foreground-subtle group-hover:text-accent transition-colors"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </div>
                  <p className="mt-2 text-sm text-foreground-muted line-clamp-2">
                    {project.summary}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="text-xs text-foreground-subtle"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
