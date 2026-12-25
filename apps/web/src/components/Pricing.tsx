import { Check } from 'lucide-react';
import { PAID_PRICES, PLANS } from '../content';
import DownloadCta from './DownloadCta';
import Reveal from './Reveal';

export default function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="bg-fog">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 md:py-28">
        <Reveal kind="line" as="h2" id="pricing-title" className="wide max-w-4xl text-[clamp(1.75rem,4.6vw,3.5rem)] text-white">
          Free to start. {PAID_PRICES.join(' or ')} a month for more.
        </Reveal>
        <Reveal kind="up" delay={140}>
          <p className="mt-5 max-w-2xl text-lg text-ink-soft">
            Prices are in Indian rupees. Start free, then upgrade inside the app and pay by UPI.
          </p>
        </Reveal>

        <Reveal kind="fade" delay={200} className="mt-10 grid overflow-hidden rounded border border-line md:mt-12 md:grid-cols-3">
          {PLANS.map((plan, i) => {
            const dark = plan.featured;
            return (
              <Reveal
                key={plan.id}
                kind="up"
                delay={300 + i * 120}
                className={`flex flex-col p-5 sm:p-8 md:border-l md:border-line md:first:border-l-0 ${
                  dark ? 'on-dark bg-ultra text-night' : 'bg-panel'
                } ${plan.id !== 'free' ? 'border-t border-line md:border-t-0' : ''}`}
              >
                <h3 className="wide text-2xl">{plan.name}</h3>
                <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
                  <span className="wide nums text-5xl">{plan.price}</span>
                  <span className={dark ? 'text-night/75' : 'text-ink-soft'}>{plan.per}</span>
                </p>
                <p className={`mt-3 md:min-h-[3.5rem] ${dark ? 'text-night/80' : 'text-ink-soft'}`}>{plan.summary}</p>

                <ul className={`mt-6 flex-1 border-t ${dark ? 'border-night/20' : 'border-rule'}`}>
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className={`flex gap-3 border-b py-3 ${dark ? 'border-night/20' : 'border-rule'}`}
                    >
                      <Check
                        aria-hidden
                        strokeWidth={3}
                        className={`mt-1 h-4 w-4 shrink-0 ${dark ? 'text-night' : 'text-ultra'}`}
                      />
                      <span className="min-w-0">{feature}</span>
                    </li>
                  ))}
                </ul>

                <DownloadCta
                  block
                  tone={dark ? 'dark' : 'light'}
                  label={plan.id === 'free' ? 'Download free' : `Get ${plan.name}`}
                  className="mt-8"
                />
              </Reveal>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
