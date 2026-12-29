import { notFound, redirect } from 'next/navigation';

// Keep previously shared example URLs useful without publishing sample stories.
const legacySlugs = new Set([
  'building-performant-react-apps',
  'typescript-patterns',
  'design-system-journey',
]);

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (legacySlugs.has(slug)) redirect('/blog');
  notFound();
}
