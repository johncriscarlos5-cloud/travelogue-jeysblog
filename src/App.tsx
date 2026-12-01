import { useEffect, useState } from 'react';
import { ArrowUp, Check, Share2 } from 'lucide-react';
import { AuthorContactSection } from './components/AuthorContactSection';
import { EditorialFigure } from './components/EditorialFigure';
import { LightboxModal } from './components/LightboxModal';
import {
  AUTHOR_PROFILE,
  BLOG_METADATA,
  FIELD_NOTES,
  GALLERY_FIGURES,
  HERO_FIGURE,
  TRAIL_VIDEO,
  TRAVELOGUE_PARAGRAPHS,
  type BlogFigure,
} from './data/blogContent';

const ALL_FIGURES: BlogFigure[] = [HERO_FIGURE, ...GALLERY_FIGURES];

export default function App() {
  const [activeFigure, setActiveFigure] = useState<BlogFigure | null>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: BLOG_METADATA.title,
          text: BLOG_METADATA.subtitle,
          url,
        });
        return;
      } catch {
        // User cancelled or native share unavailable
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setCopiedLink(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-screen bg-[#F8F9F8] text-[#141A17]">
      {/* Reading progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-40 h-[2px] bg-[#E2E6E3]/60"
      >
        <div
          className="h-full bg-[#1B4D3E] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Simple 3-zone top bar */}
      <header className="border-b border-[#E2E6E3] bg-[#F8F9F8]">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-8 px-5 py-4 sm:px-8">
          <a
            href="#top"
            className="font-serif text-lg font-semibold tracking-tight text-[#141A17] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4D3E]"
          >
            {BLOG_METADATA.publicationName}
          </a>

          <nav
            aria-label="Blog sections"
            className="hidden items-center gap-7 text-sm font-medium text-[#464F4B] md:flex"
          >
            <a
              href="#story"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#141A17] hover:underline hover:underline-offset-4"
            >
              Story
            </a>
            <a
              href="#trail-video"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#141A17] hover:underline hover:underline-offset-4"
            >
              Trail Clip
            </a>
            <a
              href="#gallery"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#141A17] hover:underline hover:underline-offset-4"
            >
              Photos
            </a>
            <a
              href="#author"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#141A17] hover:underline hover:underline-offset-4"
            >
              Author
            </a>
          </nav>

          <a
            href="#author"
            className="inline-flex min-h-10 items-center justify-center rounded-lg bg-[#1B4D3E] px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#13382D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
          >
            Contact
          </a>
        </div>
      </header>

      <main className="pb-20">
        <article className="mx-auto max-w-4xl px-5 pt-10 sm:px-8 sm:pt-14">
          {/* Article Title & Metadata */}
          <header>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#57605C]">
              <span>{BLOG_METADATA.location}</span>
              <span aria-hidden="true">·</span>
              <span>{BLOG_METADATA.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{BLOG_METADATA.readTime}</span>
            </div>

            <h1 className="mt-4 font-serif text-[clamp(2.15rem,4.3vw,3.45rem)] font-semibold leading-[1.12] tracking-tight text-balance text-[#141A17]">
              {BLOG_METADATA.title}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#464F4B] sm:text-lg">
              {BLOG_METADATA.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E6E3] pt-5">
              <div className="flex items-center gap-2 text-sm text-[#464F4B]">
                <span>By</span>
                <a
                  href="#author"
                  className="font-semibold text-[#141A17] underline decoration-[#B8C0BC] underline-offset-4 transition-colors hover:text-[#1B4D3E] hover:decoration-[#1B4D3E]"
                >
                  {AUTHOR_PROFILE.name}
                </a>
                <span aria-hidden="true" className="text-[#B8C0BC]">
                  ·
                </span>
                <span className="text-[#57605C]">{AUTHOR_PROFILE.location}</span>
              </div>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#E2E6E3] bg-white px-3.5 py-2 text-xs font-medium text-[#141A17] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#EFF2F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
              >
                {copiedLink ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#1B4D3E]" aria-hidden="true" />
                    <span className="text-[#1B4D3E]">Link copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5 text-[#57605C]" aria-hidden="true" />
                    <span>Share story</span>
                  </>
                )}
              </button>
            </div>
          </header>

          {/* Hero Photograph */}
          <EditorialFigure figure={HERO_FIGURE} onSelect={setActiveFigure} priority />

          {/* Clean single-column reading experience */}
          <div id="story" className="mx-auto max-w-[66ch] scroll-mt-10">
            {/* Field Notes Summary */}
            <dl className="mb-10 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-[#E2E6E3] py-5 sm:grid-cols-4">
              {FIELD_NOTES.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs font-medium text-[#57605C]">{item.label}</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#141A17]">{item.value}</dd>
                </div>
              ))}
            </dl>

            {/* Paragraph 1: Verbatim */}
            <section className="space-y-4">
              <h2 className="font-serif text-xl font-semibold tracking-tight text-[#141A17] sm:text-2xl">
                01. {TRAVELOGUE_PARAGRAPHS[0].heading}
              </h2>
              <p className="text-[16.5px] leading-[1.85] text-[#222925] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-[0.88] first-letter:text-[#1B4D3E]">
                {TRAVELOGUE_PARAGRAPHS[0].text}
              </p>
            </section>

            {/* Embedded Trail Video */}
            <figure id="trail-video" className="my-10 scroll-mt-10">
              <div className="overflow-hidden rounded-xl border border-[#E2E6E3] bg-[#141A17]">
                <video
                  src={TRAIL_VIDEO.src}
                  poster={TRAIL_VIDEO.poster}
                  controls
                  playsInline
                  preload="metadata"
                  className="aspect-video w-full object-cover"
                >
                  Your browser does not support embedded video playback.
                </video>
              </div>
              <figcaption className="mt-2.5 flex flex-col gap-1 border-b border-[#E2E6E3] pb-3 text-[13px] leading-relaxed text-[#57605C] sm:flex-row sm:items-baseline sm:justify-between">
                <span>{TRAIL_VIDEO.caption}</span>
                <span className="shrink-0 text-xs text-[#6B7570]">{TRAIL_VIDEO.locationNote}</span>
              </figcaption>
            </figure>

            {/* Paragraph 2: Verbatim */}
            <section className="space-y-4">
              <h2 className="font-serif text-xl font-semibold tracking-tight text-[#141A17] sm:text-2xl">
                02. {TRAVELOGUE_PARAGRAPHS[1].heading}
              </h2>
              <p className="text-[16.5px] leading-[1.85] text-[#222925]">
                {TRAVELOGUE_PARAGRAPHS[1].text}
              </p>
            </section>

            {/* Pull Quote */}
            <blockquote className="my-10 border-y border-[#E2E6E3] py-7 text-center">
              <p className="mx-auto max-w-xl font-serif text-xl italic leading-relaxed text-[#141A17] sm:text-2xl">
                “Some experiences become more meaningful because of the challenges along the way.”
              </p>
            </blockquote>

            {/* Paragraph 3: Verbatim */}
            <section className="space-y-4">
              <h2 className="font-serif text-xl font-semibold tracking-tight text-[#141A17] sm:text-2xl">
                03. {TRAVELOGUE_PARAGRAPHS[2].heading}
              </h2>
              <p className="text-[16.5px] leading-[1.85] text-[#222925]">
                {TRAVELOGUE_PARAGRAPHS[2].text}
              </p>
            </section>
          </div>

          {/* Photo Gallery from Mapanuepe Lake */}
          <section id="gallery" className="mt-14 scroll-mt-10 border-t border-[#E2E6E3] pt-10">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#141A17]">
                From the Trail & Shoreline
              </h2>
              <p className="text-xs text-[#57605C]">Click any photograph to view full size</p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {GALLERY_FIGURES.map((figure) => (
                <EditorialFigure
                  key={figure.id}
                  figure={figure}
                  onSelect={setActiveFigure}
                  compact
                />
              ))}
            </div>
          </section>

          {/* Author & Contact Card */}
          <div className="mx-auto max-w-[66ch]">
            <AuthorContactSection />
          </div>
        </article>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E2E6E3] bg-white">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-5 py-8 text-xs text-[#57605C] sm:flex-row sm:items-center sm:px-8">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-medium text-[#141A17]">
              © {new Date().getFullYear()} {AUTHOR_PROFILE.name}
            </span>
            <span aria-hidden="true">·</span>
            <span>{BLOG_METADATA.location}</span>
            <span aria-hidden="true">·</span>
            <a
              href={`tel:${AUTHOR_PROFILE.phone}`}
              className="tabular-nums transition-colors hover:text-[#141A17]"
            >
              {AUTHOR_PROFILE.phone}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${AUTHOR_PROFILE.email}`}
              className="transition-colors hover:text-[#141A17]"
            >
              {AUTHOR_PROFILE.email}
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#E2E6E3] px-3 py-1.5 text-xs font-medium text-[#141A17] whitespace-nowrap shrink-0 transition-colors hover:bg-[#EFF2F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>
      </footer>

      <LightboxModal
        figure={activeFigure}
        figures={ALL_FIGURES}
        onClose={() => setActiveFigure(null)}
        onSelect={setActiveFigure}
      />
    </div>
  );
}
