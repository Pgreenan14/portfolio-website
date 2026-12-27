import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import {
  SITE,
  PROJECTS,
  EDUCATION,
  CERTIFICATIONS,
  EXPERIENCE,
  SKILL_GROUPS,
} from '../config/site';

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = site ? site.toString().replace(/\/$/, '') : 'https://patrickgreenan.com';
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const lines: string[] = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.headline} (${SITE.location})`,
    '',
    SITE.bio,
    '',
    '## Key Links',
    `- Portfolio Overview: ${baseUrl}/`,
    `- Resume (Web & PDF): ${baseUrl}/resume`,
    `- Resume PDF Direct: ${baseUrl}${SITE.resumePdfPath}`,
    `- Blog & Lab Notes: ${baseUrl}/blog`,
    `- Email: ${SITE.links.emailDisplay}`,
    ...(SITE.links.linkedin ? [`- LinkedIn: ${SITE.links.linkedin}`] : []),
    ...(SITE.links.github ? [`- GitHub: ${SITE.links.github}`] : []),
    '',
    '## Education & Certifications',
    ...EDUCATION.map(
      (e) => `- **${e.credential}: ${e.program}** — ${e.institution} (${e.date}). ${e.details.join('; ')}`
    ),
    `- **In-Progress Certifications:** ${CERTIFICATIONS.map((c) => `${c.name} (${c.status})`).join(', ')}`,
    '',
    '## Technical Skills',
    ...SKILL_GROUPS.map((g) => `- **${g.label}:** ${g.items.join(', ')}`),
    '',
    '## Technical Projects & IT Support Labs',
    ...PROJECTS.map((p) => `- **${p.title}** (${p.category}): ${p.summary}`),
    '',
    '## Prior Work Experience',
    ...EXPERIENCE.map(
      (exp) =>
        `### ${exp.role} — ${exp.organization} (${exp.location}, ${exp.period})\n` +
        exp.highlights.map((h) => `- ${h}`).join('\n')
    ),
    '',
    '## Blog Posts',
    ...posts.map(
      (post) =>
        `- [${post.data.title}](${baseUrl}/blog/${post.id}) (${post.data.pubDate.toISOString().slice(0, 10)}): ${post.data.description}`
    ),
  ];

  return new Response(lines.join('\n') + '\n', {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
