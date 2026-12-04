"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { HOME_IMAGES } from "../images";
import { WORKS, type WorkKey } from "../works";
import Reveal from "./Reveal";
import type { SelectedWork } from "./SelectedWorksModal";

function StatusBadge({
  label,
  dot,
  className,
}: Readonly<{ label: string; dot: string; className: string }>) {
  return (
    <span
      className={`absolute flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs text-charcoal shadow ${className}`}
    >
      <span aria-hidden className="size-2 rounded-full" style={{ background: dot }} />
      {label}
    </span>
  );
}

/**
 * Hand-designed artwork per work. A work without an entry here still gets a
 * card: it falls back to its first screenshot (see `FallbackArt`).
 */
const ART: Record<string, { art: ReactNode; frame: string }> = {
  registration: {
    frame: "relative aspect-[1.82/1] overflow-hidden rounded-lg",
    art: (
      <>
        <Image
          loading="eager"
          src={HOME_IMAGES.registrationBrowser}
          alt="UT Registration Plus browser schedule"
          width={760}
          height={470}
          className="absolute bottom-0 left-1/2 w-[88%] -translate-x-1/2 rounded-t-[8px] object-contain xl:w-[85%]"
        />
        <Image
          loading="eager"
          src={HOME_IMAGES.registrationExtension}
          alt="UT Registration Plus Chrome extension"
          width={1720}
          height={2200}
          className="absolute bottom-[-33%] sm:bottom-[-24%] md:bottom-[-24%] left-[5%] z-10 w-[38%] rounded-t-[7px] object-contain shadow-[0_8px_18px_rgba(51,63,72,0.22)] sm:w-[34%] xl:bottom-[-21%] xl:w-[32%]"
        />
      </>
    ),
  },
  mobilize: {
    frame: "relative min-h-[380px] flex-1 overflow-hidden rounded-lg xl:min-h-[420px]",
    art: (
      <div className="absolute inset-0 grid grid-cols-2 items-center gap-4 pl-[5%]">
        <div className="flex translate-y-[0%] sm:translate-y-[-20%] flex-col items-end text-center text-white">
          <Image
            loading="eager"
            src={HOME_IMAGES.mobilizeIcon}
            alt=""
            width={142}
            height={142}
            className="mb-2 w-[86%] max-w-[180px]"
          />
          <span className="w-[86%] max-w-[180px] whitespace-nowrap text-sm font-semibold sm:text-base translate-y-[-20px]">
            Mobilize UT
          </span>
        </div>
        <div className="flex h-full items-end justify-end">
          <Image
            loading="eager"
            src={HOME_IMAGES.mobilizePhone}
            alt="Mobilize UT mobile app preview"
            width={141}
            height={327}
            className="h-full w-auto max-w-full object-contain object-bottom top-5 relative"
          />
        </div>
      </div>
    ),
  },
  bevo: {
    frame: "relative h-[230px] overflow-hidden rounded-lg",
    art: (
      <Image
        loading="eager"
        src={HOME_IMAGES.bevoIllustration}
        alt="Bevo illustration"
        width={354}
        height={122}
        className="absolute bottom-0 left-1/2 w-[55%] -translate-x-1/2 flex justify-center"
      />
    ),
  },
  loop: {
    frame: "relative h-[230px] overflow-hidden rounded-lg",
    art: (
      <>
        <Image
          loading="eager"
          src={HOME_IMAGES.longhornLoopIcon}
          alt=""
          width={406}
          height={512}
          className="absolute bottom-[18%] left-[11%] h-[48%] w-[10%] object-contain"
        />
        <p className="absolute bottom-[8%] left-[9%] text-base font-medium text-burnt-orange">
          Longhorn Loop
        </p>
        <Image
          loading="eager"
          src={HOME_IMAGES.longhornLoopPhone}
          alt="Longhorn Loop mobile app"
          width={441}
          height={332}
          className="absolute right-[2%] bottom-[-10%] w-[55%] object-contain xl:right-[9%]"
        />
      </>
    ),
  },
};

/** Badge position differs per card to match the original design. */
const BADGE_POSITION: Record<string, string> = {
  mobilize: "bottom-[8%] right-[4%] z-20",
};
const DEFAULT_BADGE_POSITION = "bottom-2 right-3";

function FallbackArt({ workKey }: Readonly<{ workKey: WorkKey }>) {
  const shot = (WORKS[workKey] as SelectedWork).screenshots?.[0];
  if (!shot) return null;
  return (
    <Image
      src={shot.src}
      alt={shot.alt}
      fill
      sizes="(min-width: 1280px) 50vw, 100vw"
      className="object-contain p-4"
    />
  );
}

export default function WorkCard({
  workKey,
  index,
}: Readonly<{ workKey: WorkKey; index: number }>) {
  const router = useRouter();
  const work: SelectedWork = WORKS[workKey];
  const card = work.card ?? {
    span: "xl:col-span-6",
    background: "#e5e4dc",
    grid: "#c9c8c0",
  };
  const art = ART[workKey];
  const href = `/projects/${workKey}`;
  const isMobilize = workKey === "mobilize";

  return (
    <Reveal
      as="li"
      onClick={() => router.push(href, { scroll: false })}
      delay={index * 0.08}
      className={`relative rounded-xl bg-[#f6f5f2] p-3 ${card.span} cursor-pointer hover:-translate-y-3 [transition-property:translate] duration-300 [backface-visibility:hidden] ${isMobilize ? "flex flex-col" : ""}`}
    >
      <div className="mb-3 pr-12">
        <h3 className="text-xl font-semibold leading-tight">{work.title}</h3>
        <p className="mt-1 text-base leading-tight text-charcoal/80">{work.tagline}</p>
      </div>
      {/* Click bubbles to the card's onClick, which opens the modal. */}
      <button
        type="button"
        aria-label={`View ${work.title}`}
        className="absolute right-3 top-3 flex h-7 w-7 cursor-pointer items-center justify-center rounded-[4px] bg-charcoal text-base text-white transition-colors duration-200 hover:bg-burnt-orange"
      >
        ↗
      </button>
      <div
        className={art?.frame ?? "relative h-[230px] overflow-hidden rounded-lg"}
        style={{
          backgroundColor: card.background,
          backgroundImage: `linear-gradient(to right, ${card.grid} 1px, transparent 1px), linear-gradient(to bottom, ${card.grid} 1px, transparent 1px)`,
          backgroundSize: "44px 44px",
        }}
      >
        {art ? art.art : <FallbackArt workKey={workKey} />}
        {card.badgeDot && work.status && (
          <StatusBadge
            label={work.status}
            dot={card.badgeDot}
            className={BADGE_POSITION[workKey] ?? DEFAULT_BADGE_POSITION}
          />
        )}
      </div>
    </Reveal>
  );
}
