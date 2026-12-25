interface ComingSoonProps {
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  block?: boolean;
  className?: string;
}

const SIZES = {
  sm: 'min-h-9 gap-3 px-3 text-sm',
  md: 'min-h-12 gap-3 px-3 text-[15px] min-[360px]:gap-4 min-[360px]:px-4 min-[360px]:text-base',
  lg: 'min-h-16 gap-3 px-3 text-[15px] min-[360px]:gap-4 min-[360px]:px-4 min-[360px]:text-base sm:gap-5 sm:px-6 sm:text-lg',
};

/**
 * Stands in for the download button until public downloads open.
 * It is deliberately not a link or a button: there is nothing to click yet.
 */
export default function ComingSoon({
  tone = 'light',
  size = 'md',
  label = 'Download Nomadic',
  block = false,
  className = '',
}: ComingSoonProps) {
  const palette = tone === 'dark' ? 'border-line text-ink' : 'border-ultra/60 text-ultra';
  const soon = tone === 'dark' ? 'text-ultra' : 'text-ultra-light';

  return (
    <div
      className={`max-w-full cursor-not-allowed select-none items-center rounded border border-dashed ${palette} ${SIZES[size]} ${
        block ? 'flex w-full justify-between' : 'inline-flex'
      } ${className}`}
    >
      <span className="whitespace-nowrap py-2 font-bold">{label}</span>
      <span aria-hidden className="w-px self-stretch bg-current opacity-40" />
      <span className={`whitespace-nowrap py-2 font-bold ${soon}`}>
        <span className="sr-only">: </span>
        Coming soon
      </span>
    </div>
  );
}
