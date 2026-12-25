import { CSSProperties } from 'react';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import HeroDemo from '../components/HeroDemo';
import RouteSection from '../components/RouteSection';
import Roadmap from '../components/Roadmap';
import JobFinder from '../components/JobFinder';
import ApplyDemo from '../components/ApplyDemo';
import Board from '../components/Board';
import Pricing from '../components/Pricing';
import Faq from '../components/Faq';
import Reveal from '../components/Reveal';
import { scrollToId } from '../hooks';
import { BETA, DATA_HANDLING, platformLine } from '../content';

const delay = (ms: number) => ({ '--d': `${ms}ms` } as CSSProperties);

function Hero() {
  return (
    <section className="stage-grid relative overflow-hidden border-b border-rule bg-night">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 md:pb-24 md:pt-16">
        <p className="eyebrow anim-fade">
          <span aria-hidden className="signal-dot" />
          {BETA.eyebrow}
        </p>

        <h1 className="wide mt-6 max-w-5xl text-[clamp(2.6rem,8.5vw,6.75rem)] text-white">
          {BETA.headlineLines.map((line, i) => (
            <span key={line} className="line-mask block">
              <span className="anim-rise block" style={delay(120 + i * 130)}>
                {line}
              </span>
            </span>
          ))}
        </h1>

        <div className="mt-10 grid grid-cols-[minmax(0,1fr)] items-start gap-12 lg:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <div className="anim-fade min-w-0" style={delay(560)}>
            <p className="max-w-xl text-base leading-relaxed text-ink-pale sm:text-lg">{BETA.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/beta" className="btn-primary min-h-12 px-5 text-base">
                {BETA.cta}
              </a>
              <a
                href="#learn"
                onClick={(event) => {
                  event.preventDefault();
                  scrollToId('learn');
                }}
                className="btn-ghost min-h-12 px-5 text-base"
              >
                See how it works
              </a>
            </div>
            <p className="mt-4 max-w-md text-sm text-ink-soft">{platformLine()}</p>

            <div className="mt-10 border-t border-rule pt-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-soft">Inside the beta</p>
              <ol className="mt-4 space-y-3">
                {BETA.items.map((item, i) => (
                  <li key={item} className="flex gap-4 text-base text-ink">
                    <span className="nums w-6 shrink-0 text-sm font-bold text-ultra">0{i + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            <a
              href="/privacy"
              className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-ink-pale underline decoration-1 underline-offset-4 hover:text-ultra"
            >
              Where your data goes
            </a>
          </div>

          {/* The wrapper takes the scroll-linked drift, so the window's own entrance animation is left alone. */}
          <div className="hero-drift min-w-0">
            <HeroDemo />
          </div>
        </div>
      </div>
    </section>
  );
}

function DataBand() {
  return (
    <section id="privacy" aria-labelledby="data-title" className="border-y border-rule bg-panel">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <Reveal kind="line" as="h2" id="data-title" className="wide max-w-3xl text-[clamp(1.75rem,4.6vw,3.5rem)] text-white">
          Privacy and data handling
        </Reveal>
        <Reveal kind="up" delay={120}>
          <p className="mt-5 max-w-2xl text-lg text-ink-pale">
            A career copilot needs your details. Here is exactly where each piece goes.
          </p>
        </Reveal>

        <Reveal kind="rule" className="mt-12 grid grid-cols-[minmax(0,1fr)] border-t border-line md:grid-cols-2 lg:grid-cols-4">
          {DATA_HANDLING.map((row, i) => (
            <Reveal
              key={row.title}
              kind="up"
              delay={200 + i * 120}
              className={`py-8 md:pr-8 ${i > 0 ? 'border-t border-rule lg:border-l lg:border-t-0 lg:pl-8' : ''}`}
            >
              <h3 className="text-xl font-bold text-white">{row.title}</h3>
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
          className="mt-2 inline-flex min-h-11 items-center font-bold text-ultra underline decoration-1 underline-offset-4 hover:text-ultra-light"
        >
          Read the privacy policy
        </a>
      </div>
    </section>
  );
}

function FinalCall() {
  return (
    <section aria-labelledby="soon-title" className="bg-ultra text-night">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <Reveal kind="line" as="h2" id="soon-title" className="wide max-w-4xl text-[clamp(2rem,6vw,4.75rem)] text-night">
          The first 300 seats are open.
        </Reveal>
        <Reveal kind="up" delay={160}>
          <p className="mt-6 max-w-xl text-lg text-night/80 sm:text-xl">
            {platformLine()} Request a seat now and we will email you when your batch opens.
          </p>
        </Reveal>
        <Reveal kind="up" delay={240} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            href="/beta"
            className="inline-flex min-h-12 items-center justify-center rounded-lg bg-night px-6 text-base font-bold text-ultra transition-colors hover:bg-panel"
          >
            {BETA.cta}
          </a>
          <a
            href="/download"
            className="inline-flex min-h-11 items-center font-bold text-night underline decoration-2 underline-offset-4 hover:text-night/70"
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
        <Pricing />
        <Faq />
        <FinalCall />
      </main>
      <Footer />
    </div>
  );
}
