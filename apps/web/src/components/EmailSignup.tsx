import { FormEvent, useId, useRef, useState } from 'react';
import { Check, Loader2 } from 'lucide-react';
import { SIGNUP } from '../content';
import { EMAIL_PATTERN, joinWaitlist } from '../waitlist';

type Status = 'idle' | 'sending' | 'done' | 'invalid' | 'failed';
type Copy = typeof SIGNUP;

interface EmailSignupProps {
  /** Where on the site the form sits, stored with the address. */
  source: string;
  /** Override any line of the shared signup copy. */
  copy?: Partial<Copy>;
  className?: string;
}

/** Email capture for the open beta seat request and launch updates. */
export default function EmailSignup({ source, copy, className = '' }: EmailSignupProps) {
  const text = { ...SIGNUP, ...copy };
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;

    // Bots fill every field; people never see this one.
    if (new FormData(event.currentTarget).get('company')) {
      setStatus('done');
      return;
    }

    const value = email.trim();
    if (!EMAIL_PATTERN.test(value)) {
      setStatus('invalid');
      inputRef.current?.focus();
      return;
    }

    setStatus('sending');
    try {
      await joinWaitlist(value, source);
      setStatus('done');
    } catch {
      setStatus('failed');
    }
  }

  const message =
    status === 'invalid' ? text.invalid : status === 'failed' ? text.failed : '';
  const hasError = status === 'invalid' || status === 'failed';

  return (
    <div className={`max-w-xl ${className}`}>
      {status === 'done' ? (
        <div className="rounded border border-ultra/40 bg-ultra/10 p-5" role="status">
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-ultra">
            <Check aria-hidden className="h-4 w-4" strokeWidth={2.5} />
            Seat requested
          </p>
          <p className="mt-2 text-base text-ink">{text.done}</p>
        </div>
      ) : (
        <form noValidate onSubmit={onSubmit}>
          <label htmlFor={`${id}-email`} className="block text-sm font-bold uppercase tracking-[0.12em] text-ink-soft">
            {text.label}
          </label>
          <div className="mt-3 flex flex-col gap-2 min-[480px]:flex-row">
            <input
              ref={inputRef}
              id={`${id}-email`}
              type="email"
              name="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              required
              maxLength={254}
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (hasError) setStatus('idle');
              }}
              placeholder={text.placeholder}
              aria-invalid={status === 'invalid' || undefined}
              aria-describedby={`${id}-msg ${id}-note`}
              className="min-h-12 w-full min-w-0 flex-1 rounded border border-line bg-night px-4 text-base text-ink placeholder:text-ink-soft focus:border-ultra"
            />
            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-primary min-h-12 shrink-0 disabled:cursor-wait disabled:opacity-80"
            >
              {status === 'sending' && <Loader2 aria-hidden className="h-4 w-4 animate-spin" />}
              {status === 'sending' ? text.sending : text.button}
            </button>
          </div>

          {/* Honeypot: off screen, out of the tab order and hidden from assistive tech. */}
          <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label>
              Company
              <input type="text" name="company" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <p id={`${id}-msg`} role="alert" className={`text-sm font-bold text-alert ${message ? 'mt-3' : ''}`}>
            {message}
          </p>
        </form>
      )}
      <p id={`${id}-note`} className="mt-3 text-sm text-ink-soft">
        {text.note}
      </p>
    </div>
  );
}
