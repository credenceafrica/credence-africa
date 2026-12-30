// Home, About and the services directory. Edit freely; it is plain data, except that everything about
// the six core services is read from service-pages.ts.
import type { CopyLink, CopyPage, CopySection } from "@/components/site/copy-sections";
import { num } from "@/components/site/primitives";
import { servicePages } from "@/lib/service-pages";

const services = Object.entries(servicePages).map(([key, s]) => ({ ...s, key, href: `/services/${key}` }));

/** Each service with the first sentence of its summary. */
const serviceCards = services.map((s) => ({ t: s.name, b: s.summary.slice(0, s.summary.indexOf(". ") + 1), href: s.href }));

const specialistCards = [
  {
    t: "Credence Engage",
    b: "Credence Engage plans and delivers conferences, corporate meetings, product launches, exhibitions and institutional convenings and runs event platforms of its own.",
    href: "https://www.credenceengage.com",
    cta: "Explore Credence Engage",
  },
  {
    t: "Credence Institute",
    b: "Credence Institute provides professional learning, executive education and commissioned training for individuals, employers and institutional partners.",
    href: "https://www.credenceinstitute.ac",
    cta: "Explore Credence Institute",
  },
];

/** A service in the directory: its summary with links to its solutions, by group where it has them. */
const directoryEntry = (s: (typeof services)[number], i: number): CopySection => {
  const solutions = s.sections.find((section) => section.id === "solutions");
  const chips: CopyLink[] = (solutions?.groups ?? []).flatMap((g) =>
    g.id && g.h3 ? [{ label: g.h3, href: `${s.href}#${g.id}` }] : g.rows.map((r) => ({ label: r.t, href: `${s.href}#${r.id}` })),
  );
  return {
    type: "split",
    id: s.key,
    compact: true,
    eb: `${num(i)} · ${s.tagline}`,
    h2: s.name,
    paras: [s.summary],
    chipsLabel: solutions?.h2,
    chips,
    links: [{ label: `Explore ${s.name}`, href: s.href }],
  };
};

export const homePage: CopyPage = {
  "hero": {
    "title": "Enabling the institutions that build Africa",
    "sub": "Credence Africa is an African strategic advisory and market development firm working at the intersection of investment, enterprise, trade, capital, public policy and economic development.",
    "intro": "We help investors, businesses and development institutions deploy and mobilise capital, establish investments, grow enterprises, expand markets and improve the systems in which businesses operate.",
    "btn1": {
      "label": "Explore our services",
      "href": "/services"
    },
    "btn2": {
      "label": "Discuss a mandate",
      "href": "/consult"
    },
    "card": {
      "label": "Our core services",
      "title": "Investment, public affairs, trade, enterprise development, intelligence and media",
      "text": "Explore our services",
      "href": "/services"
    },
    "size": "full",
    "imgAlt": "Professionals in discussion on a terrace overlooking a modern African city skyline"
  },
  "sections": [
    {
      "type": "statement",
      "lead": "We believe that stronger enterprises, accessible capital, functioning markets and sound public policy create opportunities for economic transformation.",
      "rest": "Our work connects strategy with implementation."
    },
    {
      "type": "cards",
      "dark": true,
      "pad": "128px 0",
      "h2": "Our core services",
      "paras": [
        "We bring together relevant disciplines across our six core services and work with specialist partners when an assignment requires additional expertise or professional authorisation."
      ],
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
      "h2": "Our specialist businesses",
      "paras": [
        "Two specialist businesses work alongside our core services: one for events and one for professional learning. Each has its own website."
      ],
      "cards": specialistCards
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
          "q": "Can we commission a single service",
          "a": "Yes. A training assignment, client event, research project or advisory mandate can be scoped on its own. The proposal will identify the service and its deliverables."
        },
        {
          "q": "Does Credence Africa work only with businesses",
          "a": "Our services address commercial enterprises and institutional audiences, including cooperatives, nonprofits, development organizations, public institutions and investors. The approach depends on the brief."
        },
        {
          "q": "Can an NGO commission a funded training cohort",
          "a": "Yes. Share the participant profile, learning objectives, geography, delivery requirements and funder reporting needs through the Institute's institutional training route."
        },
        {
          "q": "Can you manage an event owned by our organization",
          "a": "Credence Engage accepts client event briefs. Explain the event purpose, date, location, audience, budget and support required so the commission can be defined."
        },
        {
          "q": "Where do we find current event details",
          "a": "Use the event platform and the individual event page for its current program, date, location, ticket options and participation terms."
        },
        {
          "q": "Can research be kept confidential",
          "a": "Confidentiality, ownership and publication permissions should be agreed in the research contract. A private commissioned study does not need to become public editorial content."
        },
        {
          "q": "How are prices determined",
          "a": "Published programs and events should show their applicable fees. Commissioned work is priced against its scope, delivery requirements, specialist input and approved commercial terms."
        },
        {
          "q": "What should we include in an enquiry",
          "a": "Describe your organization, objective, location, timing, budget range and the output you need. This helps us prepare a useful response and identify the right discussion."
        }
      ]
    },
    {
      "type": "cta",
      "h2": "Discuss your next mandate",
      "p": "Bring us the decision, capability gap, event brief or research question. We will discuss the service and scope that fit your institution.",
      "links": [
        {
          "label": "Book a consultation",
          "href": "/consult"
        },
        {
          "label": "Email connect@credence.africa",
          "href": "mailto:connect@credence.africa"
        }
      ]
    }
  ]
};

export const aboutPage: CopyPage = {
  "hero": {
    "title": "Blending precision with perspective",
    "intro": "Credence Africa is an African strategic advisory and market development firm working at the intersection of investment, enterprise, trade, capital, public policy and economic development. We help investors, businesses and development institutions deploy and mobilise capital, establish investments, grow enterprises, expand markets and improve the systems in which businesses operate.",
    "crumbs": [
      {
        "label": "About"
      }
    ],
    "btn1": {
      "label": "Explore our services",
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
      "lead": "Precision means an agreed question, a defined scope and clear deliverables. Perspective means understanding the market, institutional responsibilities and people affected by that work.",
      "rest": "Through our research and media practices, we provide evidence and informed perspectives on the issues shaping African markets."
    },
    {
      "type": "split",
      "h2": "What we stand for",
      "paras": [
        "We believe that stronger enterprises, accessible capital, functioning markets and sound public policy create opportunities for economic transformation. Our work connects strategy with implementation. We identify unmet needs in investment promotion, trade promotion, commercial intermediation, enterprise support and industry coordination and build practical private sector solutions.",
        "We originate opportunities, convene commercial actors, connect investors and enterprises, develop markets and coordinate the support required for business growth. We work with public authorities and industry associations where their participation is relevant, while statutory approvals and regulatory decisions remain with the responsible institutions.",
        "We focus on outcomes that matter to businesses and communities: investment mobilised, financing accessed, businesses established and expanded, markets opened, trade enabled, policy reforms implemented, jobs created and livelihoods improved through income generation."
      ],
      "img": {
        "src": "/partners-handshake.jpg",
        "alt": "Two professionals shaking hands"
      }
    },
    {
      "type": "cards",
      "dark": true,
      "pad": "128px 0",
      "h2": "How the Credence Africa model works",
      "paras": [
        "Six core services carry our advisory, research and media work. Two specialist businesses, Credence Engage and Credence Institute, run events and professional learning on their own websites."
      ],
      "cards": [...serviceCards, ...specialistCards]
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
          "q": "What does Credence Africa do",
          "a": "We help investors, businesses and development institutions mobilise capital, establish investments, grow enterprises, expand markets and engage public policy. Our research and media practices support that work with evidence and informed perspectives."
        },
        {
          "q": "What are the six core services",
          "a": "Credence Capital and Investment, Credence Public Affairs, Credence Markets, Credence Enterprise Development, Credence Intelligence and Credible Perspectives."
        },
        {
          "q": "What is Credence Institute",
          "a": "It is Credence Africa's specialist learning business. Individuals can explore programs, while employers and institutional partners can discuss commissioned training and capability development."
        },
        {
          "q": "Does Credence Engage manage client events",
          "a": "Yes. Our specialist events business plans and delivers events for clients. Its event platform separately lists events and participation opportunities."
        },
        {
          "q": "What is Credible Perspectives",
          "a": "It is our independent editorial and professional media platform. Its Studio produces podcasts, films, publications and event media for clients, while private commissioned research sits with Credence Intelligence."
        },
        {
          "q": "Do all assignments require several services",
          "a": "No. You can commission a single service. Additional components should be included only when they support the agreed objective and budget."
        },
        {
          "q": "Can we request a company profile",
          "a": "Email connect@credence.africa to request the current company profile and information relevant to your service. This allows us to provide the approved version."
        },
        {
          "q": "How do we start working with Credence Africa",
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

export const servicesPage: CopyPage = {
  "hero": {
    "title": "Our core services",
    "intro": "We undertake advisory assignments, ongoing mandates, commissioned research, institutional programs and commissioned media projects. Our work combines evidence, strategy, stakeholder engagement and practical implementation.",
    "crumbs": [
      {
        "label": "Services"
      }
    ],
    "btn1": {
      "label": "Discuss your requirements",
      "href": "/consult"
    }
  },
  "sections": [
    {
      "type": "statement",
      "lead": "We bring together relevant disciplines across our six core services and work with specialist partners when an assignment requires additional expertise or professional authorisation.",
      "rest": "Credible Perspectives also produces original editorial content under its independent editorial remit."
    },
    {
      "type": "split",
      "h2": "How we work",
      "paras": [
        "We work with our clients to establish clear objectives, agree on the scope of an engagement and identify the outcomes that matter.",
        "Our approach to results focuses on realised progress, including access to capital, investment establishment, market access, trade, enterprise growth, effective policy reform, jobs and income generation."
      ],
      "chipsLabel": "Choose a service",
      "chips": [
        ...services.map((s) => ({ label: s.name, href: `#${s.key}` })),
        { label: "Credence Engage", href: "#engage" },
        { label: "Credence Institute", href: "#institute" }
      ]
    },
    ...services.map(directoryEntry),
    {
      "type": "split",
      "id": "engage",
      "dark": true,
      "compact": true,
      "pad": "128px 0 0",
      "eb": "Specialist business · Events and convening",
      "h2": "Credence Engage",
      "paras": [
        "Commission events around the purpose, audience and experience your organization needs. Credence Engage supports corporate conferences, meetings, exhibitions, product launches, entertainment formats and institutional convenings, with planning and delivery defined in the agreed brief.",
        "Client event services may cover design, production, supplier coordination, registration and on-site operations. The separate event platform lets participants explore Credence-owned events and their current registration, sponsorship and exhibition opportunities. A management commission and an event ticket are different purchases, each with its own terms."
      ],
      "links": [
        {
          "label": "Explore Credence Engage",
          "href": "https://www.credenceengage.com"
        },
        {
          "label": "See our events",
          "href": "/events"
        }
      ]
    },
    {
      "type": "split",
      "id": "institute",
      "dark": true,
      "compact": true,
      "pad": "112px 0 128px",
      "eb": "Specialist business · Professional learning",
      "h2": "Credence Institute",
      "paras": [
        "Develop the capability required to lead, manage and deliver institutional work. Credence Institute provides professional learning, executive education and commissioned training for individuals, employers and institutional partners.",
        "Explore public programs for a professional development goal. Request corporate training for a team or department. Discuss a funded cohort where a donor, NGO, association or public institution needs a defined group to build practical capability. Review each program's learning outcomes, schedule, assessment and credential and request a proposal for commissioned delivery."
      ],
      "links": [
        {
          "label": "Explore Credence Institute",
          "href": "https://www.credenceinstitute.ac"
        },
        {
          "label": "Request corporate training",
          "href": "https://www.credenceinstitute.ac/corporate-training"
        }
      ]
    },
    {
      "type": "steps",
      "h2": "From service selection to a defined mandate",
      "steps": [
        "Share the objective, organization, timing, geography and budget range.",
        "We discuss the relevant service and required inputs, then prepare a written scope for approval.",
        "Deliverables, milestones, responsibilities and fees should be clear before work starts.",
        "When the brief changes, the scope and cost should be updated by agreement."
      ]
    },
    {
      "type": "faq",
      "h2": "Frequently asked questions",
      "faqs": [
        {
          "q": "Can we combine services in one commission",
          "a": "Yes, where they contribute to the same objective. The proposal should identify the separate outputs, responsibilities and costs so your institution can approve the complete scope."
        },
        {
          "q": "Which service should a foreign investor select",
          "a": "The choice depends on the decision. Credence Capital and Investment supports an investment from sourcing to establishment and expansion. Credence Markets supports market entry and Credence Intelligence provides a private sector study."
        },
        {
          "q": "Can a nonprofit buy the same services as a corporation",
          "a": "Yes. The scope should reflect the nonprofit's objectives, beneficiaries, funding conditions and reporting requirements, rather than assume a corporate format."
        },
        {
          "q": "Can we request a corporate training proposal",
          "a": "Use the Institute's corporate training route. Describe the team, capability gap, delivery location, preferred schedule and reporting your organization needs."
        },
        {
          "q": "Do you manage events for third parties",
          "a": "Yes. Credence Engage accepts client-owned event briefs as well as offering its own events for participation and partnership."
        },
        {
          "q": "Is public content the same as commissioned research",
          "a": "No. Public analysis serves readers generally. A commissioned study is built around a specific buyer's question, scope and contract."
        },
        {
          "q": "Can we commission a podcast series for our organization",
          "a": "Yes. Share the audience, purpose, topic, preferred format and episode requirement. The production proposal should state the editorial and technical outputs included."
        },
        {
          "q": "Can you provide a price before the scope is agreed",
          "a": "Published programs and events can show applicable fees. For a private commission, pricing depends on the agreed work, delivery requirements and specialist inputs."
        }
      ]
    },
    {
      "type": "cta",
      "h2": "Send us your brief",
      "p": "Describe the result you need and the institutional context. We will discuss the appropriate service and the work required to prepare a proposal.",
      "links": [
        {
          "label": "Book a consultation",
          "href": "/consult"
        },
        {
          "label": "Email your brief",
          "href": "mailto:connect@credence.africa"
        }
      ]
    }
  ]
};
