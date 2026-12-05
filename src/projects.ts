import { getCollection } from 'astro:content';

export async function getProjects() {
  const projects = await getCollection('projects');
  return projects.sort((first, second) => first.data.order - second.data.order);
}

export function sitePath(path = '') {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
}

export function projectPath(id: string) {
  return sitePath(`${id}.html`);
}
