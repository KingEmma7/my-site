'use client';

import Link from 'next/link';
import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { cn } from '@/lib/utils/cn';

import { featuredProjects } from '@/lib/projects';

export function ProjectsPreview() {
  return (
    <section
      className="py-24 md:py-32 bg-surface-elevated"
      aria-labelledby="projects-heading"
    >
      <div className="section-container">
        <AnimatedSection className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2
              id="projects-heading"
              className={cn(
                'text-3xl md:text-4xl font-bold tracking-tight',
                'text-foreground'
              )}
            >
              Featured Projects
            </h2>
            <p className="mt-4 text-foreground-muted text-lg max-w-xl">
              Explore the code behind each change or try a sample statement in MoMo Lens.
            </p>
          </div>
          <Link
            href="/projects"
            className={cn(
              'mt-6 md:mt-0 inline-flex items-center gap-2',
              'text-accent font-medium hover:text-accent-hover',
              'transition-colors duration-200'
            )}
          >
            View all projects
            <svg
              className="w-4 h-4"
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
          </Link>
        </AnimatedSection>

        <div className="space-y-6">
          {featuredProjects.map((project, index) => (
            <AnimatedSection key={project.slug} delay={index * 100}>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'block group p-6 md:p-8 rounded-2xl',
                  'bg-surface border border-border',
                  'hover:border-accent/30 hover:shadow-lg',
                  'transition-all duration-300'
                )}
              >
                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                  {/* Project info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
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

                    <div className="mt-4 space-y-3 text-foreground-muted">
                      <p>
                        <span className="font-medium text-foreground">
                          Challenge ·
                        </span>{' '}
                        {project.problem}
                      </p>
                      <p>
                        <span className="font-medium text-foreground">
                          Approach ·
                        </span>{' '}
                        {project.summary}
                      </p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.technologies.map((tag) => (
                        <span
                          key={tag}
                          className={cn(
                            'px-3 py-1 text-xs font-medium rounded-full',
                            'bg-accent-muted text-accent'
                          )}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Impact metric */}
                  <div
                    className={cn(
                      'lg:w-64 flex-shrink-0',
                      'p-4 rounded-xl bg-accent-muted',
                      'border border-accent/20'
                    )}
                  >
                    <p className="text-xs font-medium uppercase tracking-wider text-accent mb-2">
                      Result
                    </p>
                    <p className="text-foreground font-medium">
                      {project.impact}
                    </p>
                  </div>
                </div>

                {/* Arrow indicator */}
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
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
