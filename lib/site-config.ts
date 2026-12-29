/** Prefix a /public asset path with the GitHub Pages base path. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export const SITE_NAME = "Felix Ogutu Odhiambo";
export const SITE_URL = "https://felixogutuodhiambo.github.io/felixodhiambo";

export const PERSON = {
  name: "Felix Ogutu Odhiambo",
  role: "Data Ecosystem Specialist, Aviation",
  location: "Nairobi, Kenya",
  email: "felixogutu889@gmail.com",
  yearsExperience: 5.5,
  positioning:
    "I turn airline data into decisions, end to end: pipelines, data quality, models and dashboards.",
  supportingCopy:
    "5.5 years across flight operations, safety, maintenance, cargo, commercial, revenue management and network planning, working with 10M+ records a year at Jambojet and 5M+ at Astral Aviation.",
} as const;

export const SOCIAL_LINKS = {
  github: "https://github.com/FelixOgutuOdhiambo",
  linkedin: "https://www.linkedin.com/in/felixogutuodhiambo",
  whatsapp: "https://wa.me/254799311741",
} as const;

export const CV_DOWNLOAD_URL = "/documents/felix-ogutu-odhiambo-resume.pdf";

export const FORMSPREE_ENDPOINT = "https://formspree.io/f/mjkjbngk";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/data-lab", label: "Data Lab" },
  { href: "/services", label: "Services" },
  { href: "/research", label: "Research" },
  { href: "/insights", label: "Insights" },
  { href: "/cv", label: "CV" },
] as const;
