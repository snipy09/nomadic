import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF, LEGAL_NAME, REGISTERED_ADDRESS } from '@nomadic/config';
import Logo from './Logo';

const LINK ='inline-flex min-h-11 items-center underline decoration-1 underline-offset-4 hover:text-ultra';

export default function Footer() {
  return (
    <footer className="on-dark border-t border-rule bg-panel-deep text-ink">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div>
          <a href="/" aria-label="Nomadic home" className="inline-flex min-h-11 items-center">
            <Logo tone="dark" className="h-8" />
          </a>
          <p className="mt-3 max-w-sm text-ink-pale">
            An AI career copilot for Indian engineering freshers.
          </p>
          <a
            href="https://www.producthunt.com/products/nomadic?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-nomadic"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block"
          >
            <img
              alt="Nomadic - Job search Automated | Product Hunt"
              width={250}
              height={54}
              loading="lazy"
              src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1269285&theme=neutral&t=1791112480185"
            />
          </a>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-1 font-semibold">
          <a href="/terms" className={LINK}>
            Terms
          </a>
          <a href="/privacy" className={LINK}>
            Privacy
          </a>
          <a href="/refunds" className={LINK}>
            Refund and cancellation
          </a>
          <a href="/shipping" className={LINK}>
            Shipping
          </a>
          <a href="/services" className={LINK}>
            Services and pricing
          </a>
          <a href="/about" className={LINK}>
            About
          </a>
          <a href="/contact" className={LINK}>
            Contact
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className={`${LINK} break-all`}>
            {CONTACT_EMAIL}
          </a>
        </nav>
      </div>
      <div className="border-t border-rule">
        <p className="mx-auto max-w-6xl px-4 py-5 text-sm text-ink-pale sm:px-6">
          © 2026 {LEGAL_NAME} (Nomadic).{REGISTERED_ADDRESS ? ` ${REGISTERED_ADDRESS}.` : ''} Phone: <a href={CONTACT_PHONE_HREF} className="underline">{CONTACT_PHONE}</a>. All sample companies, people and listings on this site are fictional.
        </p>
      </div>
    </footer>
  );
}
