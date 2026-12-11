import { notFound } from 'next/navigation';
import { views } from '../../views';

// Keep every original .html URL and support extensionless aliases as well.
export function generateStaticParams() {
  return Object.keys(views).flatMap(slug => slug === "404"
    ? [{ page: "404.html" }]
    : [{ page: slug }, { page: `${slug}.html` }]);
}
export const dynamicParams = false;

export default async function TemplatePage({ params }) {
  const { page } = await params;
  const slug = page.replace(/\.html$/, '');
  if (!Object.hasOwn(views, slug)) notFound();
  const View = views[slug];
  return <View />;
}
