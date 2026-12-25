import { ArrowRight, Check } from 'lucide-react';
import { CONTACT_EMAIL } from '@nomadic/config';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import EmailSignup from '../components/EmailSignup';
import { BETA } from '../content';

export default function Beta() {
  return (
    <div className="min-h-screen">
      <Nav variant="page" />
      <main>
        <section className="stage-grid border-b border-rule bg-night">
          <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 md:pb-20 md:pt-16">
            <p className="eyebrow">
              <span aria-hidden className="signal-dot" />
              {BETA.eyebrow}
            </p>
            <h1 className="wide mt-6 max-w-4xl text-[clamp(2.4rem,7.5vw,5.75rem)] text-white">Request a beta seat.</h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-pale sm:text-lg">{BETA.body}</p>

            <dl className="mt-10 grid max-w-2xl grid-cols-[minmax(0,1fr)] overflow-hidden rounded border border-line bg-panel sm:grid-cols-3">
              {BETA.seats.map((seat, i) => (
                <div key={seat.label} className={`px-5 py-4 ${i > 0 ? 'border-t border-rule sm:border-l sm:border-t-0' : ''}`}>
                  <dt className="text-xs font-bold uppercase tracking-[0.14em] text-ink-soft">{seat.label}</dt>
                  <dd className="nums mt-1 text-2xl font-bold text-white">{seat.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 max-w-2xl rounded border border-line bg-panel p-5 sm:p-7">
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-ink-soft">Seat request</h2>
              <EmailSignup source="beta" copy={BETA.form} className="mt-3" />
              <p className="mt-4 text-sm text-ink-soft">
                Prefer email? Write to{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=Nomadic%20beta%20seat`}
                  className="inline-flex min-h-11 items-center font-semibold text-ultra underline decoration-1 underline-offset-4 hover:text-ultra-light"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="includes-title" className="border-b border-rule bg-panel">
          <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-10 px-4 py-16 sm:px-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:py-20">
            <div>
              <h2 id="includes-title" className="wide text-[clamp(1.75rem,4vw,2.75rem)] text-white">
                What the beta includes.
              </h2>
              <p className="mt-4 max-w-md text-base text-ink-pale">
                The mock interviews draw on the same question bank of about 1,800 company-tagged problems the app ships with.
              </p>
            </div>
            <ul className="space-y-3">
              {BETA.items.map((item) => (
                <li key={item} className="flex gap-3 rounded border border-rule bg-night p-4 text-base text-ink">
                  <Check aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-ultra" strokeWidth={2.5} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="steps-title" className="border-b border-rule bg-night">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
            <h2 id="steps-title" className="wide text-[clamp(1.75rem,4vw,2.75rem)] text-white">
              What happens next.
            </h2>
            <ol className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-3">
              {BETA.steps.map((step, i) => (
                <li key={step.title} className="rounded border border-line bg-panel p-5">
                  <span className="nums text-xs font-bold uppercase tracking-[0.16em] text-ultra">Step 0{i + 1}</span>
                  <h3 className="mt-3 text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-base text-ink-pale">{step.body}</p>
                </li>
              ))}
            </ol>

            <div className="mt-10 border-t border-rule pt-6">
              <p className="text-sm text-ink-soft">Want the full picture first?</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-8 gap-y-2">
                <a
                  href="/"
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink underline decoration-1 underline-offset-4 hover:text-ultra"
                >
                  See how Nomadic works
                  <ArrowRight aria-hidden className="h-4 w-4" />
                </a>
                <a
                  href="/services"
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink underline decoration-1 underline-offset-4 hover:text-ultra"
                >
                  Plans and pricing
                  <ArrowRight aria-hidden className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
