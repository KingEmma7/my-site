import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { ProjectsPreview } from '@/components/sections/ProjectsPreview';

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProjectsPreview />
      <About />
    </>
  );
}
