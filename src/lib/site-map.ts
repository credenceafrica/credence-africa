import type { NavMenu } from "@/components/header";
import { sectorList } from "@/lib/sectors-content";
import { themeList } from "@/lib/themes-content";
import { audienceList } from "@/lib/audience-pages";
import { servicePages } from "@/lib/service-pages";
import { getInsights } from "@/lib/insights";

/** `lastModified` is an ISO time, known only for insights. */
export type SiteLink = { label: string; href: string; lastModified?: string };

export const siteUrl = "https://www.credence.africa";

/** The six core services, in the order the site lists them. */
export const coreServices: SiteLink[] = Object.entries(servicePages).map(([key, s]) => ({ label: s.name, href: `/services/${key}` }));

const engage: SiteLink = { label: "Credence Engage", href: "https://www.credenceengage.com" };
const institute: SiteLink = { label: "Credence Institute", href: "https://www.credenceinstitute.ac" };
/** Sister businesses with their own sites. */
export const specialistBusinesses = [engage, institute];

/** The header's dropdowns. The sitemaps (/sitemap.xml and /site-map) list the same pages. */
export const navMenus: NavMenu[] = [
  {
    key: "services",
    label: "Services",
    href: "/services",
    all: "All Services",
    items: [
      ...coreServices,
      { ...engage, caption: "Specialist businesses" },
      institute,
    ],
  },
  {
    key: "sectors",
    label: "Sectors",
    href: "/sectors",
    all: "All Sectors",
    items: sectorList.map((s) => ({ label: s.name, href: `/sectors/${s.slug}` })),
  },
  {
    key: "themes",
    label: "Themes",
    href: "/themes",
    all: "All Themes",
    items: themeList.map((t) => ({ label: t.name, href: `/themes/${t.slug}` })),
  },
  {
    key: "who",
    label: "Who We Work With",
    href: "/who-we-work-with",
    all: "Overview",
    items: audienceList.map((a) => ({ label: a.name, href: `/who-we-work-with/${a.slug}` })),
  },
];

export const mainPages: SiteLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Sectors", href: "/sectors" },
  { label: "Themes", href: "/themes" },
  { label: "Who We Work With", href: "/who-we-work-with" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Insights", href: "/insights" },
  { label: "Events", href: "/events" },
  { label: "Book a Consultation", href: "/consult" },
];

export const legalPages: SiteLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/terms-and-conditions" },
  { label: "Refund Policy", href: "/refund-policy" },
];

/** Every page on the site, grouped as the site groups them, with the live insights. */
export async function getSiteGroups(): Promise<{ label: string; items: SiteLink[] }[]> {
  const insights = await getInsights();
  return [
    { label: "Main pages", items: mainPages },
    ...navMenus.map(({ label, items }) => ({ label, items })),
    { label: "Insights", items: insights.map((i) => ({ label: i.title, href: `/insights/${i.slug}`, lastModified: i.updatedAt ?? i.createdAt })) },
    { label: "Legal", items: legalPages },
  ].filter((g) => g.items.length > 0);
}
