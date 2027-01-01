
import type {NextConfig} from 'next';

const site = 'https://www.credence.africa';
const engage = 'https://www.credenceengage.com';
const engageEvents = `${engage}/events/JqvQkB8nZ4cSIPQHiKdXtwV06uG3`;
const institute = 'https://www.credenceinstitute.ac';
const podcasts = 'https://perspectives.credence.africa/services/corporate-media-production/corporate-podcasts';

/**
 * The old Advisory, Consult, Mobility and Cooperatives sites, page by page. These work once their domains
 * point at this project in Vercel; until then the old sites keep answering. Keep them until at least 2028.
 * First match wins, so each site's catch-all is last.
 */
const legacySites = Object.entries({
  advisory: [
    ['/', '/'],
    ['/contact', '/consult'],
    ['/book-consultation', '/consult'],
    ['/services/capital-raising-investment-structuring', '/services/capital-raising'],
    ['/services/public-affairs-policy-advocacy', '/services/public-affairs'],
    ['/services/trade-market-entry-facilitation', '/services/trade-growth'],
    ['/:path*', '/services'],
  ],
  consult: [
    ['/', '/'],
    ['/about', '/about'],
    ['/case-studies', '/case-studies'],
    ['/insights', '/insights'],
    ['/blog/:id*', '/insights'],
    ['/contact', '/consult'],
    ['/book-consultation', '/consult'],
    ['/services/capital-raising', '/services/capital-raising'],
    ['/services/regulatory-affairs', '/services/public-affairs'],
    ['/services/trade-investment', '/services/trade-growth'],
    ['/services/corporate-structuring', '/services/capital-raising'],
    ['/services/ip-commercialization', '/services/enterprise-development'],
    ['/:path*', '/services'],
  ],
  mobility: [['/:path*', '/sectors/mobility']],
  coops: [
    ['/programs', `${institute}/pathways/cooperatives-leadership-academy`],
    ['/contact', '/consult'],
    ['/privacy', '/privacy-policy'],
    ['/terms', '/terms-and-conditions'],
    ['/:path*', '/who-we-work-with/cooperatives'],
  ],
}).flatMap(([name, pages]) =>
  pages.map(([source, to]) => ({
    source,
    has: [{ type: 'host' as const, value: `${name}.credence.africa` }],
    destination: new URL(to, site).href,
    permanent: true,
  })),
);

/** Engage and Institute enquiries go to their own sites, wherever a link with the old form key lands. */
const sisterEnquiries = [
  ['engage', `${engage}/plan-your-event`],
  ['institute', `${institute}/contact`],
].map(([value, destination]) => ({ source: '/:path*', has: [{ type: 'query' as const, key: 'consult', value }], destination, permanent: true }));

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  async redirects() {
    return [
      ...legacySites,
      ...sisterEnquiries,

      // Sector slugs retired in favour of the 2026 SEO paths. Legacy URLs point
      // straight at the new destination so no request takes two hops.
      { source: '/sectors/financial-services', destination: '/sectors/finance', permanent: true },
      { source: '/sectors/healthcare-wellness', destination: '/sectors/healthcare', permanent: true },
      { source: '/sectors/agribusiness', destination: '/sectors/agriculture', permanent: true },
      { source: '/sectors/green-economy', destination: '/sectors/energy', permanent: true },
      { source: '/sectors/technology-ai-digital-economy', destination: '/sectors/technology', permanent: true },
      { source: '/sectors/mobility-transport-logistics', destination: '/sectors/mobility', permanent: true },
      { source: '/sectors/creative-economy', destination: '/sectors/consumer', permanent: true },

      // Older slugs that previously chained through the names above.
      { source: '/sectors/agriculture-food', destination: '/sectors/agriculture', permanent: true },
      { source: '/sectors/creative-digital-economy', destination: '/sectors/consumer', permanent: true },
      { source: '/sectors/education-skills-development', destination: '/sectors', permanent: true },
      { source: '/sectors/mobility-logistics', destination: '/sectors/mobility', permanent: true },
      { source: '/sectors/technology-digital-economy', destination: '/sectors/technology', permanent: true },
      { source: '/sectors/faith-based-organizations', destination: '/sectors', permanent: true },
      { source: '/sectors/non-profit-sector', destination: '/sectors', permanent: true },
      { source: '/sectors/public-sector-governance', destination: '/sectors', permanent: true },
      { source: '/sectors/smes-startups', destination: '/sectors', permanent: true },
      { source: '/sectors/cooperatives-social-economy', destination: '/sectors', permanent: true },
      { source: '/sectors/hospitality-tourism', destination: '/sectors', permanent: true },

      // Sectors retired in October 2026 to match the seven-sector structure in
      // Credence's Consultant Onboarding Guide. No replacement page covers the
      // same scope, so these route to the sector index rather than a 404.
      { source: '/sectors/blue-economy', destination: '/sectors', permanent: true },
      { source: '/sectors/skills-workforce-development', destination: '/sectors', permanent: true },
      { source: '/sectors/trade-infrastructure-industrial-development', destination: '/sectors', permanent: true },

      // Themes retired the same month for the same reason. Five themes
      // continue under their existing slugs with titles and copy updated to
      // match the onboarding guide, so they need no redirect. These nine have
      // no 2026 equivalent and route to the theme index instead.
      { source: '/themes/investment', destination: '/themes', permanent: true },
      { source: '/themes/trade', destination: '/themes', permanent: true },
      { source: '/themes/industrialization', destination: '/themes', permanent: true },
      { source: '/themes/infrastructure', destination: '/themes', permanent: true },
      { source: '/themes/transformation', destination: '/themes', permanent: true },
      { source: '/themes/policy', destination: '/themes', permanent: true },
      { source: '/themes/enterprise', destination: '/themes', permanent: true },
      { source: '/themes/innovation', destination: '/themes', permanent: true },
      { source: '/themes/urbanization', destination: '/themes', permanent: true },

      // Product pages folded into the six service pages in December 2026. Each lands on its own product or
      // group there; the ids are in src/lib/service-pages.ts.
      ...[
        ['capital-raising/deal-origination', 'capital-raising#deal-origination-and-pipeline-screening'],
        ['capital-raising/blended-finance', 'capital-raising#investment-structuring'],
        ['capital-raising/cooperative-finance', 'capital-raising#cooperative-finance'],
        ['capital-raising/grant-ready', 'capital-raising#grant-ready'],
        ['capital-raising/investment-readiness', 'capital-raising#investor-ready'],
        ['capital-raising/investor-reporting', 'capital-raising#portfolio-performance-desk'],
        ['capital-raising/project-finance', 'capital-raising#project-finance-and-bankability'],
        ['capital-raising/transaction-support', 'capital-raising#capital-raise'],
        ['trade-growth/access-africa', 'trade-growth#access-africa'],
        ['trade-growth/scale-africa', 'trade-growth#scale-africa'],
        ['trade-growth/trade-africa', 'trade-growth#trade-africa'],
        ['trade-growth/go-global', 'trade-growth#go-global'],
        ['research/market-intelligence', 'research#market-sector-and-competitive-intelligence'],
        ['market-intelligence', 'research'],
      ].map(([from, to]) => ({ source: `/services/${from}`, destination: `/services/${to}`, permanent: true })),

      { source: '/services/research/corporate-podcasts', destination: podcasts, permanent: true },

      // Credence Engage's services and events live on its own site; /events here introduces them.
      { source: '/services/credence-engage', destination: '/events', permanent: true },
      { source: '/services/events', destination: '/events', permanent: true },
      { source: '/services/credence-engage/corporate-events', destination: `${engage}/services/corporate-events`, permanent: true },
      { source: '/services/convene', destination: `${engage}/services/corporate-events`, permanent: true },
      { source: '/services/engage', destination: `${engage}/services/brand-activations`, permanent: true },
      { source: '/services/networks', destination: `${engage}/credible-networks`, permanent: true },
      { source: '/services/credence-engage/:id', destination: `${engageEvents}/:id`, permanent: true },
      { source: '/services/events/:id', destination: `${engageEvents}/:id`, permanent: true },
    ];
  },
};

export default nextConfig;
