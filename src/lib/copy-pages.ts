// Home, About and the services page. Edit freely; it is plain data, except that everything about the six
// core services is read from service-pages.ts.
import type { SitePage } from "@/components/site/copy-sections";
import { contact, siteUrl, socialLinks } from "@/lib/contact";
import { servicePages } from "@/lib/service-pages";

const services = Object.entries(servicePages).map(([path, s]) => ({ ...s, href: `/services/${path}` }));

const serviceCards = services.map((s) => ({ t: s.name, d: s.label, b: s.card, href: s.href, cta: `Explore ${s.name}` }));

/** The two specialist businesses, which each page introduces in its own words. */
const specialistCards = (institute: string, engage: string) => [
  {
    t: "Credence Institute",
    d: "Professional Education",
    b: institute,
    href: "https://www.credenceinstitute.ac",
    cta: "Explore Credence Institute",
  },
  {
    t: "Credence Engage",
    d: "Business Events",
    b: engage,
    href: "https://www.credenceengage.com",
    cta: "Explore Credence Engage",
  },
];

const homeSpecialists = specialistCards(
  "Professional, executive and corporate education, including Cooperatives Leadership Academy, develops management, governance and technical capabilities for businesses and institutions.",
  "Conferences, exhibitions, corporate events, investor forums, trade delegations and institutional convenings connect investors, businesses, association members and decision makers.",
);

export const homePage: SitePage = {
  "title": "Investment, Trade & Public Affairs Kenya | Credence Africa",
  "description": "Credence Africa structures investments, raises capital, supports public affairs and trade, opens African markets and develops competitive enterprises.",
  "jsonLd": {
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        "name": "Credence Africa",
        "url": siteUrl,
        "logo": `${siteUrl}/logo.png`,
        "email": contact.email,
        "telephone": contact.phoneHref,
        "address": { "@type": "PostalAddress", "streetAddress": "11th Floor, Suite 1102, Applewood Adams, Ngong Road", "addressLocality": "Nairobi", "addressCountry": "KE" },
        "sameAs": Object.values(socialLinks)
      },
      { "@type": "WebSite", "@id": `${siteUrl}/#website`, "name": "Credence Africa", "url": siteUrl, "publisher": { "@id": `${siteUrl}/#organization` } }
    ]
  },
  "hero": {
    "title": "Investment, Trade and Public Affairs in Kenya and Africa",
    "intro": "Credence Africa helps investors, businesses, SACCOs and institutions raise capital, respond to policy, enter new markets and make informed decisions. From Kenya, we work with clients across Africa.",
    "btn1": {
      "label": "Explore Our Products",
      "href": "/services"
    },
    "btn2": {
      "label": "Discuss a Mandate",
      "href": "/consult"
    },
    "card": {
      "label": "Our Products and Services",
      "title": "Investment and capital raising, policy advocacy, market access, enterprise growth, market intelligence and media",
      "text": "Explore Our Products",
      "href": "/services"
    },
    "size": "full",
    "img": {
      "src": "/hero-nairobi.jpg",
      "alt": "The Nairobi skyline in evening light",
      "pos": "55% 60%"
    }
  },
  "sections": [
    {
      "type": "cards",
      "dark": true,
      "pad": "128px 0",
      "h2": "Our Products and Services",
      "cards": serviceCards,
      "img": {
        "src": "/boardroom.jpg",
        "alt": "Professionals in a strategy meeting around a boardroom table overlooking the city",
        "pos": "center 40%"
      }
    },
    {
      "type": "cards",
      "pad": "128px 0",
      "h2": "Our Specialist Businesses",
      "cards": homeSpecialists
    },
    {
      "type": "steps",
      "h2": "A clear route from brief to delivery",
      "steps": [
        "Tell us the objective, institution, geography, timeframe and available budget.",
        "We review the requirements and discuss the appropriate service.",
        "A written proposal sets out the approach, outputs, assumptions, client inputs and commercial terms.",
        "Once agreed, delivery follows the approved scope and milestones, with changes recorded before additional work proceeds."
      ]
    },
    {
      "type": "directory",
      "h2": "Working across sectors and institutions",
      "paras": [
        "We organize our work around sector context and institutional needs. An agribusiness entering a new market, a healthcare organization training managers and a financial institution convening stakeholders will face different questions. Our sector, theme and audience pages help you identify the context for your brief and the services that may fit it."
      ],
      "chipsLabel": "Sectors",
      "links": [
        {
          "label": "Explore our sectors",
          "href": "/sectors"
        },
        {
          "label": "See who we work with",
          "href": "/who-we-work-with"
        }
      ],
      "chips": [
        {
          "label": "Agribusiness and Food Systems",
          "href": "/sectors/agriculture"
        },
        {
          "label": "Consumer, Creative and Services Economy",
          "href": "/sectors/consumer"
        },
        {
          "label": "Energy and Natural Resources",
          "href": "/sectors/energy"
        },
        {
          "label": "Financial Services",
          "href": "/sectors/finance"
        },
        {
          "label": "Healthcare and Wellness",
          "href": "/sectors/healthcare"
        },
        {
          "label": "Mobility, Transport and Logistics",
          "href": "/sectors/mobility"
        },
        {
          "label": "Technology and Digital Economy",
          "href": "/sectors/technology"
        }
      ],
      "items": [
        {
          "label": "Cooperatives",
          "href": "/who-we-work-with/cooperatives",
          "icon": "M16 19v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9.5 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM21 19v-1a4 4 0 0 0-3-3.8M16 4.2a3 3 0 0 1 0 5.6"
        },
        {
          "label": "Corporations",
          "href": "/who-we-work-with/corporations",
          "icon": "M4 21V5l8-2v18M12 7l8 2v12M8 8v.01M8 12v.01M8 16v.01M16 12v.01M16 16v.01M2 21h20"
        },
        {
          "label": "Faith-Based Institutions",
          "href": "/who-we-work-with/faith-based-institutions",
          "icon": "M12 20s-7-4.4-9.3-8.8A5 5 0 0 1 12 6a5 5 0 0 1 9.3 5.2C19 15.6 12 20 12 20z"
        },
        {
          "label": "Foreign Investors",
          "href": "/who-we-work-with/foreign-investors",
          "icon": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"
        },
        {
          "label": "Governments and Public Institutions",
          "href": "/who-we-work-with/governments-and-public-institutions",
          "icon": "M3 21h18M5 21V10M9.5 21V10M14.5 21V10M19 21V10M2 10l10-6 10 6z"
        },
        {
          "label": "Growth-Stage SMEs and Enterprises",
          "href": "/who-we-work-with/growth-stage-smes",
          "icon": "M3 17l6-6 4 4 8-8M15 7h6v6"
        },
        {
          "label": "Industry Associations and Ecosystem Actors",
          "href": "/who-we-work-with/industry-associations",
          "icon": "M3 11v2l13 5V6zM16 9a3 3 0 0 1 0 6M7 13v5h3"
        },
        {
          "label": "Investors and Capital Platforms",
          "href": "/who-we-work-with/investors-and-capital-platforms",
          "icon": "M4 20V10M10 20V4M16 20v-7M22 20H2"
        },
        {
          "label": "Nonprofits and Development Organisations",
          "href": "/who-we-work-with/non-profits",
          "icon": "M12 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM5 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM19 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM12 7v4M12 11l-6 6M12 11l6 6"
        },
        {
          "label": "Startups and Innovators",
          "href": "/who-we-work-with/startups-and-innovators",
          "icon": "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"
        }
      ]
    },
    {
      "type": "faq",
      "h2": "Frequently asked questions",
      "faqs": [
        {
          "q": "Can we commission a single service?",
          "a": "Yes. A training assignment, client event, research project or advisory mandate can be scoped on its own. The proposal will identify the service and its deliverables."
        },
        {
          "q": "Does Credence Africa work only with businesses?",
          "a": "Our services address commercial enterprises and institutional audiences, including cooperatives, nonprofits, development organizations, public institutions and investors. The approach depends on the brief."
        },
        {
          "q": "Can an NGO commission a funded training cohort?",
          "a": "Yes. Share the participant profile, learning objectives, geography, delivery requirements and funder reporting needs through the Institute's institutional training route."
        },
        {
          "q": "Can you manage an event owned by our organization?",
          "a": "Credence Engage accepts client event briefs. Explain the event purpose, date, location, audience, budget and support required so the commission can be defined."
        },
        {
          "q": "Where do we find current event details?",
          "a": "Use the event platform and the individual event page for its current program, date, location, ticket options and participation terms."
        },
        {
          "q": "Can research be kept confidential?",
          "a": "Confidentiality, ownership and publication permissions should be agreed in the research contract. A private commissioned study does not need to become public editorial content."
        },
        {
          "q": "How are prices determined?",
          "a": "Published programs and events should show their applicable fees. Commissioned work is priced against its scope, delivery requirements, specialist input and approved commercial terms."
        },
        {
          "q": "What should we include in an enquiry?",
          "a": "Describe your organization, objective, location, timing, budget range and the output you need. This helps us prepare a useful response and identify the right discussion."
        }
      ]
    },
    {
      "type": "cta",
      "h2": "Markets and Enterprise Outcomes",
      "p": "Our work focuses on capital mobilised and deployed, investments established, markets accessed, trade relationships developed, enterprise growth, policy reforms, jobs and livelihoods. We agree the relevant commercial and development outcomes with each client and report progress against them.",
      "links": [
        {
          "label": "Discuss a Mandate",
          "href": "/consult"
        }
      ]
    }
  ]
};

export const aboutPage: SitePage = {
  "title": "About Credence Africa | Investment, Trade and Policy",
  "description": "Credence Africa is a social enterprise helping investors structure capital, businesses access markets and institutions improve enterprise and policy outcomes.",
  "hero": {
    "title": "About Credence Africa",
    "intro": "Credence Africa is a social enterprise working at the intersection of investment, trade, public policy, enterprise development and economic transformation. We help investors deploy and structure capital, businesses establish and grow across markets and institutions design and deliver programs that improve the environment for enterprise, investment and trade.",
    "crumbs": [
      {
        "label": "About"
      }
    ],
    "btn1": {
      "label": "Explore Our Products and Services",
      "href": "/services"
    },
    "btn2": {
      "label": "Discuss your institution's needs",
      "href": "/consult"
    },
    "size": "tall"
  },
  "sections": [
    {
      "type": "statement",
      "lead": "Our work begins in Kenya and extends across Africa.",
      "rest": "International businesses seeking African market access and African businesses seeking regional and global growth receive practical support through our investment, public affairs, markets, enterprise development, research and media practices. Credible Perspectives makes knowledge about African business and economic affairs accessible through original editorial content and commissioned media."
    },
    {
      "type": "split",
      "h2": "Our Purpose",
      "paras": [
        "We develop and support working market systems: accessible capital, commercially viable enterprises, open markets, effective public policy and institutions able to deliver. Our focus is economic opportunity and measurable outcomes, including investment mobilised, businesses established or expanded, trade enabled, jobs and incomes."
      ],
      "img": {
        "src": "/partners-handshake.jpg",
        "alt": "Two professionals shaking hands"
      }
    },
    {
      "type": "split",
      "pad": "112px 0 128px",
      "h2": "Our Specialist Businesses",
      "paras": [
        "Credence Institute develops executive, professional and institutional capability through education and training. Credence Engage supports business and institutional convening through conferences, exhibitions, trade delegations, investor forums and corporate events."
      ],
      "links": [
        {
          "label": "Explore Our Products and Services",
          "href": "/services"
        }
      ]
    },
    {
      "type": "cards",
      "dark": true,
      "pad": "128px 0",
      "h2": "How the Credence Africa model works",
      "paras": [
        "Six core services carry our advisory, research and media work. Two specialist businesses, Credence Engage and Credence Institute, run events and professional learning on their own websites."
      ],
      "cards": [...serviceCards, ...homeSpecialists]
    },
    {
      "type": "directory",
      "h2": "The institutions we support",
      "paras": [
        "Corporate leaders and management teams may need capital preparation, market entry planning, executive development, a product launch or evidence for a strategic decision. Startups and growth enterprises may need a focused assignment that reflects their stage, budget and available management time.",
        "Cooperatives and SACCOs bring member interests, governance structures and institutional responsibilities into their capital, training and convening needs. NGOs and development organizations may commission beneficiary training, stakeholder forums, research and reporting tied to a funded program.",
        "Investors and capital platforms need an explicit decision context, transparent assumptions and research that identifies its limits. Public institutions, industry associations and faith-based organizations may need capability development or structured engagement with the people they serve. We shape the brief around these differences rather than assume that one format fits every institution."
      ],
      "items": [
        {
          "label": "Cooperatives",
          "href": "/who-we-work-with/cooperatives",
          "icon": "M16 19v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9.5 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM21 19v-1a4 4 0 0 0-3-3.8M16 4.2a3 3 0 0 1 0 5.6"
        },
        {
          "label": "Corporations",
          "href": "/who-we-work-with/corporations",
          "icon": "M4 21V5l8-2v18M12 7l8 2v12M8 8v.01M8 12v.01M8 16v.01M16 12v.01M16 16v.01M2 21h20"
        },
        {
          "label": "Faith-Based Institutions",
          "href": "/who-we-work-with/faith-based-institutions",
          "icon": "M12 20s-7-4.4-9.3-8.8A5 5 0 0 1 12 6a5 5 0 0 1 9.3 5.2C19 15.6 12 20 12 20z"
        },
        {
          "label": "Foreign Investors",
          "href": "/who-we-work-with/foreign-investors",
          "icon": "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"
        },
        {
          "label": "Governments and Public Institutions",
          "href": "/who-we-work-with/governments-and-public-institutions",
          "icon": "M3 21h18M5 21V10M9.5 21V10M14.5 21V10M19 21V10M2 10l10-6 10 6z"
        },
        {
          "label": "Growth-Stage SMEs and Enterprises",
          "href": "/who-we-work-with/growth-stage-smes",
          "icon": "M3 17l6-6 4 4 8-8M15 7h6v6"
        },
        {
          "label": "Industry Associations and Ecosystem Actors",
          "href": "/who-we-work-with/industry-associations",
          "icon": "M3 11v2l13 5V6zM16 9a3 3 0 0 1 0 6M7 13v5h3"
        },
        {
          "label": "Investors and Capital Platforms",
          "href": "/who-we-work-with/investors-and-capital-platforms",
          "icon": "M4 20V10M10 20V4M16 20v-7M22 20H2"
        },
        {
          "label": "Nonprofits and Development Organisations",
          "href": "/who-we-work-with/non-profits",
          "icon": "M12 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM5 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM19 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM12 7v4M12 11l-6 6M12 11l6 6"
        },
        {
          "label": "Startups and Innovators",
          "href": "/who-we-work-with/startups-and-innovators",
          "icon": "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"
        }
      ]
    },
    {
      "type": "split",
      "dark": true,
      "pad": "128px 0",
      "h2": "What a well-defined engagement includes",
      "paras": [
        "The starting point is a brief: the objective, intended audience, geography, timing, budget and expected use of the output. We then discuss the required service, the information available and any dependencies that may affect delivery.",
        "A written proposal should identify the approach, deliverables, milestones, fees, client responsibilities and acceptance arrangements. For training, that includes the learning objectives and assessment or participation reporting. For an event, it includes the audience, operating scope and supplier responsibilities. For research, it includes the question, method and intended reporting format. For advisory, it includes the decision and agreed work needed to support it."
      ]
    },
    {
      "type": "split",
      "pad": "128px 0 0",
      "h2": "Connecting services without losing accountability",
      "paras": [
        "Several services can contribute to the same institutional objective. A sector study may inform a leadership program or an industry conference. A market entry mandate may require research, stakeholder engagement and an executive briefing. These connections are useful when they are planned and budgeted clearly.",
        "Each commissioned component still needs its own owner, output and approval point. Publication rights, participant information and client confidentiality must be addressed for the work involved. Changes to scope should be documented so your organization can control cost, timing and responsibilities throughout delivery."
      ]
    },
    {
      "type": "split",
      "h2": "Our base and market context",
      "paras": [
        "Kenya is our primary market and our office is in Nairobi. We support clients across Africa, with a focus on English speaking African markets. We also work with international businesses and investors seeking to enter or expand across the continent.",
        "When a mandate concerns another country, the proposal should specify the geography, evidence, local input and delivery arrangements required for that assignment."
      ],
      "links": [
        {
          "label": "Explore our sectors",
          "href": "/sectors"
        },
        {
          "label": "Explore our themes",
          "href": "/themes"
        },
        {
          "label": "See who we work with",
          "href": "/who-we-work-with"
        }
      ]
    },
    {
      "type": "faq",
      "h2": "Frequently asked questions",
      "faqs": [
        {
          "q": "What does Credence Africa do?",
          "a": "We help investors, businesses and development institutions mobilise capital, establish investments, grow enterprises, expand markets and engage public policy. Our research and media practices support that work with evidence and informed perspectives."
        },
        {
          "q": "What are the six core services?",
          "a": "Credence Capital and Investment, Credence Public Affairs, Credence Markets, Credence Enterprise Development, Credence Intelligence and Credible Perspectives."
        },
        {
          "q": "What is Credence Institute?",
          "a": "It is Credence Africa's specialist learning business. Individuals can explore programs, while employers and institutional partners can discuss commissioned training and capability development."
        },
        {
          "q": "Does Credence Engage manage client events?",
          "a": "Yes. Our specialist events business plans and delivers events for clients. Its event platform separately lists events and participation opportunities."
        },
        {
          "q": "What is Credible Perspectives?",
          "a": "It is our independent editorial and professional media platform. Its Studio produces podcasts, films, publications and event media for clients, while private commissioned research sits with Credence Intelligence."
        },
        {
          "q": "Do all assignments require several services?",
          "a": "No. You can commission a single service. Additional components should be included only when they support the agreed objective and budget."
        },
        {
          "q": "Can we request a company profile?",
          "a": "Email connect@credence.africa to request the current company profile and information relevant to your service. This allows us to provide the approved version."
        },
        {
          "q": "How do we start working with Credence Africa?",
          "a": "Use the consultation form or email your brief. Include the objective, organization, location, deadline and budget range so the first discussion can be focused."
        }
      ]
    },
    {
      "type": "cta",
      "h2": "Get to know the service that fits your mandate",
      "p": "Explore the service pages for the offering, audience and commissioning process. When you are ready, tell us what your institution needs to achieve and the output you want to commission.",
      "links": [
        {
          "label": "View all services",
          "href": "/services"
        },
        {
          "label": "Book a consultation",
          "href": "/consult"
        },
        {
          "label": "Request the company profile",
          "href": "mailto:connect@credence.africa"
        }
      ]
    }
  ]
};

export const servicesPage: SitePage = {
  "title": "Our Services in Kenya and Africa | Credence Africa",
  "description": "Explore investment structuring, capital raising, public affairs, trade support, market access, enterprise development, research and media in Kenya.",
  "jsonLd": { "@graph": services.map((s) => s.jsonLd) },
  "hero": {
    "title": "Our Services in Kenya and Africa",
    "intro": "Source investment opportunities, structure financing, navigate policy and regulation, establish a presence in African markets, develop businesses and commission research or media. Choose the Credence Africa product or practice that fits your commercial objective.",
    "crumbs": [
      {
        "label": "Services"
      }
    ]
  },
  "sections": [
    {
      "type": "cards",
      "pad": "128px 0",
      "h2": "Our Core Services",
      "cards": serviceCards
    },
    {
      "type": "cards",
      "dark": true,
      "pad": "128px 0",
      "h2": "Specialist Businesses",
      "cards": specialistCards(
        "Professional and executive education, corporate learning, Cooperatives Leadership Academy and specialist training programs for business leaders, institutions and professionals.",
        "Conferences, exhibitions, trade delegations, corporate events, investor briefings, forums and institutional convenings.",
      ),
      "links": [
        {
          "label": "Discuss a Mandate",
          "href": "/consult"
        }
      ]
    }
  ]
};
