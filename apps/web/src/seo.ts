import { ANDROID_DOWNLOAD, LINUX_DOWNLOAD } from '@nomadic/config';

export const SITE = 'https://nomadicai.vercel.app';

/** Share-card image for a page; generated at build time by scripts/og.mjs from `og` below. */
export const ogImageFor = (id: PageId) => `${SITE}/og/${id === 'notfound' ? 'home' : id}.png`;
export const OG_IMAGE = ogImageFor('home');

export type PageId =
  'home' | 'download' | 'terms' | 'privacy' | 'refunds' | 'shipping' | 'contact' | 'services' | 'about' | 'notfound';

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  /** Pages marked false are served with noindex and left out of the sitemap. */
  index: boolean;
  updated: string;
  priority: string;
  /** Text on the page's share card. */
  og: { heading: string; sub: string };
}

/** One source for titles and descriptions: the prerender script and client-side navigation both read it. */
export const PAGES: Record<PageId, PageMeta> = {
  home: {
    path: '/',
    title: 'Nomadic: fast lane to your first tech job',
    description:
      'Nomadic is an AI career copilot for Indian engineering and CS freshers: a learning roadmap for software roles, projects and practice, reviewed applications and one board to track every result.',
    index: true,
    updated: '2026-12-25',
    priority: '1.0',
    og: { heading: 'Fast lane to your first tech job.', sub: 'Every feature unlocked during the open beta.' },
  },
  download: {
    path: '/download',
    title: LINUX_DOWNLOAD.version
      ? 'Download Nomadic (Beta) for Windows, Mac, Android and Linux'
      : ANDROID_DOWNLOAD.version
        ? 'Download Nomadic (Beta) for Windows, Mac and Android'
        : 'Download Nomadic (Beta) for Windows and Mac',
    description: `Download the Nomadic beta for Windows 10/11, macOS (Apple Silicon and Intel)${
      ANDROID_DOWNLOAD.version ? ` and Android ${ANDROID_DOWNLOAD.minimumAndroid}+` : ''
    }${LINUX_DOWNLOAD.version ? ' and Linux (x86_64 AppImage)' : ''}, with step-by-step install guides.${
      ANDROID_DOWNLOAD.version ? '' : ' Android is coming soon.'
    }`,
    index: true,
    updated: '2026-12-26',
    priority: '0.8',
    og: {
      heading: 'Download Nomadic (Beta)',
      sub: LINUX_DOWNLOAD.version
        ? 'For Windows, macOS, Android and Linux. Install guides included.'
        : ANDROID_DOWNLOAD.version
          ? 'For Windows, macOS and Android. Install guides included.'
          : 'For Windows and macOS. Install guides included.',
    },
  },
  terms: {
    path: '/terms',
    title: 'Terms and Conditions | Nomadic',
    description:
      'The terms for using Nomadic, the AI career copilot for learning, finding tech jobs, applying and tracking applications.',
    index: true,
    updated: '2026-10-03',
    priority: '0.4',
    og: { heading: 'Terms of Service', sub: 'Using Nomadic during the open beta.' },
  },
  privacy: {
    path: '/privacy',
    title: 'Privacy Policy | Nomadic',
    description:
      'How Nomadic handles your data: what is stored on your computer, what syncs to your account in India, who processes it, and your rights.',
    index: true,
    updated: '2026-10-07',
    priority: '0.4',
    og: { heading: 'Privacy Policy', sub: 'What stays on your computer, what syncs, and who sees it.' },
  },
  refunds: {
    path: '/refunds',
    title: 'Refund and Cancellation Policy | Nomadic',
    description:
      'Refund and cancellation policy for Nomadic: 30-day plans, no auto-renewal, payment errors refunded in 5 to 7 working days.',
    index: true,
    updated: '2026-10-28',
    priority: '0.3',
    og: { heading: 'Refund and Cancellation', sub: '30-day plans, no auto-renewal, errors refunded in 5 to 7 days.' },
  },
  shipping: {
    path: '/shipping',
    title: 'Shipping and Delivery Policy | Nomadic',
    description: 'Nomadic is digital software: nothing is shipped, and access is delivered instantly.',
    index: true,
    updated: '2026-10-28',
    priority: '0.3',
    og: { heading: 'Shipping and Delivery', sub: 'Digital software. Access starts within minutes.' },
  },
  contact: {
    path: '/contact',
    title: 'Contact Us | Nomadic',
    description: 'Contact Nomadic: operator, address, email and phone for support and grievances.',
    index: true,
    updated: '2026-10-28',
    priority: '0.4',
    og: { heading: 'Contact us', sub: 'Support and grievances.' },
  },
  services: {
    path: '/services',
    title: 'Services | Nomadic',
    description: 'What Nomadic includes for Indian engineering freshers and how the open beta works.',
    index: true,
    updated: '2026-12-26',
    priority: '0.8',
    og: { heading: 'Services', sub: 'What Nomadic includes during the open beta.' },
  },
  about: {
    path: '/about',
    title: 'About Nomadic | An AI career copilot for Indian engineering freshers',
    description: 'Who Nomadic is for, what the app does, how applications are reviewed, and how the company is run.',
    index: true,
    updated: '2026-12-25',
    priority: '0.5',
    og: { heading: 'About Nomadic', sub: 'An AI career copilot for Indian engineering freshers.' },
  },
  notfound: {
    path: '/404',
    title: 'Page not found | Nomadic',
    description: 'This page does not exist. Go back to the Nomadic home page.',
    index: false,
    updated: '2026-10-01',
    priority: '0',
    og: { heading: 'Page not found', sub: 'Go back to the Nomadic home page.' },
  },
};

export function pageForPath(pathname: string): PageId {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const ids = Object.keys(PAGES) as PageId[];
  return ids.find((id) => id !== 'notfound' && PAGES[id].path === clean) ?? 'notfound';
}

const esc = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

interface Tag {
  tag: 'meta' | 'link';
  key: string;
  attrs: Record<string, string>;
}

function tagsFor(id: PageId): Tag[] {
  const page = PAGES[id];
  const url = SITE + (page.path === '/' ? '/' : page.path);
  const robots = page.index ? 'index, follow, max-image-preview:large' : 'noindex, follow';

  const tags: Tag[] = [
    { tag: 'meta', key: 'name=description', attrs: { name: 'description', content: page.description } },
    { tag: 'meta', key: 'name=robots', attrs: { name: 'robots', content: robots } },
    { tag: 'meta', key: 'property=og:type', attrs: { property: 'og:type', content: 'website' } },
    { tag: 'meta', key: 'property=og:site_name', attrs: { property: 'og:site_name', content: 'Nomadic' } },
    { tag: 'meta', key: 'property=og:locale', attrs: { property: 'og:locale', content: 'en_IN' } },
    { tag: 'meta', key: 'property=og:title', attrs: { property: 'og:title', content: page.title } },
    { tag: 'meta', key: 'property=og:description', attrs: { property: 'og:description', content: page.description } },
    { tag: 'meta', key: 'property=og:image', attrs: { property: 'og:image', content: ogImageFor(id) } },
    { tag: 'meta', key: 'property=og:image:width', attrs: { property: 'og:image:width', content: '1200' } },
    { tag: 'meta', key: 'property=og:image:height', attrs: { property: 'og:image:height', content: '630' } },
    {
      tag: 'meta',
      key: 'property=og:image:alt',
      attrs: { property: 'og:image:alt', content: `${page.og.heading} ${page.og.sub}` },
    },
    { tag: 'meta', key: 'name=twitter:card', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
    { tag: 'meta', key: 'name=twitter:title', attrs: { name: 'twitter:title', content: page.title } },
    { tag: 'meta', key: 'name=twitter:description', attrs: { name: 'twitter:description', content: page.description } },
    { tag: 'meta', key: 'name=twitter:image', attrs: { name: 'twitter:image', content: ogImageFor(id) } },
    {
      tag: 'meta',
      key: 'name=twitter:image:alt',
      attrs: { name: 'twitter:image:alt', content: `${page.og.heading} ${page.og.sub}` },
    },
  ];

  if (page.index) {
    tags.push(
      { tag: 'link', key: 'rel=canonical', attrs: { rel: 'canonical', href: url } },
      { tag: 'meta', key: 'property=og:url', attrs: { property: 'og:url', content: url } }
    );
  }
  return tags;
}

/** The `<head>` block for a page, as a string. Used by the prerender script at build time. */
export function headTags(id: PageId): string {
  const lines = [`<title>${esc(PAGES[id].title)}</title>`];
  for (const { tag, attrs } of tagsFor(id)) {
    const rendered = Object.entries(attrs)
      .map(([name, value]) => `${name}="${esc(value)}"`)
      .join(' ');
    lines.push(`<${tag} ${rendered} />`);
  }
  return lines.join('\n    ');
}

/** Keeps the tab title and share tags right when the visitor moves between pages without a reload. */
export function applyHead(id: PageId): void {
  document.title = PAGES[id].title;

  for (const { tag, key, attrs } of tagsFor(id)) {
    const [attrName, attrValue] = key.split('=');
    let el = document.head.querySelector<HTMLElement>(`${tag}[${attrName}="${attrValue}"]`);
    if (!el) {
      el = document.createElement(tag);
      el.setAttribute(attrName, attrValue);
      document.head.appendChild(el);
    }
    for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
  }

  // Indexable pages carry canonical and og:url; a noindex page must not keep the previous page's.
  if (!PAGES[id].index) {
    document.head.querySelector('link[rel="canonical"]')?.remove();
    document.head.querySelector('meta[property="og:url"]')?.remove();
  }
}
