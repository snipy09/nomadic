import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { PLANS as CONFIG_PLANS, formatPrice } from '@nomadic/config';
import { jsonLd } from '../jsonld';
import { PAGES, headTags, ogImageFor } from '../seo';
import { LINUX_DOWNLOAD, PRIVACY } from '@nomadic/config';
import { DATA_HANDLING } from '../content';
// @ts-expect-error plain ESM build script without type declarations
import { cardSvg, wrap } from '../../scripts/og.mjs';

const SRC = resolve(__dirname, '..');

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return name === '__tests__' ? [] : sourceFiles(p);
    return /\.(ts|tsx)$/.test(name) ? [p] : [];
  });
}

describe('the website does not mention pricing', () => {
  it('has no hard-coded rupee amounts or pricing copy in the site source', () => {
    const offenders = sourceFiles(SRC).filter((f) => /₹\s?\d|pricing|\bper month\b/i.test(readFileSync(f, 'utf8')));
    expect(offenders).toEqual([]);
  });

  it('puts no offers or prices in the JSON-LD graph', () => {
    const graph = (jsonLd('home') as { '@graph': Array<Record<string, unknown>> })['@graph'];
    const app = graph.find((n) => n['@type'] === 'SoftwareApplication') as Record<string, unknown>;
    expect(app.offers).toBeUndefined();
    expect(JSON.stringify(graph)).not.toContain('priceCurrency');
  });

  it('has no price or plan mentions in the share cards', () => {
    const text = JSON.stringify(Object.values(PAGES).map((p) => p.og));
    expect(text).not.toMatch(/₹|per month|pricing|Pro and Max|Pro or Max|free plan|paid plan/i);
  });
});

describe('download buttons say (Beta)', () => {
  it('uses Download (Beta) on the download page and in source labels', async () => {
    const { render } = await import('../entry-server');
    const html = render('/download');
    expect(html).toContain('Download (Beta)');
    expect(html).toContain('Download Nomadic (Beta)');
    expect(html).not.toContain('Free to download');
  });
});

describe('share cards and head tags', () => {
  it('points every indexable page at its own generated image', () => {
    for (const id of [
      'home',
      'download',
      'terms',
      'privacy',
      'refunds',
      'shipping',
      'contact',
      'services',
      'about',
    ] as const) {
      expect(headTags(id)).toContain(`content="${ogImageFor(id)}"`);
    }
    expect(ogImageFor('notfound')).toBe(ogImageFor('home'));
  });

  it('wraps text without exceeding the line budget', () => {
    const lines: string[] = wrap('Fast lane to your first tech job.', 88, 0.74, 1040);
    expect(lines.length).toBeGreaterThan(1);
    for (const l of lines) expect(l.length).toBeLessThanOrEqual(Math.floor(1040 / (88 * 0.74)));
  });

  it('escapes text in the card SVG', () => {
    expect(cardSvg({ heading: 'A <b> & C', sub: 'x', site: 'example.org' })).toContain('A &lt;b&gt; &amp; C');
  });
});

describe('privacy content', () => {
  it('has the home band and the shared policy', () => {
    expect(DATA_HANDLING.length).toBeGreaterThan(0);
    expect(PRIVACY.sections.map((s) => s.title)).toEqual(
      expect.arrayContaining(['What we collect', 'Where your data is stored', 'Who we share it with', 'Your rights'])
    );
  });

  it('does not repeat claims the app contradicts', () => {
    const text = JSON.stringify([DATA_HANDLING, PRIVACY]).toLowerCase();
    // Profiles, resumes and applications ARE synced to the account; AI goes through our server.
    expect(text).not.toContain('never store your resume text');
    expect(text).not.toContain('your own groq or gemini key');
    expect(text).toContain('resumes');
  });
});

describe('product claims match the app', () => {
  it('never promises unattended submission, unsupported platforms or unreleased outreach', () => {
    const site = sourceFiles(SRC)
      .map((f) => readFileSync(f, 'utf8'))
      .join('\n')
      .toLowerCase();
    const plans = JSON.stringify(CONFIG_PLANS.map((p) => [p.name, p.summary, p.features])).toLowerCase();
    for (const text of [site, plans]) {
      expect(text).not.toMatch(/autonomous|run on its own|on its own\b|in the background for you/);
      if (!LINUX_DOWNLOAD.version) expect(text).not.toContain('linux');
      expect(text).not.toMatch(/recruiter contacts/);
    }
    expect(site).toContain('nothing is ever submitted without your review');
  });
});

describe('contact page', () => {
  it('routes /contact and shows the operator, email and phone from config', async () => {
    const { CONTACT_EMAIL, CONTACT_PHONE, LEGAL_NAME } = await import('@nomadic/config');
    const { pageForPath } = await import('../seo');
    const { render } = await import('../entry-server');
    expect(pageForPath('/contact')).toBe('contact');
    const html = render('/contact');
    for (const text of [LEGAL_NAME, CONTACT_EMAIL, CONTACT_PHONE]) expect(html).toContain(text);
  });
});

describe('payment gateway review pages', () => {
  it('routes the policy, services and about pages and prerenders each', async () => {
    const { pageForPath } = await import('../seo');
    const { render } = await import('../entry-server');
    for (const [path, id] of [
      ['/shipping', 'shipping'],
      ['/services', 'services'],
      ['/about', 'about'],
      ['/refunds', 'refunds'],
    ] as const) {
      expect(pageForPath(path)).toBe(id);
      expect(render(path).length).toBeGreaterThan(500);
    }
  });

  it('names the trade name, durations and refund mode', async () => {
    const { TERMS, REFUNDS, SHIPPING } = await import('@nomadic/config');
    expect(JSON.stringify(TERMS)).toContain('This website is operated by');
    const refunds = JSON.stringify(REFUNDS);
    expect(refunds).toMatch(/30 days/);
    expect(refunds).toMatch(/5 to 7 working days/);
    expect(refunds).toMatch(/original payment method/);
    expect(JSON.stringify(SHIPPING)).toMatch(/within 5 minutes/);
  });

  it('shows the services with no prices and no coming-soon text', async () => {
    const { render } = await import('../entry-server');
    const html = render('/services');
    for (const p of CONFIG_PLANS.filter((x) => x.priceInr > 0)) expect(html).not.toContain(formatPrice(p.priceInr));
    expect(html).toContain('What the service includes');
    expect(html.toLowerCase()).not.toContain('coming soon');
  });
});
