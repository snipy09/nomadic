import { CSSProperties } from 'react';
import { Check, Laptop, Monitor, Smartphone, Terminal } from 'lucide-react';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import DownloadCta from '../components/DownloadCta';
import EmailSignup from '../components/EmailSignup';
import HeroDemo from '../components/HeroDemo';
import RouteSection from '../components/RouteSection';
import Roadmap from '../components/Roadmap';
import JobFinder from '../components/JobFinder';
import ApplyDemo from '../components/ApplyDemo';
import Board from '../components/Board';
import Faq from '../components/Faq';
import Reveal from '../components/Reveal';
import { APPLY_FIELDS, APPLY_FORM_TITLE, DATA_HANDLING, JOBS, platformLine, releasedPlatforms } from '../content';

const HERO_LINES = ['Fast lane to', 'your first tech job.'];

const PLATFORM_ICONS: Record<string, typeof Monitor> = {
  Windows: Monitor,
  macOS: Laptop,
  Android: Smartphone,
  Linux: Terminal,
};

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

function Hero() {
  const platforms = releasedPlatforms();
  const matches = [...JOBS].sort((a, b) => b.match - a.match).slice(0, 3);

  return (
    <section className="on-dark relative overflow-hidden bg-night text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-20rem] h-[40rem] w-[72rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(35,56,224,0.34),transparent)] blur-2xl" />
        <div className="absolute inset-x-0 bottom-[-14rem] h-[38rem] bg-[radial-gradient(55%_60%_at_50%_100%,rgba(35,56,224,0.3),transparent_72%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(65%_55%_at_50%_12%,black,transparent)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-12 sm:px-6 sm:pt-16 md:pb-32 md:pt-20">
        <div className="min-w-0">
          <div className="max-w-3xl">
            <h1 className="font-display text-[clamp(2.75rem,7vw,5.25rem)] leading-[0.95] tracking-[-0.015em]">
              <span className="line-mask block">
                <span className="anim-rise block" style={delay(120)}>
                  {HERO_LINES[0]}
                </span>
              </span>
              <span className="line-mask block">
                <span className="anim-rise block text-white/50" style={delay(250)}>
                  {HERO_LINES[1]}
                </span>
              </span>
            </h1>

            <p
              className="anim-fade mt-6 max-w-lg text-base leading-relaxed text-white/65 sm:text-lg"
              style={delay(360)}
            >
              Learn, practise and track every application, then reach out to real teams. One app for Windows, Mac, Linux
              and Android.
            </p>

            <div className="anim-fade mt-8 flex flex-wrap items-center gap-x-6 gap-y-4" style={delay(440)}>
              <DownloadCta tone="dark" pill size="lg" label="Download (Beta)" />
              {platforms.length > 0 && (
                <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="text-sm font-medium text-white/45">Runs on</span>
                  <ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm font-semibold text-white/85">
                    {platforms.map((name) => {
                      const Icon = PLATFORM_ICONS[name];
                      return (
                        <li key={name} className="flex items-center gap-1.5">
                          {Icon && <Icon aria-hidden="true" strokeWidth={2.25} className="h-4 w-4 text-ultra-light" />}
                          {name}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div className="relative mx-auto mt-16 w-full min-w-0 md:mt-24">
            <aside
              aria-hidden="true"
              className="anim-fade pointer-events-none absolute left-0 top-20 z-0 hidden w-[15.5rem] select-none lg:block"
              style={delay(900)}
            >
              <div className="float-bob rounded-card border border-white/10 bg-night-panel/90 p-4 opacity-80 shadow-panel backdrop-blur">
                <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ultra-light" />
                  Matched openings
                </p>
                <ul className="mt-3.5 space-y-3.5">
                  {matches.map((job) => (
                    <li key={job.id}>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="truncate text-xs font-bold leading-4 text-white">{job.company}</span>
                        <span className="nums shrink-0 text-xs font-bold leading-4 text-ultra-light">{job.match}%</span>
                      </div>
                      <p className="mt-0.5 truncate text-[11px] leading-4 text-white/45">{job.role}</p>
                      <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full rounded-full bg-ultra-light" style={{ width: `${job.match}%` }} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            <div className="relative z-10 mx-auto w-full min-w-0 lg:w-[78%] xl:w-[76%]">
              <div className="rounded-card shadow-panel ring-1 ring-white/10">
                <HeroDemo />
              </div>
            </div>

            <aside
              aria-hidden="true"
              className="anim-fade pointer-events-none absolute right-0 top-10 z-20 hidden w-[16.5rem] rotate-[1.5deg] select-none lg:block"
              style={delay(1000)}
            >
              <div className="float-bob float-bob-late rounded-card border border-white/10 bg-night-panel/95 p-4 shadow-panel backdrop-blur">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">Ready for your review</p>
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ultra/40 text-ultra-light">
                    <Check aria-hidden="true" strokeWidth={3} className="h-3.5 w-3.5" />
                  </span>
                </div>
                <p className="mt-2 text-sm font-bold leading-snug text-white">{APPLY_FORM_TITLE}</p>
                <ul className="mt-3 divide-y divide-white/10 border-y border-white/10">
                  {APPLY_FIELDS.slice(0, 4).map((field) => (
                    <li key={field.label} className="flex items-center justify-between gap-3 py-2 text-xs">
                      <span className="shrink-0 text-white/45">{field.label}</span>
                      <span className="flex min-w-0 items-center gap-1.5 font-semibold text-white/90">
                        <Check aria-hidden="true" strokeWidth={3} className="h-3 w-3 shrink-0 text-ultra-light" />
                        <span className="truncate">{field.value}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[11px] leading-snug text-white/50">
                  <span className="nums font-bold text-white">
                    {APPLY_FIELDS.length} of {APPLY_FIELDS.length}
                  </span>{' '}
                  fields filled from your profile. You check every field before it goes out.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

function DataBand() {
  return (
    <section id="privacy" aria-labelledby="data-title" className="on-dark bg-ink text-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <Reveal kind="line" as="h2" id="data-title" className="wide max-w-3xl text-[clamp(1.75rem,4.6vw,3.5rem)]">
          Privacy and data handling
        </Reveal>
        <Reveal kind="up" delay={120}>
          <p className="mt-5 max-w-2xl text-lg text-ink-pale">
            A career copilot needs your details. Here is exactly where each piece goes.
          </p>
        </Reveal>

        <Reveal
          kind="rule"
          className="mt-12 grid grid-cols-[minmax(0,1fr)] border-t-2 border-white/40 md:grid-cols-2 lg:grid-cols-4"
        >
          {DATA_HANDLING.map((row, i) => (
            <Reveal
              key={row.title}
              kind="up"
              delay={200 + i * 120}
              className={`py-8 md:pr-8 ${i > 0 ? 'border-t border-white/25 lg:border-l lg:border-t-0 lg:pl-8' : ''}`}
            >
              <h3 className="text-xl font-bold">{row.title}</h3>
              <ul className="mt-3 space-y-2 text-ink-pale">
                {row.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </Reveal>

        <a
          href="/privacy"
          className="mt-2 inline-flex min-h-11 items-center font-bold underline decoration-2 underline-offset-4 hover:text-marigold"
        >
          Read the privacy policy
        </a>
      </div>
    </section>
  );
}

function FinalCall() {
  return (
    <section aria-labelledby="soon-title" className="on-dark bg-ultra text-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <Reveal kind="line" as="h2" id="soon-title" className="wide max-w-4xl text-[clamp(2rem,6vw,4.75rem)]">
          Download Nomadic (Beta). It is free.
        </Reveal>
        <Reveal kind="up" delay={160}>
          <p className="mt-6 max-w-xl text-lg text-white/90 sm:text-xl">
            {platformLine()} Leave your email too, and we will write when something big ships.
          </p>
        </Reveal>
        <Reveal kind="up" delay={220}>
          <EmailSignup source="final" className="mt-10" />
        </Reveal>
        <Reveal kind="up" delay={280} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
          <DownloadCta tone="dark" size="lg" />
          <a
            href="/download"
            className="inline-flex min-h-11 items-center font-bold underline decoration-2 underline-offset-4 hover:text-marigold"
          >
            Install guides
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />

        <RouteSection
          id="learn"
          step={1}
          first
          title="Direction: know what to learn for your first tech role."
          intro="Tell Nomadic the software role you are aiming for and it splits it into subjects, modules and topics, each topic with its own YouTube search and ChatGPT prompt, then five projects for the role with one guided capstone. Select a subject to see its topics."
        >
          <Roadmap />
        </RouteSection>

        <RouteSection
          id="find"
          step={2}
          title="Access: see openings from the source."
          intro="Nomadic reads Greenhouse, Lever, Ashby, Internshala and company career pages directly and keeps the roles open to candidates in India. Each one is scored against your skills, including what you finished in Direction, with the skills you are missing listed."
        >
          <JobFinder />
        </RouteSection>

        <RouteSection
          id="apply"
          step={3}
          title="It fills the forms. You press submit."
          intro="Nomadic opens the real form in your own browser and fills it from your profile, resume and saved answers, showing where every value came from. You check each field, tick that you reviewed it, and only then does it go out. Nothing is ever submitted without your review."
        >
          <ApplyDemo />
        </RouteSection>

        <RouteSection
          id="track"
          step={4}
          title="Track every application and learn from every result."
          intro="Every application lands on one board, from the ones that need your action to interviews and offers, with notes, status history and follow-up reminders. Log what happens next so you can see what is working and what to change."
        >
          <Board />
        </RouteSection>

        <DataBand />
        <Faq />
        <FinalCall />
      </main>
      <Footer />
    </div>
  );
}
