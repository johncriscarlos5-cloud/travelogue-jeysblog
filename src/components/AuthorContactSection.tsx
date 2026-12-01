import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import { AUTHOR_PROFILE } from '../data/blogContent';

export function AuthorContactSection() {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  const handleCopy = async (value: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const initials = AUTHOR_PROFILE.name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('');

  return (
    <section
      id="author"
      aria-labelledby="author-heading"
      className="mt-16 border-t border-[#E2E6E3] pt-12"
    >
      <div className="rounded-xl border border-[#E2E6E3] bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <div
              aria-hidden="true"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#1B4D3E] font-serif text-lg font-medium text-white"
            >
              {initials}
            </div>
            <div>
              <p className="text-xs font-medium text-[#57605C]">
                {AUTHOR_PROFILE.role} · {AUTHOR_PROFILE.location}
              </p>
              <h2
                id="author-heading"
                className="mt-1 font-serif text-2xl font-semibold tracking-tight text-[#141A17]"
              >
                {AUTHOR_PROFILE.name}
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#464F4B]">
                {AUTHOR_PROFILE.bio}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#E2E6E3] pt-6 sm:grid-cols-3">
          <div className="flex items-center justify-between gap-2 rounded-lg border border-[#E2E6E3] bg-[#F8F9F8] px-4 py-3">
            <a
              href={`tel:${AUTHOR_PROFILE.phone}`}
              className="flex min-w-0 items-center gap-2.5 text-sm font-medium text-[#141A17] transition-colors hover:text-[#1B4D3E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#1B4D3E]" aria-hidden="true" />
              <span className="truncate tabular-nums">{AUTHOR_PROFILE.phone}</span>
            </a>
            <button
              type="button"
              onClick={() => handleCopy(AUTHOR_PROFILE.phone, 'phone')}
              aria-label="Copy phone number"
              className="inline-flex min-h-9 min-w-9 shrink-0 items-center justify-center rounded-md px-2 text-xs font-medium text-[#57605C] transition-colors hover:bg-[#E7ECE9] hover:text-[#141A17] focus-visible:outline-2 focus-visible:outline-[#1B4D3E]"
            >
              {copiedField === 'phone' ? (
                <span className="inline-flex items-center gap-1 text-[#1B4D3E]">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </span>
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-lg border border-[#E2E6E3] bg-[#F8F9F8] px-4 py-3">
            <a
              href={`mailto:${AUTHOR_PROFILE.email}`}
              className="flex min-w-0 items-center gap-2.5 text-sm font-medium text-[#141A17] transition-colors hover:text-[#1B4D3E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#1B4D3E]" aria-hidden="true" />
              <span className="truncate">{AUTHOR_PROFILE.email}</span>
            </a>
            <button
              type="button"
              onClick={() => handleCopy(AUTHOR_PROFILE.email, 'email')}
              aria-label="Copy email address"
              className="inline-flex min-h-9 min-w-9 shrink-0 items-center justify-center rounded-md px-2 text-xs font-medium text-[#57605C] transition-colors hover:bg-[#E7ECE9] hover:text-[#141A17] focus-visible:outline-2 focus-visible:outline-[#1B4D3E]"
            >
              {copiedField === 'email' ? (
                <span className="inline-flex items-center gap-1 text-[#1B4D3E]">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </span>
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>

          <a
            href={AUTHOR_PROFILE.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[50px] items-center justify-between gap-2 rounded-lg border border-[#1B4D3E]/25 bg-[#1B4D3E] px-4 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#13382D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
          >
            <span className="whitespace-nowrap">Connect on Facebook</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
