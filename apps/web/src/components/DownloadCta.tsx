import { ArrowRight } from 'lucide-react';
import { downloadsOpen } from '@nomadic/config';
import ComingSoon from './ComingSoon';

interface DownloadCtaProps {
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  block?: boolean;
  /** Hero-style pill: ultramarine fill, fully rounded, with a trailing arrow. */
  pill?: boolean;
  className?: string;
}

const SIZES = {
  sm: 'min-h-9 px-3 text-sm',
  md: 'min-h-12 px-4 text-base',
  lg: 'min-h-16 px-6 text-lg',
};

/**
 * The site's download button: a link to /download once any platform has a release (`downloadsOpen()` in
 * packages/config/src/downloads.ts), the non-clickable "Coming soon" placeholder before that.
 */
export default function DownloadCta({
  tone = 'light',
  size = 'md',
  label = 'Download (Beta)',
  block = false,
  pill = false,
  className = '',
}: DownloadCtaProps) {
  if (!downloadsOpen()) return <ComingSoon tone={tone} size={size} label={label} block={block} className={className} />;
  const palette = pill
    ? tone === 'dark'
      ? 'rounded-full border-white bg-white text-ink hover:border-marigold hover:bg-marigold'
      : 'rounded-full border-ultra bg-ultra text-white hover:border-ink hover:bg-ink'
    : tone === 'dark'
      ? 'border-white bg-white text-ink hover:border-marigold hover:bg-marigold'
      : 'border-ink bg-ink text-white hover:border-ultra hover:bg-ultra';
  return (
    <a
      href="/download"
      className={`group max-w-full items-center gap-2.5 border-2 font-bold ${palette} ${SIZES[size]} ${
        pill ? 'px-7' : ''
      } ${block ? 'flex w-full justify-center' : 'inline-flex'} ${className}`}
    >
      <span className="whitespace-nowrap py-2">{label}</span>
      {pill && (
        <ArrowRight
          aria-hidden="true"
          strokeWidth={2.5}
          className="h-5 w-5 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
        />
      )}
    </a>
  );
}
