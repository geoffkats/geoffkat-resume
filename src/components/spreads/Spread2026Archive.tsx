import { useCallback, useEffect, useState } from 'react';
import { ExternalLink, RefreshCw } from 'lucide-react';
import { ARCHIVE_2026, PROFILE } from '../../data/cvData';
import { EdgePerforation, SpreadKicker } from '../PassportEmblems';
import { SpreadShell } from './SpreadShell';

interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
}

interface ArchiveState {
  status: 'loading' | 'live' | 'fallback';
  publicRepos: number;
  followers: number;
  totalStars: number;
  active2026Repos: number;
  languages: { name: string; count: number; pct: number }[];
  recentRepos: GitHubRepo[];
}

const FALLBACK_STATE: ArchiveState = {
  status: 'fallback',
  publicRepos: PROFILE.repoCount,
  followers: 0,
  totalStars: 0,
  active2026Repos: 0,
  languages: [
    { name: 'PHP / Laravel', count: 14, pct: 39 },
    { name: 'Python', count: 9, pct: 25 },
    { name: 'TypeScript', count: 7, pct: 19 },
    { name: 'JavaScript', count: 4, pct: 11 },
    { name: 'HTML / CSS', count: 2, pct: 6 },
  ],
  recentRepos: [],
};

const LANG_COLORS = ['#f2ce4e', '#71cfa8', '#ee6f6e', '#9fc4f5', '#f5f2ec'];

function formatShortDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

export function Spread2026Archive() {
  const [archive, setArchive] = useState<ArchiveState>({
    ...FALLBACK_STATE,
    status: 'loading',
  });

  const loadGitHub = useCallback(async () => {
    setArchive((prev) => ({ ...prev, status: 'loading' }));
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch('https://api.github.com/users/geoffkats'),
        fetch('https://api.github.com/users/geoffkats/repos?sort=pushed&per_page=100'),
      ]);
      if (!userRes.ok || !reposRes.ok) {
        throw new Error('GitHub API limit');
      }
      const user = (await userRes.json()) as { public_repos?: number; followers?: number };
      const repos = (await reposRes.json()) as GitHubRepo[];
      const ownRepos = repos.filter((r) => !r.fork);
      const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
      const active2026Repos = repos.filter((r) => r.pushed_at?.startsWith('2026')).length;

      const langMap = new Map<string, number>();
      ownRepos.forEach((r) => {
        if (r.language) {
          langMap.set(r.language, (langMap.get(r.language) || 0) + 1);
        }
      });
      const totalWithLang = Array.from(langMap.values()).reduce((a, b) => a + b, 0) || 1;
      const languages = Array.from(langMap.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([name, count]) => ({
          name,
          count,
          pct: Math.round((count / totalWithLang) * 100),
        }));

      setArchive({
        status: 'live',
        publicRepos: user.public_repos ?? repos.length,
        followers: user.followers ?? 0,
        totalStars,
        active2026Repos,
        languages: languages.length > 0 ? languages : FALLBACK_STATE.languages,
        recentRepos: ownRepos.slice(0, 4),
      });
    } catch {
      setArchive(FALLBACK_STATE);
    }
  }, []);

  useEffect(() => {
    void loadGitHub();
  }, [loadGitHub]);

  return (
    <SpreadShell
      leftBg="bg-[#f2eee5]"
      rightBg="bg-[#1e2d5c]"
      rightSpeckle="paper-speckle-dark"
      left={
        <div className="flex h-full flex-col justify-between">
          <div>
            <SpreadKicker num="10" label="2026 ARCHIVE" />
            <h2 className="mt-2 font-serif text-2xl sm:text-[27px] leading-tight text-[#1b1b19]">
              A year shipped in public.
            </h2>
            <p className="mt-1 font-mono text-[9px] text-[#1b1b19]/60 uppercase tracking-wider">
              Highlights from Jan – Dec 2026
            </p>
          </div>

          <div className="my-2.5 flex flex-1 flex-col justify-between gap-2 overflow-y-auto passport-scroll pr-1">
            {ARCHIVE_2026.map((item, idx) => (
              <div
                key={item.id}
                className={`${idx > 0 ? 'border-t border-[#1b1b19]/15 pt-2' : ''}`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-[17px] font-extrabold text-[#1b1b19] leading-none">
                    {item.title}
                  </span>
                  <span className="font-mono text-[8px] font-bold text-[#3d51ec] shrink-0">
                    {item.month}
                  </span>
                </div>
                <p className="mt-0.5 font-serif text-[11.5px] leading-snug text-[#1b1b19]/84">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-[#1b1b19]/15 pt-2 font-mono text-[8.5px] text-[#1b1b19]/60 uppercase tracking-wider">
            DEV New Year Challenge · Build Your 2026 Archive
          </div>
        </div>
      }
      right={
        <div className="relative flex h-full flex-col justify-between text-[#f2eee5]">
          <EdgePerforation text="ARCHIVE26" dark />

          <div className="flex items-start justify-between gap-2 md:pr-5">
            <div>
              <div className="font-mono text-[9px] font-bold tracking-[0.16em] text-[#f2ce4e] uppercase">
                {archive.status === 'live'
                  ? 'Live GitHub Feed'
                  : archive.status === 'loading'
                    ? 'Syncing GitHub...'
                    : 'Archive Snapshot'}
              </div>
              <h2 className="mt-0.5 font-display text-3xl sm:text-[34px] font-extrabold leading-none uppercase">
                @{PROFILE.handle.toLowerCase()}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => void loadGitHub()}
              aria-label="Refresh GitHub archive data"
              title="Refresh live GitHub stats"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-[#f2eee5] hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2ce4e]"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${archive.status === 'loading' ? 'animate-spin' : ''}`}
              />
            </button>
          </div>

          {/* Numeric stats row */}
          <div className="my-2 grid grid-cols-3 gap-2 border-y border-white/18 py-3 md:pr-5">
            <div>
              <div className="font-display text-3xl sm:text-4xl font-extrabold leading-none text-[#f2ce4e] tabular-nums">
                {archive.publicRepos}
              </div>
              <div className="mt-0.5 font-mono text-[7.5px] uppercase tracking-wider text-white/70">
                Public Repos
              </div>
            </div>
            <div>
              <div className="font-display text-3xl sm:text-4xl font-extrabold leading-none text-[#71cfa8] tabular-nums">
                {archive.status === 'live' ? archive.active2026Repos : '11'}
              </div>
              <div className="mt-0.5 font-mono text-[7.5px] uppercase tracking-wider text-white/70">
                {archive.status === 'live' ? 'Pushed in 2026' : 'Live Systems'}
              </div>
            </div>
            <div>
              <div className="font-display text-3xl sm:text-4xl font-extrabold leading-none text-white tabular-nums">
                {archive.status === 'live' ? archive.totalStars : '6+'}
              </div>
              <div className="mt-0.5 font-mono text-[7.5px] uppercase tracking-wider text-white/70">
                {archive.status === 'live' ? 'GitHub Stars' : 'Years Live'}
              </div>
            </div>
          </div>

          {/* Language distribution computed from live repos */}
          <div className="space-y-1.5 md:pr-5">
            <div className="font-mono text-[8.5px] font-bold uppercase tracking-[0.14em] text-white/65">
              Top Languages Across Public Code
            </div>
            {archive.languages.map((lang, i) => (
              <div key={lang.name} className="space-y-0.5">
                <div className="flex justify-between font-mono text-[9px] text-white/90">
                  <span>{lang.name}</span>
                  <span className="tabular-nums opacity-80">{lang.pct}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/12">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.max(lang.pct, 4)}%`,
                      backgroundColor: LANG_COLORS[i % LANG_COLORS.length],
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Recently pushed repos */}
          <div className="mt-3 flex-1 overflow-y-auto passport-scroll md:pr-5">
            <div className="mb-1.5 font-mono text-[8.5px] font-bold uppercase tracking-[0.14em] text-white/65">
              {archive.recentRepos.length > 0 ? 'Latest Public Pushes' : 'Featured Public Repos'}
            </div>
            {archive.recentRepos.length > 0 ? (
              <div className="space-y-1.5">
                {archive.recentRepos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-baseline justify-between gap-2 border-b border-white/12 pb-1 hover:text-[#f2ce4e]"
                  >
                    <span className="truncate font-display text-[15px] font-bold leading-tight">
                      {repo.name}
                    </span>
                    <span className="flex items-center gap-1 font-mono text-[8px] text-white/65 shrink-0">
                      {repo.language || 'Code'} · {formatShortDate(repo.pushed_at)}
                      <ExternalLink className="h-2.5 w-2.5" />
                    </span>
                  </a>
                ))}
              </div>
            ) : (
              <div className="font-serif text-[12px] leading-snug text-white/80">
                SignalForge, Clerk, Speed Detector, AgriAssist, and QueueFlow are publicly browsable at{' '}
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#f2ce4e] underline underline-offset-2"
                >
                  {PROFILE.githubDisplay}
                </a>
                .
              </div>
            )}
          </div>
        </div>
      }
    />
  );
}
