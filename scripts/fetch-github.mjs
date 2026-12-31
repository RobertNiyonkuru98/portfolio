// Refresh the committed snapshot: npm run github
// Uses GITHUB_TOKEN from the local environment if set; it is never written out.
// Pinned repositories need a token. Without one, the previous pins are kept.
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const user = 'RobertNiyonkuru98';
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-build' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const all = [];
for (let page = 1; ; page++) {
  const res = await fetch(`https://api.github.com/users/${user}/repos?type=owner&per_page=100&page=${page}`, { headers });
  if (!res.ok) throw new Error(`GitHub API ${res.status}; snapshot left unchanged`);
  const batch = await res.json();
  all.push(...batch);
  if (batch.length < 100) break;
}

const repos = all
  .filter((r) => !r.private && !r.fork)
  .filter((r) => !/verlet/i.test(`${r.name} ${r.description ?? ''} ${(r.topics ?? []).join(' ')}`))
  .map((r) => ({
    name: r.name,
    url: r.html_url,
    description: r.description ?? '',
    language: r.language ?? '',
    stars: r.stargazers_count,
    pushed: r.pushed_at,
  }))
  .sort((a, b) => b.pushed.localeCompare(a.pushed));

let pinned = JSON.parse(await readFile('src/data/github.json', 'utf8').catch(() => '{}')).pinned ?? [];
if (process.env.GITHUB_TOKEN) {
  const query = `{ user(login: "${user}") { pinnedItems(first: 6, types: REPOSITORY) { nodes { ... on Repository { name } } } } }`;
  const res = await fetch('https://api.github.com/graphql', { method: 'POST', headers, body: JSON.stringify({ query }) });
  const nodes = (await res.json()).data?.user?.pinnedItems.nodes;
  if (nodes) pinned = nodes.map((n) => n.name);
}
pinned = pinned.filter((name) => repos.some((r) => r.name === name));

await mkdir('src/data', { recursive: true });
await writeFile('src/data/github.json', JSON.stringify({ fetched: new Date().toISOString().slice(0, 10), pinned, repos }, null, 2) + '\n');
console.log(`${repos.length} repositories saved`);
