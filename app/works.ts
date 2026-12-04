import { HOME_IMAGES } from "./images";
import type { SelectedWork } from "./components/SelectedWorksModal";

export const WORKS = {
  registration: {
    title: "UT Registration Plus",
    tagline: "Stay on top of registration",
    description:
      "UT Registration Plus is a chrome extension tool for streamlining students\u2019 registration process. We help students try out class schedules before registration without repeatedly adding and removing the same classes.",
    status: "New Release",
    tryItOutHref: "https://chromewebstore.google.com/detail/ut-registration-plus/hboadpjkoaieogjimneceaahlppnipaa?hl=en",
    githubHref: "https://github.com/Longhorn-Developers/UT-Registration-Plus",
    figmaHref: "https://www.figma.com/design/8tsCay2FRqctrdcZ3r9Ahw/UT-Registration-Plus-Design?node-id=324-387&t=SzmuOMf6wSvOQNXS-1",
    screenshots: [
      { src: HOME_IMAGES.registrationBrowser, alt: "UT Registration Plus browser schedule", fit: "cover" },
      { src: HOME_IMAGES.registrationExtension, alt: "UT Registration Plus Chrome extension", fit: "cover" },
    ],
    card: {
      span: "xl:col-span-7",
      background: "#e5e4dc",
      grid: "#c9c8c0",
    },
  },
  mobilize: {
    title: "Mobilize UT",
    tagline: "Accessibility, made easy",
    description:
      "A mobile app that helps students navigate campus accessibility, from routes to building entrances.",
    status: "New Release",
    tryItOutHref: "#",
    githubHref: "https://github.com/Longhorn-Developers/Mobilize",
    figmaHref: "https://www.figma.com/design/oag1eTc3r6LbqlK6VdIUlg/Mobilize-Design?node-id=8033-21581&t=SzmuOMf6wSvOQNXS-1",
    screenshots: [
      { src: HOME_IMAGES.mobilizePreview, alt: "Mobilize UT product preview", fit: "contain" },
      { src: HOME_IMAGES.mobilizePhone, alt: "Mobilize UT mobile app preview", fit: "contain" },
      { src: HOME_IMAGES.mobilizeIcon, alt: "Mobilize UT icon", fit: "contain" },
    ],
    card: {
      span: "xl:col-span-5",
      background: "#f8971f",
      grid: "#d98010",
      badgeDot: "#579d43",
    },
  },
  bevo: {
    title: "Pet Bevo",
    tagline: "Lock in with Bevo",
    description:
      "A focus companion that keeps you on task with Bevo by your side. Currently in beta.",
    status: "In Beta",
    tryItOutHref: "#",
    githubHref: "https://github.com/Longhorn-Developers/Pet-Bevo",
    screenshots: [
      { src: HOME_IMAGES.bevoIllustration, alt: "Pet Bevo illustration", fit: "contain" },
    ],
    card: {
      span: "xl:col-span-5",
      background: "#579d43",
      grid: "#488a37",
      badgeDot: "var(--color-ut-orange)",
    },
  },
  loop: {
    title: "Longhorn Loop",
    tagline: "Stay in the loop",
    description:
      "A mobile app that keeps you up to date with what is happening around campus.",
    tryItOutHref: "#",
    githubHref: "https://github.com/Longhorn-Developers/Longhorn-Loop",
    figmaHref: "https://www.figma.com/design/XQZyJCvQxoyyzdQSlAVvpn/LOOP-Design?node-id=910-1263&t=SzmuOMf6wSvOQNXS-1",
    screenshots: [
      { src: HOME_IMAGES.longhornLoopPhone, alt: "Longhorn Loop mobile app", fit: "contain" },
      { src: HOME_IMAGES.longhornLoopIcon, alt: "Longhorn Loop icon", fit: "contain" },
    ],
    card: {
      span: "xl:col-span-7",
      background: "#ffd600",
      grid: "#d6b800",
    },
  }
} satisfies Record<string, SelectedWork>;

export type WorkKey = keyof typeof WORKS;

export function isWorkKey(key: string): key is WorkKey {
  return Object.hasOwn(WORKS, key);
}
