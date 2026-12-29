import { AnimatedEyes } from '@/components/ui/AnimatedEyes';

export const metadata = { title: 'Contact' };

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="section-container">
        <div className="max-w-xl mx-auto text-center">
          <div className="flex justify-center mb-6 text-accent">
            <AnimatedEyes isFocused />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Get in touch
          </h1>
          <p className="text-foreground-muted text-lg">
            For engineering roles or a conversation about my work, reach me on LinkedIn.
          </p>
          <a
            className="inline-flex mt-6 px-6 py-3 rounded-lg bg-accent text-white font-medium hover:bg-accent-hover"
            href="https://www.linkedin.com/in/emmanuel-tagbor-dev/"
          >
            Open LinkedIn profile
          </a>
          <div className="mt-12 pt-8 border-t border-border space-y-4 text-foreground-muted">
            <p>
              Have a project in mind?{' '}
              <a href="https://www.kemmatechnologies.com/contact" className="text-accent underline">
                Request a quote from Kemma
              </a>
            </p>
            <div className="flex justify-center gap-6">
              <a className="hover:text-accent" href="https://github.com/KingEmma7">GitHub</a>
              <a className="hover:text-accent" href="https://x.com/KingEmmaDev">X</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
