import { useState } from 'react';
import { Expand, Mountain } from 'lucide-react';
import type { BlogFigure } from '../data/blogContent';

interface EditorialFigureProps {
  figure: BlogFigure;
  onSelect: (figure: BlogFigure) => void;
  priority?: boolean;
  compact?: boolean;
}

export function EditorialFigure({
  figure,
  onSelect,
  priority = false,
  compact = false,
}: EditorialFigureProps) {
  const [hasError, setHasError] = useState(false);

  const aspectClass =
    figure.aspectRatio === '16:9'
      ? 'aspect-[16/9]'
      : figure.aspectRatio === '3:4'
        ? 'aspect-[3/4]'
        : 'aspect-[4/3]';

  return (
    <figure className={compact ? 'group' : 'group my-8'}>
      <button
        type="button"
        onClick={() => onSelect(figure)}
        aria-label={`View larger photograph: ${figure.figNumber} — ${figure.caption}`}
        className={`relative block w-full overflow-hidden rounded-xl border border-[#E2E6E3] bg-[#EFF2F0] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4D3E] ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={figure.src}
            alt={figure.alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setHasError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EFF2F0] via-[#E4EAE6] to-[#D8E1DC] p-6 text-center">
            <Mountain className="h-8 w-8 text-[#1B4D3E]/70" aria-hidden="true" />
            <div className="max-w-sm">
              <p className="font-serif text-base font-medium text-[#141A17]">{figure.figNumber}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#57605C]">{figure.locationNote}</p>
            </div>
          </div>
        )}

        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-[#141A17]/75 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <Expand className="h-3.5 w-3.5" />
          <span>View photo</span>
        </span>
      </button>

      <figcaption className="mt-2.5 flex flex-col gap-1 text-[13px] leading-relaxed text-[#57605C]">
        <span>
          <span className="font-medium text-[#141A17]">{figure.figNumber}</span>
          <span className="mx-1.5 text-[#B8C0BC]" aria-hidden="true">
            —
          </span>
          {figure.caption}
        </span>
      </figcaption>
    </figure>
  );
}
