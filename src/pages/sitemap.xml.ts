import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = site ? site.toString().replace(/\/$/, '') : 'https://patrickgreenan.com';
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const buildDate = new Date().toISOString().slice(0, 10);

  const staticPages = [
    { path: '/', lastmod: buildDate, priority: '1.0' },
    { path: '/resume', lastmod: buildDate, priority: '0.9' },
    { path: '/blog', lastmod: buildDate, priority: '0.8' },
  ];

  const postPages = posts.map((post) => ({
    path: `/blog/${post.id}`,
    lastmod: post.data.pubDate.toISOString().slice(0, 10),
    priority: '0.7',
  }));

  const urls = [...staticPages, ...postPages]
    .map(
      (page) => `  <url>
    <loc>${baseUrl}${page.path}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <priority>${page.priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
