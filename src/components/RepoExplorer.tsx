import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export interface Repo {
  name: string;
  url: string;
  description: string;
  language: string;
  stars: number;
  updated: string;
}

interface Props {
  groups: { title: string; repos: Repo[] }[];
}

/** Repository list with search and a language filter. Renders in full without JavaScript. */
export default function RepoExplorer({ groups }: Props) {
  const [ready, setReady] = useState(false);
  const [query, setQuery] = useState('');
  const [language, setLanguage] = useState('');
  useEffect(() => setReady(true), []);

  const all = groups.flatMap((g) => g.repos);
  const counts = new Map<string, number>();
  for (const r of all) if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
  const languages = [...counts].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([name]) => name);

  const needle = query.trim().toLowerCase();
  const matches = (r: Repo) =>
    (!language || r.language === language) &&
    (!needle || `${r.name} ${r.description}`.toLowerCase().includes(needle));
  const shown = groups.map((g) => ({ ...g, repos: g.repos.filter(matches) })).filter((g) => g.repos.length);
  const total = shown.reduce((n, g) => n + g.repos.length, 0);

  return (
    <>
      {ready && (
        <div className="repo-tools">
          <Input
            type="search"
            className="min-h-11 max-w-sm border-[#8A857A] bg-white"
            aria-label="Search repositories"
            placeholder="Search by name or description"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="repo-tools__langs" role="group" aria-label="Filter by language">
            {['', ...languages].map((name) => (
              <Button
                key={name || 'all'}
                type="button"
                variant={language === name ? 'default' : 'outline'}
                className="min-h-11 border"
                aria-pressed={language === name}
                onClick={() => setLanguage(name)}
              >
                {name || 'All languages'}
              </Button>
            ))}
          </div>
          <p className="mono" role="status">{total} of {all.length} shown</p>
        </div>
      )}
      {shown.map((group) => (
        <section key={group.title}>
          <h2 className="eyebrow repos__title">{group.title}</h2>
          <ul className="repos">
            {group.repos.map((repo) => (
              <li key={repo.name}>
                <a className="repo" href={repo.url} target="_blank" rel="noopener noreferrer">
                  <strong>{repo.name}</strong>
                  {repo.description && <p>{repo.description}</p>}
                  <span className="mono">
                    {[repo.language, repo.stars > 0 && `${repo.stars} ★`, repo.updated].filter(Boolean).join(' · ')}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {!total && <p className="body">No repository matches that search.</p>}
    </>
  );
}
