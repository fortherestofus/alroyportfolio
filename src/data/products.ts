import type { ImageMetadata } from "astro";
import { CASE_STUDIES, studyPath } from "./case-studies";

/**
 * Products Alroy has built and shipped (section 05).
 *
 * The three sections that show work each answer a different question,
 * and the split is what keeps them from repeating each other:
 *
 * - Portfolio (04) is a quick showcase — craft artifacts by discipline.
 * - Products (05) is this: can he build? Each card is a thing with a
 *   name, a user and a stack, plus the condensed story of making it.
 * - Case studies (06) is client work, judged on what it returned to the
 *   business.
 *
 * So a product appears here and nowhere else. Its long-form build story
 * lives at /products/<slug>/ and is reached from this card, rather than
 * taking a second card in section 06 and reading as two projects.
 *
 * Taglines and descriptions are taken verbatim, or lightly tightened,
 * from lib/apps.ts in the fortherestofus studio repo, which is the
 * source of truth for how these are positioned.
 */
const files = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/products/*.{png,jpg,jpeg,webp,avif}",
  { eager: true },
);

const byFilename = new Map<string, ImageMetadata>();
for (const [path, module] of Object.entries(files)) {
  const filename = path.split("/").pop();
  if (filename) byFilename.set(filename, module.default);
}

export function productImage(filename?: string): ImageMetadata | null {
  if (!filename) return null;
  return byFilename.get(filename) ?? null;
}

export interface ProductShot {
  image: string;
  alt: string;
}

/**
 * The condensed build story, in the order a reader needs it: what was
 * wrong, what was done about it, and the thing that shows it worked.
 *
 * Three short entries and no more. This is a card — the full version is
 * the page it links to, and a card that tries to be the page is just a
 * page nobody scrolls. Every figure here is quoted from that page
 * rather than written fresh, so the two can never disagree.
 */
export interface ProductStory {
  problem: string;
  approach: string;
  result: string;
}

export interface Product {
  name: string;
  category: string;
  tagline: string;
  description: string;
  /** Shipping state, shown on the card. */
  status: string;
  /**
   * One measured line for the card, from the same sources as
   * `story.result` (which the product page carries in full).
   */
  proof: string;
  platform: string;
  /**
   * What it is actually built with, read off each repo's package.json
   * or manifest rather than recalled. Kept to the choices that say
   * something — the framework, the data layer, the hard parts — not
   * every transitive dependency. The last entry is the dev tooling,
   * because how these get built this fast is part of the point.
   */
  stack: string[];
  /**
   * The frame the screenshots are shown in, which has to match the
   * thing they are pictures of. A browser-extension popup is not a
   * phone: forcing one into a handset-shaped frame crops a third of it
   * away.
   */
  shape: "phone" | "panel" | "screen";
  /** The problem, the approach and the proof. See ProductStory. */
  story: ProductStory;
  /** Slug of the matching build story, where one exists. */
  caseStudy?: string;
  /**
   * Where to go and get it, once there is somewhere to go. Only set for
   * products that have actually shipped — a link is the difference
   * between a portfolio of concepts and a portfolio of things people
   * can install.
   */
  link?: { url: string; label: string };
  shots: ProductShot[];
}

/**
 * A product keeps its `caseStudy` slug whether or not the page has been
 * written yet, because the slug is correct either way. The link only
 * renders once a page actually exists — pointing at a 404 is worse than
 * not mentioning it. Asking CASE_STUDIES directly rather than keeping a
 * manual flag means a new study wires itself up when it lands.
 */
export function hasCaseStudyPage(slug?: string): boolean {
  return slug !== undefined && CASE_STUDIES.some((study) => study.slug === slug);
}

/**
 * The URL of a product's build story, or null when it has none written.
 *
 * Asks `studyPath` rather than composing the path here, so a card, the
 * page it points at and the llms.txt line are all reading the same
 * rule — and moving a study between sections stays a one-word change.
 */
export function caseStudyLink(slug?: string): string | null {
  const study = slug ? CASE_STUDIES.find((entry) => entry.slug === slug) : undefined;
  return study ? studyPath(study) : null;
}

export const PRODUCTS: Product[] = [
  {
    name: "InSpiritInTruth",
    category: "Faith & Devotion",
    tagline: "Take your faith into your own hands.",
    description:
      "A devotional app that writes a devotional for what you're going through, alongside the daily readings and the full Bible. There's no feed and no ads.",
    status: "Live",
    proof: "81% of 94 readers used it · 110 devotionals finished",
    platform: "iOS and Android",
    link: {
      url: "https://apps.apple.com/app/inspiritintruth-devotional/id6795657774",
      label: "Download on the App Store",
    },
    stack: [
      "React Native",
      "Expo 57",
      "TypeScript",
      "Expo Router",
      "NativeWind",
      "Supabase",
      "TanStack Query",
      "Reanimated + Skia",
      "RevenueCat",
      "Claude Code",
    ],
    shape: "phone",
    story: {
      problem:
        "The devotional has not changed in generations: one text, written for everyone. The communal side of faith is well served. The personal side gets a template.",
      approach:
        "Share what you're carrying and get a devotional rooted in scripture, fact-checked before you read it. The home screen learns the themes you return to.",
      /* Supabase and App Store Connect. As of 9 Dec 2026. */
      result:
        "94 readers since May, 77 of them after the App Store launch on 27 August 2026. 76 of the 94 used it, and 110 devotionals were finished. 117 were written for 39 readers, none of them failing. 5.0 from five ratings, and the first paying subscriber.",
    },
    caseStudy: "inspiritintruth",
    shots: [
      {
        image: "isit-home.png",
        alt: "InSpiritInTruth home screen with the week's devotional and the verse of the day.",
      },
      {
        image: "isit-personalise.png",
        alt: "The personalisation step, asking what you are walking through, with mood options below.",
      },
      {
        image: "isit-devotionals.png",
        alt: "The devotionals tab, with the option to have one written for you.",
      },
      {
        image: "isit-discover.png",
        alt: "Discover, browsing devotionals by theme from Faith to Gratitude.",
      },
      {
        image: "isit-bible.png",
        alt: "The in-app Bible with a highlighted verse and the note and save controls.",
      },
      {
        image: "isit-profile.png",
        alt: "Profile screen showing a four day reading streak and totals.",
      },
    ],
  },
  {
    name: "tapa.",
    category: "Food & Cooking",
    tagline: "What can I cook with this?",
    description:
      "Type, say or photograph what's in your kitchen and get a recipe back that fits your diet.",
    status: "Live",
    proof: "220 accounts · 101 joined in the first 9 days of December",
    platform: "iOS and Android",
    link: {
      url: "https://apps.apple.com/app/tapa-cook-what-you-have/id6795631556",
      label: "Download on the App Store",
    },
    stack: [
      "React Native",
      "Expo 57",
      "TypeScript",
      "NativeWind",
      "Supabase",
      "SQLite offline cache",
      "Zustand",
      "Vision + voice input",
      "RevenueCat",
      "Claude Code",
    ],
    shape: "phone",
    story: {
      problem:
        "Deciding what to eat is the daily tax on being an adult. Recipe sites answer it with fifty results.",
      approach:
        "Cook with what you have. Type, talk or snap the fridge; dietary choices are set once and enforced every time.",
      /* Supabase, PostHog and Google Play. As of 9 Dec 2026. */
      result:
        "220 accounts, 215 of them after the 8 September Google Play launch, with no paid spend. Sign-ups went 19 in September, 28 in October, 67 in November, then 101 in the first nine days of December. 258 recipes were generated by 75 accounts. First paying subscriber.",
    },
    caseStudy: "tapa",
    shots: [
      { image: "tapa-home.jpg", alt: "tapa. home screen with the day's recipe suggestion." },
      {
        image: "tapa-generate.jpg",
        alt: "Entering the ingredients you have on hand to generate a recipe.",
      },
      { image: "tapa-recipe.jpg", alt: "A generated recipe with ingredients and method." },
      { image: "tapa-cooking.jpg", alt: "Cooking mode, stepping through the method." },
    ],
  },
  {
    name: "CaughtSlipping",
    category: "Focus & Productivity",
    tagline: "The browser extension that calls you out.",
    description:
      "A Chrome extension that tracks where your browsing time goes, calls out procrastination and warns you when you're overworking. All data stays on your device.",
    status: "Live",
    proof: "Live since August 2026 · nothing leaves your browser",
    platform: "Chrome extension",
    link: {
      url: "https://chromewebstore.google.com/detail/ncepfdipljmhbhehjegfemndcgaclnlg",
      label: "Get it on the Chrome Web Store",
    },
    stack: [
      "Manifest V3",
      "Vanilla JS, no framework",
      "Service worker",
      "declarativeNetRequest",
      "Offscreen documents",
      "chrome.storage, local only",
      "Chart.js",
      "Claude Code",
    ],
    shape: "panel",
    story: {
      problem:
        "Screen-time tools live on the phone and only nag the distracted. The browser is where work and distraction both happen, and nobody warns the overworked.",
      approach:
        "Hold both accountable: track where the hours go and call you out, then flip to Caught Grinding when productive turns into overworking.",
      /* Chrome Web Store developer dashboard. As of 9 Dec 2026. */
      result:
        "No account, no server, no telemetry: every hour it tracks stays in chrome.storage. Four months after the August 2026 launch, four people use it weekly, and all four keep it enabled.",
    },
    caseStudy: "caughtslipping",
    shots: [
      {
        image: "caught-today.jpg",
        alt: "CaughtSlipping's daily verdict, with a shame meter and a per-site breakdown.",
      },
      {
        image: "caught-focus.jpg",
        alt: "The focus view reporting 80 percent productive for the day.",
      },
      {
        image: "caught-work.jpg",
        alt: "Work mode showing hours focused against a balance check.",
      },
      { image: "caught-sites.jpg", alt: "The full list of sites visited during work mode." },
    ],
  },
  {
    name: "Hakkan",
    category: "Content Research & Development",
    tagline: "Worth listening to.",
    description:
      "A research and writing assistant. It gathers what people are saying about a topic into a cited report, then helps you write from it in your own voice.",
    status: "Beta",
    proof: "Human sources in citations up from 29% to 57%",
    platform: "Web",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind v4",
      "Supabase",
      "Vercel AI SDK",
      "Claude + Grok",
      "Paddle",
      "Recharts",
      "Sentry",
      "Claude Code",
    ],
    shape: "screen",
    story: {
      problem:
        "“Slop” made Oxford's 2024 Word of the Year shortlist: fluent AI content that knows nothing. Writing tools that start from a blank page produce it by design.",
      approach:
        "Research before writing: a cited report as the source of truth, your own voice to write from it, and a trends module to stay current.",
      result:
        "Rebuilding the evidence filter took real human voices from 29% of citations to 57%. Anything the model inferred is flagged, not hidden.",
    },
    caseStudy: "hakkan",
    shots: [
      {
        image: "hakkan-report.jpg",
        alt: "Hakkan research report showing themes and a sentiment split.",
      },
      {
        image: "hakkan-research.jpg",
        alt: "Hakkan gathering the conversation across social platforms and the open web.",
      },
      {
        image: "hakkan-personas.jpg",
        alt: "Hakkan persona view, grouping the voices found in the research.",
      },
      {
        image: "hakkan-visual-report.jpg",
        alt: "Hakkan visual report, charting where the evidence and the sentiment diverge.",
      },
    ],
  },
];
