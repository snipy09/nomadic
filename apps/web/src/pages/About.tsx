import { LEGAL_NAME, TRADE_NAME } from '@nomadic/config';
import Nav from '../components/Nav';
import Footer from '../components/Footer';

const LINK = 'font-bold text-ink underline decoration-2 underline-offset-4 hover:text-ultra';

/** About page: who runs Nomadic and what it does. Facts only; no invented numbers or claims. */
export default function About() {
  return (
    <div className="min-h-screen">
      <Nav variant="page" />

      <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <h1 className="wide max-w-4xl text-[clamp(2rem,5.5vw,4rem)]">About Nomadic</h1>
        <p className="mt-5 max-w-2xl text-lg text-ink-soft">
          Nomadic is an AI career copilot for Indian engineering and CS freshers, built to take you from “where do I
          stand?” to your first tech interviews in one place.
        </p>

        <div className="mt-12 max-w-3xl space-y-10">
          <section aria-labelledby="problem">
            <h2 id="problem" className="text-2xl font-bold">
              Why it exists
            </h2>
            <p className="mt-2 text-ink-soft">
              An engineering fresher preparing for placements juggles a study plan, practice sites, job boards, long
              application forms and a spreadsheet of what was applied where, often without a network to reach employers.
              Nomadic puts these in one loop so the time goes into learning and applying, not into managing tabs.
            </p>
          </section>

          <section aria-labelledby="does">
            <h2 id="does" className="text-2xl font-bold">
              What it does
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-soft">
              <li>
                Builds a learning roadmap for the software or tech role you type: subjects, modules and topics, each
                with YouTube and ChatGPT.
              </li>
              <li>
                Ends every roadmap with five projects and a guided capstone, plus company-tagged practice with feedback.
              </li>
              <li>Lists openings from company hiring pages with a match score against your skills.</li>
              <li>Fills application forms for you to review. Nothing is submitted until you confirm it.</li>
              <li>Tracks every application and result on one board.</li>
            </ul>
            <p className="mt-3 text-ink-soft">
              The app is available as a beta for Windows, macOS, Android and Linux, and every feature is unlocked during
              the open beta. See{' '}
              <a href="/services" className={LINK}>
                Services
              </a>
              .
            </p>
          </section>

          <section aria-labelledby="who">
            <h2 id="who" className="text-2xl font-bold">
              Who it is for
            </h2>
            <p className="mt-2 text-ink-soft">
              Nomadic is built first for final-year and recent engineering and CS graduates in India, especially from
              tier-2 and tier-3 colleges, aiming for software and tech roles. The sample data on this website and the
              product dashboard are invented.
            </p>
          </section>

          <section aria-labelledby="principles">
            <h2 id="principles" className="text-2xl font-bold">
              How we work
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-soft">
              <li>You stay in control: every application is reviewed by you before it is sent.</li>
              <li>No invented experience: if something is unknown, the app says so instead of guessing.</li>
              <li>No job guarantees: the promise is a plan, proof and more of the right interviews.</li>
              <li>
                Your data is kept first on your own computer and synced to your account in India. See the{' '}
                <a href="/privacy" className={LINK}>
                  Privacy Policy
                </a>
                .
              </li>
            </ul>
          </section>

          <section aria-labelledby="operator">
            <h2 id="operator" className="text-2xl font-bold">
              Who runs it
            </h2>
            <p className="mt-2 text-ink-soft">
              Nomadic is run by <strong className="text-ink">{LEGAL_NAME}</strong>, trading as {TRADE_NAME}, a sole
              proprietorship in India. Find our address, email and phone on the{' '}
              <a href="/contact" className={LINK}>
                Contact
              </a>{' '}
              page.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
