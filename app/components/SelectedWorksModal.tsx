"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { GitHubIcon } from "./SocialIcons";

export interface SelectedWork {
  title: string;
  tagline: string;
  /** Overview paragraph. */
  description: string;
  /** Badge shown top-right, e.g. "New Release". */
  status?: string;
  tryItOutHref?: string;
  githubHref?: string;
  figmaHref?: string;
  /** Up to three screenshots; the grid layout adapts to the count. */
  screenshots?: ReadonlyArray<Screenshot>;
  /** How the work's card looks on the home page. */
  card?: {
    /** Grid column span, e.g. "xl:col-span-7". */
    span: string;
    /** Card art background color. */
    background: string;
    /** Color of the grid lines over the background. */
    grid: string;
    /** Show the status as a badge on the card, with this dot color. */
    badgeDot?: string;
  };
}

export interface Screenshot {
  src: string;
  alt: string;
  /** "cover" fills the tile; "contain" (default) shows the whole image. */
  fit?: "cover" | "contain";
}

function FigmaIcon({ className }: Readonly<{ className?: string }>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M8 2h4a4 4 0 0 1 0 8H8zM8 10h4a4 4 0 0 1 0 8 4 4 0 0 1-4-4zM8 2a4 4 0 0 0 0 8M8 10a4 4 0 0 0 0 8M8 18a4 4 0 1 0 4 4v-4z" />
    </svg>
  );
}

function ShotTile({
  shot,
  className,
}: Readonly<{ shot: Screenshot; className: string }>) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-xl bg-[#f5f5f5] text-sm text-charcoal/70 ${className}`}
    >
      <Image
        src={shot.src}
        alt={shot.alt}
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        className={shot.fit === "cover" ? "object-cover object-top" : "object-contain p-4"}
      />
    </div>
  );
}

/** Details for a single work; pass to `openModal(...)`. */
export function SelectedWorkDetails({ work }: Readonly<{ work: SelectedWork }>) {
  const shots = (work.screenshots ?? []).slice(0, 3);
  const iconLink = "text-charcoal transition-colors hover:text-burnt-orange";

  return (
    <div className="px-5 pb-10 pt-20 sm:px-10 md:px-12 md:pt-24">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3
            id="selected-work-title"
            className="font-display text-[34px] uppercase leading-none tracking-[0.01em] sm:text-[46px]"
          >
            {work.title}
          </h3>
          <p className="mt-4 text-lg text-charcoal sm:text-xl">{work.tagline}</p>
        </div>
        {work.status && (
          <span className="shrink-0 border border-black px-3.5 py-1.5 text-sm font-medium">
            {work.status}
          </span>
        )}
      </div>

      {work.tryItOutHref && (
        <a
          href={work.tryItOutHref}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-[4px] bg-charcoal px-5 py-2.5 text-base text-white transition-colors hover:bg-burnt-orange"
        >
          Try it out <span aria-hidden>↗</span>
        </a>
      )}

      {(work.githubHref || work.figmaHref) && (
        <div className="mt-6 flex items-center gap-4">
          {work.githubHref && (
            <a
              href={work.githubHref}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className={iconLink}
            >
              <GitHubIcon className="size-6" />
            </a>
          )}
          {work.figmaHref && (
            <a
              href={work.figmaHref}
              target="_blank"
              rel="noreferrer"
              aria-label="Figma"
              className={iconLink}
            >
              <FigmaIcon className="size-6" />
            </a>
          )}
        </div>
      )}

      <hr className="my-8 border-charcoal/15" />

      <h4 className="text-[28px] font-medium tracking-tight">Overview</h4>
      <p className="mt-2 max-w-xl text-lg leading-snug">{work.description}</p>

      {shots.length > 0 && (
        <div
          className={`mt-7 grid gap-4 ${shots.length > 1 ? "md:grid-cols-2" : ""}`}
        >
          {shots.map((shot, i) => {
            let size = "min-h-52";
            if (shots.length === 1) size = "min-h-72 md:min-h-[420px]";
            else if (shots.length === 2) size = "min-h-64 md:min-h-[360px]";
            else if (i === 0) size = "min-h-64 md:row-span-2 md:min-h-[460px]";
            return <ShotTile key={shot.src} shot={shot} className={size} />;
          })}
        </div>
      )}
    </div>
  );
}

/**
 * Bottom sheet shown by the intercepting route `@modal/(.)projects/[slug]`.
 * Closing animates the sheet down, then goes back in history.
 */
export default function SelectedWorksModal({ children }: Readonly<{ children: ReactNode }>) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(true);
  const pathname = usePathname();
  const closeModal = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  return (
    <AnimatePresence onExitComplete={() => router.back()}>
      {isOpen && (
        <motion.div
          key="selected-works-modal"
          className="fixed inset-0 z-50 flex items-end justify-center"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 1 }}
        >
          <motion.button
            type="button"
            aria-label="Close"
            onClick={closeModal}
            className="absolute inset-0 cursor-default bg-charcoal/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="selected-work-title"
            className="relative max-h-[88vh] w-full max-w-[1260px] overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:w-[92%]"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 300 }}
          >
            <a
              href={pathname}
              target="_blank"
              rel="noreferrer"
              aria-label="Open in new tab"
              className="absolute right-14 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-[4px] bg-charcoal text-base text-white transition-colors hover:bg-burnt-orange"
            >
              ↗
            </a>
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] bg-charcoal text-base text-white transition-colors hover:bg-burnt-orange"
            >
              ✕
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
