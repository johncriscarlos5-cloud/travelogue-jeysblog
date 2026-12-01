import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { BlogFigure } from '../data/blogContent';

interface LightboxModalProps {
  figure: BlogFigure | null;
  figures: BlogFigure[];
  onClose: () => void;
  onSelect: (figure: BlogFigure) => void;
}

export function LightboxModal({ figure, figures, onClose, onSelect }: LightboxModalProps) {
  useEffect(() => {
    if (!figure) return;

    const currentIndex = figures.findIndex((item) => item.id === figure.id);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && figures.length > 1) {
        const nextIndex = (currentIndex + 1) % figures.length;
        onSelect(figures[nextIndex]);
      } else if (event.key === 'ArrowLeft' && figures.length > 1) {
        const prevIndex = (currentIndex - 1 + figures.length) % figures.length;
        onSelect(figures[prevIndex]);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [figure, figures, onClose, onSelect]);

  if (!figure) return null;

  const currentIndex = figures.findIndex((item) => item.id === figure.id);
  const prevFigure = figures[(currentIndex - 1 + figures.length) % figures.length];
  const nextFigure = figures[(currentIndex + 1) % figures.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${figure.figNumber}: ${figure.caption}`}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0F1412]/95 p-4 text-white backdrop-blur-xs sm:p-8"
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between gap-4"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center gap-2 text-xs text-white/75 tabular-nums">
          <span className="font-medium text-white">{figure.figNumber}</span>
          <span aria-hidden="true">·</span>
          <span>
            {currentIndex + 1} / {figures.length}
          </span>
          <span className="hidden sm:inline" aria-hidden="true">
            ·
          </span>
          <span className="hidden text-white/70 sm:inline">{figure.locationNote}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex min-h-10 min-w-10 items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
          <span>Close</span>
        </button>
      </div>

      <div
        className="relative mx-auto my-4 flex max-h-[75vh] w-full max-w-5xl items-center justify-center"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onSelect(prevFigure)}
          aria-label="Previous photograph"
          className="mr-2 hidden min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition-colors duration-150 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white sm:inline-flex"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <img
          src={figure.src}
          alt={figure.alt}
          referrerPolicy="no-referrer"
          className="max-h-[72vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
        />

        <button
          type="button"
          onClick={() => onSelect(nextFigure)}
          aria-label="Next photograph"
          className="ml-2 hidden min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition-colors duration-150 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white sm:inline-flex"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div
        className="mx-auto flex w-full max-w-3xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left"
        onClick={(event) => event.stopPropagation()}
      >
        <p className="text-sm leading-relaxed text-white/85">{figure.caption}</p>
        <div className="flex items-center gap-2 sm:hidden">
          <button
            type="button"
            onClick={() => onSelect(prevFigure)}
            className="min-h-11 rounded-lg border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium text-white"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => onSelect(nextFigure)}
            className="min-h-11 rounded-lg border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium text-white"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
