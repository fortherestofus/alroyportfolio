/**
 * Global site constants. Anything that appears in more than one
 * place (URLs, contact details, nav structure) lives here so copy
 * changes never mean hunting through markup.
 * Source: prd/01-content.md
 */

export const SITE = {
  name: "Alroy Ndhlovu",
  url: "https://alroyndhlovu.com",
  /*
   * 53 characters. Google truncates a title around 60, and the previous
   * one ran to 86 — the four disciplines it was trying to list were cut
   * off mid-word in the one place they were supposed to be read.
   */
  title: "Alroy Ndhlovu — Marketing, Brand & Product Consultant",
  /*
   * The meta and OG description, budgeted to 160 characters because
   * that is where search results truncate. Answer-shaped on purpose
   * ("Alroy Ndhlovu is a…") so it survives being lifted out of context
   * by a search or answer engine.
   */
  description:
    "Alroy Ndhlovu is a marketing, branding, business technology and product consultant with 12+ years helping brands grow through data, design and AI.",
  /*
   * The long version, for places with no character budget: structured
   * data, llms.txt and the cover of the visual résumé. Separate from
   * `description` because a truncation limit is a property of search
   * results, not of the truth.
   *
   * It says how the software gets built, on purpose. "Engineering" and
   * "full-stack" both came out of this sentence: Alroy specifies the
   * work, picks the stack and directs the coding agents, and a word
   * that reads as "writes the code by hand" is the one claim here he
   * would have to walk back in an interview. Naming the method is also
   * the stronger line for the roles he wants.
   */
  bio: "Alroy Ndhlovu is a marketing, branding, business technology and product consultant based in South Africa, with over 12 years of experience. He works end to end across strategy, brand, paid media, content and product design, and ships his own software rather than only advising on it: he writes the specification, chooses the stack and directs coding agents such as Claude Code rather than writing the code by hand.",
  locale: "en_ZA",
  email: "hello@alroyndhlovu.com",
  phone: "+27 76 267 8936",
  phoneHref: "+27762678936",
  /*
   * Two résumés, rendered from /resume/ats/ and /resume/visual/ by
   * `npm run resume`. The ATS one is the default download because it is
   * the one that is safe everywhere: a recruiter who drops it into an
   * applicant tracking system gets a parsed record rather than a blank
   * one. The visual one is the portfolio read, offered beside it.
   */
  resume: "/alroy-ndhlovu-resume.pdf",
  resumeVisual: "/alroy-ndhlovu-resume-visual.pdf",
  /* Google Tag Manager container; it loads the GA4 tag (G-WSKDB1LYJZ). */
  gtmId: "GTM-PLNFB2P",
} as const;

export const SOCIAL = {
  linkedin: "https://www.linkedin.com/in/alroyndhlovu/",
  dribbble: "https://dribbble.com/mralroyndhlovu",
  instagram: "https://www.instagram.com/mralroyndhlovu",
  github: "https://github.com/fortherestofus",
  /*
   * A specific event, not the profile. The profile URL renders as a menu
   * of meeting types that has to be clicked through before any
   * availability shows; pointing at the event drops the reader straight
   * onto a calendar. The paid consultation is linked beneath the embed
   * rather than lost — Alroy is talking to employers and clients at the
   * same time, and the rate is a signal he wants kept.
   */
  cal: "https://cal.com/mralroyndhlovu/quick",
  calConsultation: "https://cal.com/mralroyndhlovu/consultation",
} as const;

/**
 * The six journey sections. Single source for the timeline nav, the
 * page order and each section's left column.
 *
 * `label` is the nav label, `short` the mobile pill, `heading` the h2.
 * Blurbs for 02, 03 and 06 are verbatim from 01-content.md; 01 is the
 * tightened hero line; 04 and 05 describe what the section contains.
 */
export const SECTIONS = [
  {
    id: "who",
    number: "01",
    label: "Who is Alroy",
    short: "Who",
    heading: "Who is Alroy Ndhlovu",
    blurb:
      "Thanks for stopping by. This portfolio was built to make the case for why I'd be great to work with. But for now, let's start with the basics.",
  },
  {
    id: "experience",
    lottie: "workexperience",
    number: "02",
    label: "Work experience",
    short: "Work",
    heading: "Work experience",
    blurb:
      "Twelve plus years in digital marketing, brand management, product management and e-commerce. Full-time roles, contracts and consulting for global organisations and ambitious brands.",
  },
  {
    id: "education",
    lottie: "education",
    number: "03",
    label: "Education",
    short: "Study",
    heading: "Education",
    blurb:
      "Always learning. Formal certificates and specialisations across marketing, product, design and business, with the work to back it.",
  },
  {
    id: "portfolio",
    lottie: "portfolio",
    number: "04",
    label: "Portfolio",
    short: "Portfolio",
    heading: "Portfolio",
    blurb:
      "How I've put all that education and experience to work. Start with a project, or browse everything by medium: UX/UI, web, branding, content, photography and video.",
  },
  {
    id: "products",
    lottie: "products",
    number: "05",
    label: "Products",
    short: "Products",
    heading: "Products I've built",
    blurb:
      "Four products I've built and run myself, from the first idea to the App Store, Google Play, the Chrome Web Store and one still in beta. Figures are as of 1 January 2027; each card links to how it was built.",
  },
  {
    id: "case-studies",
    lottie: "case-studies",
    number: "06",
    label: "Case studies",
    short: "Cases",
    heading: "Case studies",
    blurb:
      "Client and personal projects: the brief, what I did, the measured results and what I'd change next time.",
  },
  {
    id: "contact",
    number: "07",
    label: "Contact",
    short: "Contact",
    heading: "Contact",
    blurb:
      "I'm open to brand, marketing and product roles, full-time or contract. If you like what I do and want me on your team or project, reach out.",
  },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];
