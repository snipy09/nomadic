import { CSSProperties, useState } from 'react';
import { JOBS, JOB_SOURCES } from '../content';
import CountUp from './CountUp';
import Reveal from './Reveal';

export default function JobFinder() {
  const [source, setSource] = useState('All');
  const [query, setQuery] = useState('');
  const needle = query.trim().toLowerCase();
  const shown = JOBS.filter((job) => {
    const inSource = source === 'All' || job.source === source;
    const haystack = `${job.company} ${job.role} ${job.where} ${job.source} ${job.skills}`.toLowerCase();
    return inSource && (!needle || haystack.includes(needle));
  });
  const countFor = (name: string) => (name === 'All' ? JOBS.length : JOBS.filter((job) => job.source === name).length);
  const clearFilters = () => {
    setQuery('');
    setSource('All');
  };

  return (
    <div className="border-2 border-ink bg-white">
      <div className="border-b border-rule bg-fog px-4 py-3.5 sm:px-5">
        <label htmlFor="job-search" className="text-xs font-bold uppercase tracking-[0.14em] text-ink-soft">
          Search openings
        </label>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
          <input
            id="job-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Role, skill, company or city"
            autoComplete="off"
            aria-controls="job-results"
            className="min-h-11 w-full min-w-0 flex-1 rounded-card border-2 border-ink bg-white px-3 text-[15px] text-ink placeholder:text-ink-soft"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="min-h-11 shrink-0 rounded-card border-2 border-ink px-4 text-sm font-bold transition-colors hover:bg-ink hover:text-white"
            >
              Clear search
            </button>
          )}
        </div>
      </div>

      <div
        role="group"
        aria-label="Filter by source"
        className="flex flex-wrap gap-x-6 border-b-2 border-ink bg-fog px-4 sm:px-5"
      >
        {JOB_SOURCES.map((name) => {
          const active = name === source;
          return (
            <button
              key={name}
              type="button"
              aria-pressed={active}
              onClick={() => setSource(name)}
              className={`min-w-11 shrink-0 border-b-4 py-3.5 text-[15px] font-semibold transition-colors ${
                active ? 'border-ultra text-ink' : 'border-transparent text-ink-soft hover:text-ink'
              }`}
            >
              {name}
              <span className="nums ml-1.5 text-ink-soft">{countFor(name)}</span>
            </button>
          );
        })}
      </div>

      <div id="job-results" aria-live="polite">
        {shown.length > 0 ? (
          <ul key={`${source}-${needle}`} className="divide-y divide-rule">
            {shown.map((job, i) => (
              <li
                key={job.id}
                className="anim-slide grid grid-cols-[4.25rem_1fr] items-center gap-x-4 px-4 py-4 sm:grid-cols-[4.75rem_1fr_auto] sm:px-5"
                style={{ '--d': `${i * 55}ms` } as CSSProperties}
              >
                <div>
                  <p className="nums wide text-2xl">
                    <CountUp to={job.match} />%
                  </p>
                  <div className="mt-1.5 h-1 bg-rule">
                    <Reveal
                      kind="bar"
                      delay={i * 55 + 200}
                      className="h-full bg-ultra"
                      style={{ '--to': job.match / 100 } as CSSProperties}
                    />
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="font-bold leading-tight">{job.role}</p>
                  <p className="mt-0.5 text-sm text-ink-soft">
                    {job.company}, {job.where}. Needs {job.skills}.
                  </p>
                </div>
                <p className="col-span-2 mt-2 text-sm text-ink-soft sm:col-span-1 sm:mt-0 sm:text-right">
                  <span className="block font-semibold text-ink">{job.source}</span>
                  {job.posted}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <div role="status" className="px-4 py-12 text-center sm:px-5">
            <p className="wide text-2xl">No openings match.</p>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-soft">
              Try a role, skill, company or city — or clear your filters to browse every source.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 min-h-11 rounded-card border-2 border-ink px-5 text-sm font-bold transition-colors hover:bg-ink hover:text-white"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      <p className="border-t-2 border-ink bg-fog px-4 py-3 text-sm text-ink-soft sm:px-5">
        Sample listings. Match shows how closely each role fits the skills on your profile.
      </p>
    </div>
  );
}
