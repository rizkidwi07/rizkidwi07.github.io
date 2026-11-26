import { getCollection } from 'astro:content';
import type { Lang } from './ui';

export async function loadProjects(lang: Lang) {
  const en = await getCollection('projects');
  const idEntries = await getCollection('projectsId');
  const idMap = new Map(idEntries.map((e) => [e.id, e]));
  return en
    .map((e) => {
      const tr = lang === 'id' ? idMap.get(e.id) : undefined;
      return {
        id: e.id,
        order: e.data.order,
        featured: e.data.featured,
        category: e.data.category,
        kind: e.data.kind,
        stack: e.data.stack,
        links: e.data.links,
        metricValue: tr?.data.metricValue ?? e.data.metric.value,
        metricLabel: tr?.data.metricLabel ?? e.data.metric.label,
        title: tr?.data.title ?? e.data.title,
        summary: tr?.data.summary ?? e.data.summary,
        period: tr?.data.period ?? e.data.period,
        role: tr?.data.role ?? e.data.role,
        year: (e.data.period.match(/20\d\d/g) ?? []).pop() ?? '',
        entry: tr ?? e,
      };
    })
    .sort((a, b) => a.order - b.order);
}
export type ProjectView = Awaited<ReturnType<typeof loadProjects>>[number];
