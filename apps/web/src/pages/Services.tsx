import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  LEGAL_NAME,
  REGISTERED_ADDRESS,
  TRADE_NAME,
} from '@nomadic/config';
import Nav from '../components/Nav';
import Footer from '../components/Footer';

const LINK = 'font-bold text-ink underline decoration-2 underline-offset-4 hover:text-ultra';

const SERVICES: { title: string; text: string }[] = [
  {
    title: 'A roadmap for your first tech role',
    text: 'You type the software or tech role you want and your level. Nomadic splits the role into subjects, modules and topics to study, each topic with its own YouTube search and ChatGPT prompt, and tracks what you have done.',
  },
  {
    title: 'A guided capstone project',
    text: 'Every roadmap ends with five projects picked for the role. The one you choose becomes a capstone of milestones and steps, each with a "done when" check and AI help, so you end with work to show on a resume.',
  },
  {
    title: 'Practice',
    text: 'About 1,800 company-tagged coding problems, role-based interview questions, timed mock mode, weak-topic tracking and AI feedback on written answers.',
  },
  {
    title: 'Job board with match score',
    text: 'Openings collected from company hiring pages, each with a match percentage against your skills and the top skills you are missing. Filter, save and compare.',
  },
  {
    title: 'Apply with review',
    text: 'Nomadic fills the application form from your profile in your own browser and shows every field. Nothing is ever submitted without your review: you check and confirm each application.',
  },
  {
    title: 'Application tracker',
    text: 'A board and list of every application with status history and notes, synced to your account.',
  },
];

const STEPS = [
  'Download the Nomadic beta for Windows, macOS, Android or Linux from the Download page.',
  'Open the app and create your account.',
  'Every feature is unlocked for every account while the open beta runs.',
  'When the beta ends, we will tell you in the app before anything changes.',
];

/** Services: what Nomadic includes and how the open beta works. */
export default function Services() {
  return (
    <div className="min-h-screen">
      <Nav variant="page" />

      <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <h1 className="wide max-w-4xl text-[clamp(2rem,5.5vw,4rem)]">Services</h1>
        <p className="mt-5 max-w-2xl text-lg text-ink-soft">
          Nomadic is an AI career copilot for Indian engineering and CS freshers. It is software you download and use on
          Windows, macOS, Android and Linux.
        </p>

        <section aria-labelledby="what" className="mt-14">
          <h2 id="what" className="text-2xl font-bold">
            What the service includes
          </h2>
          <dl className="mt-6 border-t-2 border-ink">
            {SERVICES.map((s) => (
              <div key={s.title} className="grid gap-x-6 gap-y-1 border-b border-rule py-5 sm:grid-cols-[14rem_1fr]">
                <dt className="font-bold">{s.title}</dt>
                <dd className="text-ink-soft">{s.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="beta" className="mt-16">
          <h2 id="beta" className="text-2xl font-bold">
            The open beta
          </h2>
          <p className="mt-2 max-w-2xl text-ink-soft">
            The first cohort has 300 seats. Every feature is unlocked for every account while the beta runs, with no
            card details needed to get started.
          </p>
          <ol className="mt-5 max-w-3xl border-t-2 border-ink">
            {STEPS.map((step, i) => (
              <li key={step} className="grid grid-cols-[2.5rem_1fr] gap-x-2 border-b border-rule py-4">
                <span className="nums font-bold text-ultra">{i + 1}.</span>
                <span className="text-ink-soft">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="policies" className="mt-16 max-w-3xl">
          <h2 id="policies" className="text-2xl font-bold">
            Policies
          </h2>
          <ul className="mt-4 list-disc space-y-1 pl-5 text-ink-soft">
            <li>
              <a href="/terms" className={LINK}>
                Terms and Conditions
              </a>
            </li>
            <li>
              <a href="/privacy" className={LINK}>
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="/refunds" className={LINK}>
                Refund and Cancellation Policy
              </a>
            </li>
            <li>
              <a href="/shipping" className={LINK}>
                Shipping and Delivery Policy
              </a>
              : digital delivery
            </li>
          </ul>
        </section>

        <section aria-labelledby="who" className="mt-16 max-w-3xl">
          <h2 id="who" className="text-2xl font-bold">
            Who runs this
          </h2>
          <p className="mt-2 text-ink-soft">
            This website is operated by <strong className="text-ink">{LEGAL_NAME}</strong>, trading as {TRADE_NAME}.
            {REGISTERED_ADDRESS ? ` Registered address: ${REGISTERED_ADDRESS}.` : ''} Email{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className={`${LINK} break-all`}>
              {CONTACT_EMAIL}
            </a>
            , phone{' '}
            <a href={CONTACT_PHONE_HREF} className={LINK}>
              {CONTACT_PHONE}
            </a>
            . See{' '}
            <a href="/contact" className={LINK}>
              Contact
            </a>{' '}
            and{' '}
            <a href="/about" className={LINK}>
              About
            </a>
            .
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
