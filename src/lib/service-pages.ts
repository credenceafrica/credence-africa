// The six core services, in the client's final copy of 31 December 2026. Edit freely; it is plain data.
import type { CopyGroup, CopyItem, CopyLink, SitePage } from "@/components/site/copy-sections";
import { capitalTopics } from "@/lib/consultation";
import { siteUrl } from "@/lib/contact";
import { consultHref } from "@/lib/landing-content";

/** What a service page says. Every one has the same sections in the same order, which `toPage` lays out. */
type ServiceCopy = {
  name: string;
  /** What the service is in plain words, shown under its name on the cards. */
  label: string;
  /** Its text on the Home, Services and About cards. */
  card: string;
  /** Its key in the enquiry form. */
  consult: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  heroButtons: CopyLink[];
  productsTitle?: string;
  /** Ids of the products shown first; the rest wait under "See all products". Without it all of them show. */
  leads?: string[];
  /** A product or group `id` is a public address (/services/capital-raising#grant-ready): next.config.ts redirects to several. */
  groups: CopyGroup[];
  services: CopyItem[];
  who: string;
  approach: string;
  connected: string;
  connectedLinks: CopyLink[];
  faqs: { q: string; a: string }[];
  closing: string;
  closingButtons: CopyLink[];
};

export type ServicePage = SitePage & Pick<ServiceCopy, "name" | "label" | "card" | "consult">;

/** Keyed by path under /services, in the order the site lists them. */
const copy: Record<string, ServiceCopy> = {
  "capital-raising": {
    name: "Credence Capital and Investment",
    label: "Investment and Capital Raising",
    card: "Originate and screen investment opportunities, establish and structure investments, mobilise capital and support portfolio company growth.",
    consult: "capital",
    title: "Investment & Capital Raising Kenya | Credence Africa",
    description: "Deal sourcing, investment structuring and capital raising support in Kenya and Africa. We help businesses prepare for equity, debt, grants and project finance.",
    h1: "Investment and Capital Raising in Kenya and Africa",
    intro: "Credence Africa connects investors with screened enterprise and infrastructure opportunities in Kenya and across Africa. Our work covers investment origination, investor decision support, investment establishment, transaction structuring and capital mobilisation, through to the operating performance of investee and portfolio companies. For businesses and project promoters seeking capital, we develop bankable investment propositions and connect them with suitable capital providers.",
    heroButtons: [
      { label: "I want to invest", href: consultHref("capital", capitalTopics[0]) },
      { label: "I need funding", href: consultHref("capital", capitalTopics[1]) },
      { label: "Explore Investment Solutions", href: "#products" },
    ],
    leads: ["deal-origination-and-pipeline-screening", "investor-connect", "invest-kenya", "investment-catalyst", "capital-structure", "project-finance-and-bankability"],
    groups: [
      {
        h3: "Investment Origination and Investor Support",
        rows: [
          {
            id: "deal-origination-and-pipeline-screening",
            t: "Deal Origination and Pipeline Screening",
            d: "Deal Sourcing",
            b: "Build a pipeline around your investment mandate: sector, geography, stage, ticket size and risk criteria. Receive screened enterprise and project profiles, a prioritised shortlist and the evidence needed for initial diligence.",
          },
          {
            id: "investor-connect",
            t: "Investor Connect",
            d: "Investor Introductions",
            b: "Meet enterprises and project sponsors whose available information fits your specified investment criteria. Credence Africa coordinates introductions, management meetings, information requests and follow-up, helping investment teams progress relevant opportunities.",
          },
          {
            id: "capital-pipeline",
            t: "Capital Pipeline",
            d: "Recurring Deal Flow",
            b: "Maintain an investment pipeline with periodic screening, updated opportunity profiles, sector intelligence and management meetings. Designed for funds, family offices and institutional investors with continuing deployment mandates.",
          },
          {
            id: "investment-lens",
            t: "Investment Lens",
            d: "Investment Assessment",
            b: "Assess a proposed acquisition, project or equity or debt investment against commercial, financial, regulatory and impact criteria. Receive an evidence brief that identifies material risks, gaps and questions for further diligence. The investor makes the investment decision.",
          },
          {
            id: "deal-desk",
            t: "Deal Desk",
            d: "Transaction Coordination",
            b: "Keep a prospective investment moving from first interest to diligence and transaction preparation. Credence Africa coordinates counterparties, document requests, commercial and legal workstreams, transaction milestones and outstanding decisions.",
          },
        ],
      },
      {
        h3: "Investment Establishment and Promotion",
        rows: [
          {
            id: "invest-kenya",
            t: "Invest Kenya",
            d: "Kenya Investment Entry",
            b: "Establish or expand an investment in Kenya. Identify suitable sectors, locations and partners; navigate incorporation, tax, licensing and regulatory requirements; and work with institutions such as KenInvest, county authorities and the Nairobi International Financial Centre where relevant.",
          },
          {
            id: "invest-africa",
            t: "Invest Africa",
            d: "African Investment Entry",
            b: "Compare African investment destinations, assess sector prospects, identify suitable partners and structures and develop an establishment and operating plan aligned with local regulatory and commercial requirements.",
          },
          {
            id: "investment-setup",
            t: "Investment Setup",
            d: "Business Establishment",
            b: "Translate an investment decision into an operating business. Develop an establishment plan covering entity structure, registration, tax, immigration, permits, operating premises, suppliers and institutional engagement.",
          },
          {
            id: "project-activation",
            t: "Project Activation",
            d: "Project Implementation",
            b: "Move an infrastructure, industrial or other capital project from an investable concept towards implementation. Coordinate project proponents, potential capital providers, engineering, procurement and construction (EPC) counterparties, approvals, financing milestones and commercial dependencies.",
          },
          {
            id: "industrial-invest",
            t: "Industrial Invest",
            d: "Industrial Investment",
            b: "Assess industrial sites, utilities, logistics, local suppliers and investment requirements in export processing zones (EPZs), special economic zones (SEZs) and other industrial locations. Identify applicable approval and infrastructure requirements before committing capital.",
          },
          {
            id: "investment-catalyst",
            t: "Investment Catalyst",
            d: "Investment Promotion",
            b: "Develop an investment proposition, profile and pipeline for commercially viable enterprises, industrial parks or infrastructure projects. Research public and private opportunities, including Kenya's PPP pipeline and relevant National Infrastructure Fund priorities; map suitable capital providers and organise targeted investor engagement.",
          },
        ],
      },
      {
        h3: "Investment Structuring and Project Finance",
        rows: [
          {
            id: "capital-structure",
            t: "Capital Structure",
            d: "Transaction Structuring",
            b: "Compare equity, debt, blended finance and other suitable instruments alongside the project's commercial economics and tax, legal and regulatory structure. Establish the capital requirements, financing terms, risk allocation and implementation pathway.",
          },
          {
            id: "project-finance-and-bankability",
            t: "Project Finance and Bankability",
            d: "Infrastructure Finance",
            b: "Develop a bankability assessment for infrastructure, energy, industrial, real estate or other capital projects. Examine contracted revenues, project economics, EPC and offtake arrangements, financing structures, grant or development finance fit and the information prospective lenders and investors require.",
          },
        ],
      },
      {
        h3: "Capital Raising and Financing",
        rows: [
          {
            id: "investor-ready",
            t: "Investor Ready",
            d: "Investment Readiness",
            b: "Prepare your business for an investor, lender or grant maker. Assess the investment proposition, financial records, management information and governance, close readiness gaps and develop a financial model and investment materials.",
          },
          {
            id: "capital-raise",
            t: "Capital Raise",
            d: "Capital Mobilisation",
            b: "Develop and execute a capital raising mandate. Identify suitable funders, prepare investment or credit materials, coordinate investor engagement and diligence and support negotiation and transaction preparation for debt, equity, grants or blended financing.",
          },
          {
            id: "enterprise-growth-capital",
            t: "Enterprise Growth Capital",
            d: "Enterprise Financing",
            b: "Determine the amount, tenor and structure of capital your business needs for growth, equipment, working capital or expansion. Prepare the investment case, financial information and funding approach for suitable capital providers.",
          },
          {
            id: "cooperative-finance",
            t: "Cooperative Finance",
            d: "Cooperative Capital",
            b: "Help SACCOs and cooperatives diversify financing and mobilise member, institutional and other eligible capital. Assess funding needs, financial capacity, governance and financing structures and prepare an actionable financing strategy.",
            links: [
              { label: "See the Cooperatives Leadership Academy", href: "https://www.credenceinstitute.ac/pathways/cooperatives-leadership-academy" },
            ],
          },
          {
            id: "grant-ready",
            t: "Grant Ready",
            d: "Grant Funding",
            b: "Match eligible businesses, projects and institutions with relevant grants and development funding. Assess eligibility, project design and funder fit; prepare concept notes, application materials, budgets and the supporting evidence.",
          },
        ],
      },
      {
        h3: "Post Investment Support",
        rows: [
          {
            id: "investor-aftercare",
            t: "Investor Aftercare",
            d: "Investor Retention",
            b: "Resolve operational barriers after establishment, strengthen local supply chains, coordinate regulatory engagement and identify expansion or reinvestment opportunities. Designed for investors with a continuing presence in Kenya or other African markets.",
          },
          {
            id: "portfolio-growth",
            t: "Portfolio Growth",
            d: "Portfolio Expansion",
            b: "Support investee companies with entry into new markets, enterprise growth, working capital and follow-on funding, customer and supplier development, regulatory risk and execution of an agreed growth plan.",
          },
          {
            id: "portfolio-performance-desk",
            t: "Portfolio Performance Desk",
            d: "Investor Reporting",
            b: "Build reliable investor reporting, financial accountability and operating performance reviews. Agree the metrics, reporting timetable, information systems and decision process so portfolio companies and capital providers stay informed.",
          },
        ],
      },
    ],
    services: [
      {
        id: "deal-origination-and-pipeline-development",
        t: "Deal origination and pipeline development",
        b: "Credence Africa sources enterprises and projects on behalf of angel investors, venture capital and private equity funds, private debt and credit funds, family offices, insurers, pension funds, DFIs and strategic corporate investors. We agree geography, sector, investment stage, ticket size and risk and impact criteria; screen available business and project information; and coordinate qualified introductions, meetings, diligence questions and pipeline reporting.",
      },
      {
        id: "investor-support-and-investment-decision-research",
        t: "Investor support and investment decision research",
        b: "Investment teams receive commercial research, market and sector assessments, competitive positioning, business model and project economics analysis, political and regulatory risk assessment and evidence for investment committee papers. The work identifies material information gaps, diligence priorities and transaction milestones; the investor retains its investment decision.",
      },
      {
        id: "investment-facilitation-and-establishment",
        t: "Investment facilitation and establishment",
        b: "From deciding where to invest to opening operations, we coordinate site and partner identification, business registration, legal and tax structuring, permits, licences, immigration and institutional engagement. In Kenya, relevant routes include KenInvest, the Nairobi International Financial Centre (NIFC), county governments, the Export Processing Zones Authority (EPZA) and Special Economic Zones Authority (SEZA).",
      },
      {
        id: "investment-promotion-and-project-pipeline-development",
        t: "Investment promotion and project pipeline development",
        b: "Credence Africa undertakes private sector led investment promotion and originates investment and infrastructure project pipelines. Project promoters, counties, zone developers, investors and development partners receive investment propositions, sector and project profiles, funder mapping and targeted engagement. Opportunities from published PPP and National Infrastructure Fund priorities are assessed against commercial, procurement and eligibility requirements.",
      },
      {
        id: "investment-structuring",
        t: "Investment structuring",
        b: "Compare equity, debt, private credit, blended finance, grant capital and suitable project finance structures against cash flows, financing requirements, commercial terms and investor risk allocation. We coordinate qualified legal, tax, finance and regulatory specialists on investment vehicles, documentation, structuring and implementation, as each assignment requires.",
      },
      {
        id: "capital-raising-and-access-to-finance",
        t: "Capital raising and access to finance",
        b: "Businesses, SMEs, cooperatives, social enterprises and infrastructure project sponsors receive capital readiness assessments, financial models, investment cases and funder mapping. Support covers institutional capital, bank debt, private credit, equity, development finance, grants, trade finance and project finance; funding depends on eligibility, diligence and issuer or funder approval.",
      },
      {
        id: "post-investment-support-portfolio-development-and-investor-aftercare",
        t: "Post investment support, portfolio development and investor aftercare",
        b: "After deployment, investors and portfolio companies receive support with performance reporting, investor relations, regulatory and operating barriers, business growth, supplier development, market access and capital mobilisation for further investment. The mandate tracks implementation milestones and commercial opportunities.",
      },
    ],
    who: "Angel investors, venture capital and private equity funds, private debt and private credit funds, infrastructure funds, family offices, pension funds, insurers, impact investors, development finance institutions and strategic corporate investors. We work with foreign, domestic and diaspora investors, businesses, SMEs, SACCOs, cooperatives, project sponsors, developers, EPC contractors, grant makers and development partners.",
    approach: "Accessing investment opportunities often requires reliable local information, an understanding of the approval process, suitable partners and a commercially viable plan. Credence Africa undertakes private sector led investment promotion and coordinates introductions to the relevant government and county institutions where appropriate, including KenInvest, NIFC, EPZA, SEZA and the PPP Directorate. We identify relevant opportunities, including published infrastructure priorities and assess bankability, procurement eligibility and financing pathways; we make no claim to preferential procurement access or guaranteed funding.",
    connected: "Credence Intelligence provides sector and investment research; Credence Public Affairs addresses policy and regulatory barriers; Credence Markets supports business establishment and market access. Credence Engage delivers investor briefings, deal rooms and business forums, while Credence Institute develops investment, governance and cooperative leadership capability.",
    connectedLinks: [
      { label: "Investor Briefings", href: "https://www.credenceengage.com/services/investor-briefings" },
      { label: "Conferences and Summits", href: "https://www.credenceengage.com/services/conferences-summits" },
      { label: "Cooperatives Leadership Academy", href: "https://www.credenceinstitute.ac/pathways/cooperatives-leadership-academy" },
    ],
    faqs: [
      {
        q: "How do you source investment opportunities in Kenya and Africa?",
        a: "We agree the investment criteria, identify prospective enterprises and projects, screen available evidence, prepare an opportunity profile and coordinate management introductions and further diligence.",
      },
      {
        q: "Do you provide infrastructure project finance support?",
        a: "Project Finance and Bankability assesses project economics, contracted revenues, EPC arrangements, risks and financing readiness. We support project promoters preparing for suitable investors, lenders, DFIs or grants.",
      },
      {
        q: "Can you help a foreign investor establish a business in Kenya?",
        a: "Invest Kenya and Investment Setup cover market and site assessment, local partners, legal and tax structuring, permits, licensing and engagement with relevant authorities, including KenInvest and the relevant zones where applicable.",
      },
      {
        q: "Do you raise capital for SMEs, SACCOs and cooperatives?",
        a: "Yes. Investor Ready, Capital Raise, Enterprise Growth Capital and Cooperative Finance address investment readiness, financing strategy, documentation and suitable capital providers.",
      },
      {
        q: "Does Credence Africa provide funding directly?",
        a: "No. Our service is investment sourcing, structuring and capital mobilisation. Each investor, lender or grant maker makes its own funding decision.",
      },
    ],
    closing: "Invest, establish, raise capital and grow with a structured investment mandate.",
    closingButtons: [
      { label: "I want to invest", href: consultHref("capital", capitalTopics[0]) },
      { label: "I need funding", href: consultHref("capital", capitalTopics[1]) },
    ],
  },
  "public-affairs": {
    name: "Credence Public Affairs",
    label: "Policy Advocacy",
    card: "Navigate policy and regulation, engage government, contribute to legislation, manage crises and advance reforms affecting businesses and investment.",
    consult: "public-affairs",
    title: "Public Affairs & Policy Advocacy Kenya | Credence Africa",
    description: "Corporate public affairs, lobbying, government relations, legal and regulatory reform, political monitoring and crisis support in Kenya and Africa.",
    h1: "Public Affairs and Policy Advocacy in Kenya and Africa",
    intro: "Credence Africa helps businesses, investors and institutions address the political, regulatory and policy issues affecting operations, investment and growth. Our public affairs practice combines government relations, lobbying, legal and regulatory reform, political intelligence and crisis management. For development institutions and business coalitions, systems thinking informs the design and implementation of reforms that improve market participation and enterprise outcomes.",
    heroButtons: [
      { label: "Discuss a Policy Issue", href: consultHref("public-affairs") },
      { label: "Explore Public Affairs Solutions", href: "#products" },
    ],
    leads: ["public-affairs-desk", "advocacy-blueprint", "crisis-response-desk", "regulatory-pathway", "sector-voice"],
    groups: [
      {
        h3: "Public Affairs and Government Engagement",
        rows: [
          {
            id: "public-affairs-desk",
            t: "Public Affairs Desk",
            d: "Ongoing Public Affairs",
            b: "A dedicated public affairs function for corporates, investors and regulated enterprises. Maintain a live issues register, track political and regulatory developments, prepare executive briefings, coordinate stakeholder engagement and follow agreed milestones.",
          },
          {
            id: "government-relations-gateway",
            t: "Government Relations Gateway",
            d: "Government Engagement",
            b: "Identify the national and county authorities relevant to a business decision, understand their mandates and prepare an engagement plan. Credence Africa coordinates briefings, introductions and substantive meetings through the appropriate channels.",
          },
          {
            id: "crisis-response-desk",
            t: "Crisis Response Desk",
            d: "Crisis Management",
            b: "Respond to a policy, regulatory or stakeholder issue threatening a project, reputation or business continuity. Assess exposure, set response priorities, develop messages and manage coordinated engagement, with a clear record of actions and deadlines.",
          },
          {
            id: "advocacy-blueprint",
            t: "Advocacy Blueprint",
            d: "Policy Advocacy",
            b: "Develop an evidence-based position on a defined policy or legislative issue. Receive an analysis of the decision process, stakeholder map, advocacy materials, public participation submissions and a practical engagement plan.",
          },
          {
            id: "sector-voice",
            t: "Sector Voice",
            d: "Industry Advocacy",
            b: "Turn shared industry challenges into a common policy agenda. Convene affected businesses, document their evidence, agree reform priorities and coordinate submissions and collective engagement with decision makers.",
          },
        ],
      },
      {
        h3: "Policy and Legal Reform",
        rows: [
          {
            id: "reform-accelerator",
            t: "Reform Accelerator",
            d: "Reform Campaigns",
            b: "Advance a specific regulatory, legislative or public policy reform through a structured campaign. Develop a coalition, conduct consultations, prepare the evidence and advocacy materials and monitor progress against implementation milestones.",
          },
          {
            id: "policy-reform-blueprint",
            t: "Policy Reform Blueprint",
            d: "Legal Reform",
            b: "Review existing laws, regulations and administrative rules, assess their economic implications and design practical reforms. Credence Africa brings together legal analysis from qualified counsel, legislative proposals and policy implementation planning.",
          },
        ],
      },
      {
        h3: "Market Systems and Institutional Development",
        rows: [
          {
            id: "business-environment-reset",
            t: "Business Environment Reset",
            d: "Business Environment",
            b: "Diagnose licensing, tax, regulatory, administrative and institutional barriers that constrain enterprise growth or investment. Develop targeted improvements with the affected businesses and responsible institutions.",
          },
          {
            id: "market-systems-catalyst",
            t: "Market Systems Catalyst",
            d: "Market Systems",
            b: "Map market actors, incentives, relationships and constraints. Design practical interventions that strengthen supplier and buyer linkages, enterprise performance, competition and sustained participation in markets.",
          },
          {
            id: "institutional-capability-program",
            t: "Institutional Capability Program",
            d: "Institutional Strengthening",
            b: "Improve governance, administrative processes, delivery systems and coordination. Identify capability gaps, agree an improvement plan and support execution in institutions working on investment, enterprise, trade or development.",
          },
          {
            id: "private-sector-growth-program",
            t: "Private Sector Growth Program",
            d: "Private Sector Development",
            b: "Design targeted initiatives that strengthen business competitiveness, capital access, supply chains and market participation. Define who benefits, the interventions, delivery partners and how commercial outcomes will be measured.",
          },
          {
            id: "economic-growth-blueprint",
            t: "Economic Growth Blueprint",
            d: "Economic Development",
            b: "Develop a sector, regional or institutional economic growth plan grounded in commercial opportunities and market constraints. Set investment, trade, enterprise, employment and implementation priorities.",
          },
          {
            id: "development-delivery-program",
            t: "Development Delivery Program",
            d: "Development Programs",
            b: "Commission an end-to-end development program design and delivery mandate. Build a theory of change, participant selection, partner framework, workplan and results measurement around the intended enterprise or economic outcome.",
          },
        ],
      },
      {
        h3: "Regulatory and Political Communications",
        rows: [
          {
            id: "regulatory-pathway",
            t: "Regulatory Pathway",
            d: "Regulatory Strategy",
            b: "Map regulatory obligations, upcoming changes, exposure and engagement priorities for a regulated business or sector. Develop response material, consultation submissions and a practical compliance and implementation plan.",
          },
          {
            id: "policy-voice",
            t: "Policy Voice",
            d: "Political Communications",
            b: "Communicate a defined policy or regulatory issue with the relevant audiences. Develop evidence-based messages, executive communication, spokesperson preparation, media engagement and stakeholder material.",
          },
        ],
      },
    ],
    services: [
      {
        id: "corporate-public-affairs-and-government-relations",
        t: "Corporate public affairs and government relations",
        b: "Help executives understand the public policy, political and regulatory environments in which they operate. Map decision makers across Parliament, national ministries, county governments, county assemblies, regulators and other stakeholders; plan engagement, prepare executive briefings and coordinate appropriate government relations.",
      },
      {
        id: "political-legislative-and-regulatory-monitoring",
        t: "Political, legislative and regulatory monitoring",
        b: "Track national and county legislation, parliamentary and regulatory processes, finance bills, proposals, licensing changes and political developments. Credence Intelligence contributes political economy, country and geopolitical risk analysis, stakeholder and power mapping, scenario planning and timely assessments of the commercial consequences.",
      },
      {
        id: "lobbying-and-policy-advocacy",
        t: "Lobbying and policy advocacy",
        b: "Develop defensible positions and legislative engagement strategies for corporations, investors, associations and coalitions pursuing change. Scope includes lobbying, public participation, policy submissions and sector advocacy on county laws, levies, licensing, tax, excise, regulation and barriers to investment and trade.",
      },
      {
        id: "crisis-and-issues-management-and-political-communications",
        t: "Crisis and issues management and political communications",
        b: "Respond to adverse government decisions, policy change, regulatory interventions, stakeholder conflict and reputational issues affecting business continuity. Agree the exposure, response, decision makers, communications and milestones; where strategic litigation is relevant, we work alongside the client's qualified counsel, adding commercial impact evidence and public affairs strategy.",
      },
      {
        id: "public-policy-design-and-legal-and-regulatory-reform",
        t: "Public policy design and legal and regulatory reform",
        b: "Design economic, business and public policy reforms based on regulatory and institutional diagnostics. Assess existing legislation, economic effects and reform options; develop policy and legal proposals, consult affected stakeholders and coordinate practical implementation with the institutions responsible.",
      },
      {
        id: "systems-transformation-business-environment-and-market-systems-development",
        t: "Systems transformation, business environment and market systems development",
        b: "Identify how rules, institutions, incentives, administrative processes, value chains and actor relationships constrain markets. Develop systems change interventions that improve the conditions for enterprises, investment and trade, rather than limiting assignments to individual projects. Measure relevant policy and market outcomes.",
      },
      {
        id: "institutional-strengthening-development-program-design-and-implementation",
        t: "Institutional strengthening, development program design and implementation",
        b: "Design and deliver business-oriented development interventions for DFIs, NGOs, development agencies, philanthropic foundations and industry bodies. Strengthen institutional capability, governance and delivery processes; coordinate partners, mobilise enterprise participation and track implementation, markets accessed, incomes and employment.",
      },
      {
        id: "regulatory-affairs-and-regulatory-strategy",
        t: "Regulatory affairs and regulatory strategy",
        b: "Assess regulatory requirements, exposure and commercial consequences for regulated businesses and investors. Provide regulatory strategy, direct institutional engagement, consultation and response materials, filings and implementation support, working with qualified counsel where legal advice is needed.",
      },
      {
        id: "political-and-strategic-communications",
        t: "Political and strategic communications",
        b: "Prepare communication strategies, policy messages, executive briefings, spokesperson material and stakeholder engagement for public policy, political, corporate and institutional issues. Ground communication in the facts, decision process and objectives.",
      },
    ],
    who: "Corporates, regulated enterprises, investors, chambers, industry associations, sector coalitions, DFIs, development agencies, NGOs, foundations and philanthropies pursuing reforms that affect businesses and enterprise. Government institutions and regulators participate as stakeholders in relevant reform and implementation assignments.",
    approach: "When a county levy, proposed regulation or national policy creates a commercial barrier, the right response begins with understanding the legal decision process, affected businesses and material economic impact. Credence Public Affairs develops the evidence, coordinates positions and engagements and supports legislative and regulatory responses and works alongside qualified counsel where litigation is relevant.",
    connected: "Credence Intelligence tracks laws, policy, political economy and sector developments. Capital and Investment and Credence Markets address the practical investment and trade implications. Credence Engage convenes industry roundtables, associations and stakeholder forums; Credence Institute develops institutional and leadership capability.",
    connectedLinks: [
      { label: "Association and Chamber Events", href: "https://www.credenceengage.com/services/association-chamber-events" },
      { label: "Development Partner Events", href: "https://www.credenceengage.com/services/ngo-development-events" },
      { label: "Corporate Training", href: "https://www.credenceinstitute.ac/corporate-training" },
    ],
    faqs: [
      {
        q: "What does a public affairs consultancy in Kenya do?",
        a: "Our public affairs practice helps clients understand government and regulatory decisions, engage responsible institutions, advance evidence-based positions, manage issues and support reforms.",
      },
      {
        q: "Do you help businesses engage county governments?",
        a: "Yes. Our work includes county legislation, finance bills, business licensing, levies, public participation and the regulatory and commercial implications of county decisions.",
      },
      {
        q: "Can you support legal and regulatory reform?",
        a: "Yes. Policy Reform Blueprint and Regulatory Pathway bring together policy evidence, legal analysis from qualified counsel, reform proposals, submissions, regulatory engagement and implementation support.",
      },
      {
        q: "Do you handle corporate crises and policy disputes?",
        a: "Crisis Response Desk coordinates exposure assessment, issue priorities, stakeholder engagement and communications, including policy work and coordination with qualified counsel where appropriate.",
      },
      {
        q: "Do you work with development partners and industry associations?",
        a: "Yes. We support collective business advocacy, private sector development, institutional strengthening and market systems interventions that improve the conditions in which enterprises operate.",
      },
    ],
    closing: "Commission public affairs, policy advocacy or regulatory support around a defined commercial or institutional objective.",
    closingButtons: [
      { label: "Discuss a Policy Issue", href: consultHref("public-affairs") },
    ],
  },
  "trade-growth": {
    name: "Credence Markets",
    label: "Market Access",
    card: "Enter, establish and grow in African markets; expand across Africa, structure trade, source buyers and suppliers and export to global markets.",
    consult: "trade",
    title: "Market Entry & Trade Support Kenya | Credence Africa",
    description: "Enter, grow and trade across African markets. Find buyers, distributors and suppliers, structure trade, prepare exports and reach global markets.",
    h1: "Market Entry and Trade Support in Kenya and Africa",
    intro: "Credence Markets helps international businesses establish, grow and scale in Kenya and African markets. We support African businesses expanding across the continent, exporters seeking global markets and buyers and suppliers trading across borders. Market entry, trade structuring, commercial establishment, buyer and distributor sourcing and export support are delivered through four distinct solutions.",
    heroButtons: [
      { label: "Discuss Market Entry or Trade", href: consultHref("trade") },
      { label: "Explore Market Solutions", href: "#products" },
    ],
    groups: [
      {
        id: "access-africa",
        h3: "Access Africa",
        d: "Looking to do business in Africa? Start from Kenya.",
        rows: [
          {
            id: "market-entry-blueprint",
            t: "Market Entry Blueprint",
            d: "Market Entry Planning",
            b: "Determine where to enter, how to reach customers and which regulations, costs and partners shape your entry strategy. Receive a market entry plan with target segments, buyer and partner mapping, route options and next steps.",
          },
          {
            id: "market-setup-system",
            t: "Market Setup System",
            d: "Local Establishment",
            b: "Set up a viable operating presence in your chosen African market. Assess the entity, licences, distributor or local partner model, premises and supply chain arrangements and prepare the establishment roadmap.",
          },
          {
            id: "market-launch-engine",
            t: "Market Launch Engine",
            d: "Commercial Launch",
            b: "Turn a market entry plan into buyer meetings, introduction opportunities and launch activities. Coordinate target customers, local partners, distribution relationships and the first stages of commercial activation.",
          },
          {
            id: "market-command",
            t: "Market Command",
            d: "Market Management",
            b: "Maintain an active presence after launch. Receive ongoing local intelligence, commercial relationship support, distribution development and practical responses to market or regulatory changes.",
          },
        ],
      },
      {
        id: "scale-africa",
        h3: "Scale Africa",
        d: "Already doing business in Africa? Expand across Africa.",
        rows: [
          {
            id: "regional-scaling-blueprint",
            t: "Regional Scaling Blueprint",
            d: "Regional Expansion",
            b: "Select the next African markets using demand, competition, entry costs, operating requirements and risk. Develop a prioritised expansion plan with the decisions and capabilities needed to enter each market.",
          },
          {
            id: "multi-market-expansion-system",
            t: "Multi Market Expansion System",
            d: "Multi Market Setup",
            b: "Plan operations, distributors, local partners, regulatory arrangements and supply routes for expansion across several African markets. Sequence establishment and implementation according to resources and commercial priorities.",
          },
          {
            id: "market-development-engine",
            t: "Market Development Engine",
            d: "Market Development",
            b: "Grow sales and commercial partnerships in new African markets. Identify qualified buyers, distributors and market opportunities and support conversion, account development and regional execution.",
          },
          {
            id: "growth-command",
            t: "Growth Command",
            d: "Regional Growth",
            b: "Coordinate multi market performance, relationships, pipeline development and emerging opportunities from a continuing expansion mandate.",
          },
        ],
      },
      {
        id: "go-global",
        h3: "Go Global",
        d: "Ready to reach global markets? Export beyond Africa.",
        rows: [
          {
            id: "global-markets-blueprint",
            t: "Global Markets Blueprint",
            d: "Export Strategy",
            b: "Identify international markets beyond Africa with viable demand, channel and pricing opportunities. Develop an export strategy covering customer profiles, compliance requirements, competitiveness and routes to market.",
          },
          {
            id: "global-structuring-framework",
            t: "Global Structuring Framework",
            d: "Export Structuring",
            b: "Prepare commercial, distribution and contracting structures for international trade. Consider pricing, product standards, export readiness, documentation, tax and regulatory requirements and delivery models.",
          },
          {
            id: "global-access-engine",
            t: "Global Access Engine",
            d: "Global Buyers",
            b: "Source and screen suitable international buyers, agents, distributors and commercial partners. Coordinate credible introductions, business meetings and follow-up around the agreed product and market.",
          },
          {
            id: "global-command",
            t: "Global Command",
            d: "Export Growth",
            b: "Develop and sustain overseas commercial relationships through continuing export support, market intelligence, distribution development and expansion planning.",
          },
        ],
      },
      {
        id: "trade-africa",
        h3: "Trade Africa",
        d: "Trading within Africa? Reach new African buyers and suppliers.",
        rows: [
          {
            id: "trade-structuring-framework",
            t: "Trade Structuring Framework",
            d: "Trade Structuring",
            b: "Assess the commercial terms, import and export requirements, trade routes, supply capacity, documentation and transaction risks for cross-border trade. Prepare a practical trade plan before committing inventory or capital.",
          },
          {
            id: "supply-chain-system",
            t: "Supply Chain System",
            d: "Supplier Networks",
            b: "Source suitable suppliers, freight and logistics partners and design a viable supply chain. Assess landed costs, operational readiness, warehousing, transport and trade documentation.",
          },
          {
            id: "trade-activation-engine",
            t: "Trade Activation Engine",
            d: "Trade Connections",
            b: "Identify buyers, suppliers and distributors for defined regional or international trade requirements. Coordinate meetings and commercial follow-up to help enterprises establish new trading relationships.",
          },
          {
            id: "trade-command",
            t: "Trade Command",
            d: "Trade Operations",
            b: "Maintain trading relationships, monitor trade performance and address operational impediments, supply disruptions and evolving market requirements.",
          },
        ],
      },
      {
        id: "specialised-trade-solutions",
        h3: "Specialised Trade Solutions",
        rows: [
          {
            id: "export-ready",
            t: "Export Ready",
            d: "Export Readiness",
            b: "Assess a business's products, standards, packaging, production capacity, pricing and target markets. Prepare a practical export readiness and market access plan.",
          },
          {
            id: "trade-connect",
            t: "Trade Connect",
            d: "Business Matchmaking",
            b: "Find relevant buyers, suppliers, distributors and commercial partners for a specified product and geography. Receive a screened counterpart list and coordinated commercial introductions.",
          },
          {
            id: "export-operations",
            t: "Export Operations",
            d: "Export Processing",
            b: "Coordinate the processing, value addition, packaging, standards, certification and documentation that goods need for export. Plan the steps required for shipment, customs and logistics.",
          },
          {
            id: "source-global",
            t: "Source Global",
            d: "International Sourcing",
            b: "Identify and assess suitable international suppliers. Compare product fit, production capability, pricing, payment terms, import requirements and landed cost before establishing supply arrangements.",
          },
          {
            id: "exporter-development-program",
            t: "Exporter Development Program",
            d: "Exporter Development",
            b: "Design and deliver export promotion and development programs for groups of enterprises, covering diagnostics, export readiness, market intelligence, business coaching, buyer linkages and measurable commercial outcomes.",
          },
        ],
      },
    ],
    services: [
      {
        id: "market-access-for-international-businesses-entering-africa",
        t: "Market access for international businesses entering Africa",
        b: "International manufacturers, suppliers, investors and service companies entering Kenya or Africa receive market entry research, demand and competition analysis, buyer and distributor sourcing, local partner assessment, establishment support, distribution planning and launch execution. Identify the right market, commercial model and resources before committing capital.",
      },
      {
        id: "business-expansion-within-africa",
        t: "Business expansion within Africa",
        b: "Enter and grow in new African markets with a regional expansion plan that identifies market priorities, sector and demand conditions, local partnerships, distribution channels, commercial establishment, operating requirements and implementation milestones. Support multi-country execution and ongoing market development.",
      },
      {
        id: "global-market-access-for-african-exporters",
        t: "Global market access for African exporters",
        b: "Help Kenyan and African exporters reach buyers outside Africa. Assess export readiness, overseas demand, target markets, product standards, packaging, documentation, pricing and trade economics; source buyers and distributors and coordinate export processing, value addition, shipment preparation and market development.",
      },
      {
        id: "intra-african-trade-import-support-and-international-sourcing",
        t: "Intra African trade, import support and international sourcing",
        b: "Connect African buyers, suppliers and distributors across borders. Assess trade terms, routes, import/export requirements, landed cost, supplier capacity, warehousing, freight, rules of origin and documentation; address trade barriers and supply chain arrangements, including sourcing from markets outside Africa.",
      },
      {
        id: "institutional-trade-and-exporter-development-programs",
        t: "Institutional trade and exporter development programs",
        b: "Design and deliver private sector trade promotion, export development and supplier-linkage programs with businesses, chambers, associations, development partners and trade institutions. Combine export readiness, trade intelligence, partner sourcing, trade delegations, buyer meetings and practical follow-up; track orders, contracts and repeat trade.",
      },
    ],
    who: "International companies, multinational market-entry teams, investors, manufacturers, exporters, importers, distributors, buyers, agricultural enterprises, SMEs and cooperatives. Institutional mandates include business chambers, trade associations, development partners, financial institutions and exporter development programs.",
    approach: "Successful entry into a new market depends on demand, price, distribution, customer access, regulatory requirements and the economics of moving products across borders. Credence Africa develops commercial linkages and coordinates market entry, export promotion, trade delegations, supply chain and partner engagement using appropriate channels, including relevant trade and investment institutions.",
    connected: "Credence Intelligence supplies market entry studies and trade intelligence. Capital and Investment supports trade financing readiness and investor establishment; Public Affairs addresses regulatory barriers. Credence Engage organises trade delegations, exhibitions and buyer meetings. Credence Institute develops distribution, export and regional trade capability.",
    connectedLinks: [
      { label: "Exhibitions and Expos", href: "https://www.credenceengage.com/services/exhibitions-expos" },
      { label: "Product Launches", href: "https://www.credenceengage.com/services/product-launches" },
      { label: "Africa Distribution Playbook", href: "https://www.credenceinstitute.ac/programs/africa-distribution-playbook" },
    ],
    faqs: [
      {
        q: "How do foreign companies enter Kenya and African markets?",
        a: "Access Africa supports country and sector assessment, buyer and partner sourcing, commercial establishment, distribution, regulatory requirements and market launch.",
      },
      {
        q: "How can an African business expand into other African countries?",
        a: "Scale Africa develops a regional expansion plan, assesses markets, sources local partners and coordinates market development and multi market operations.",
      },
      {
        q: "Do you find export buyers outside Africa?",
        a: "Go Global and Global Access Engine identify target markets, suitable buyers, distributors and agents and support commercial introductions and export readiness.",
      },
      {
        q: "Can you assist with imports and cross-border trade?",
        a: "Trade Africa supports intra African trade and international sourcing, trade structuring, supplier and buyer matching, documentation and logistics coordination.",
      },
      {
        q: "Do you implement exporter development programs?",
        a: "Yes. Exporter Development Program combines enterprise diagnostics, export readiness, market intelligence, buyer linkages and results measurement for a defined cohort.",
      },
    ],
    closing: "Choose the market solution that fits your stage of growth.",
    closingButtons: [
      { label: "Discuss Market Entry or Trade", href: consultHref("trade") },
    ],
  },
  "enterprise-development": {
    name: "Credence Enterprise Development",
    label: "Enterprise Growth",
    card: "Design enterprise support programs, accelerators, incubators and fellowships; develop business models, suppliers, management capability and commercial growth. We also support SACCOs and cooperatives to grow.",
    consult: "enterprise",
    title: "Enterprise Development Programs Kenya | Credence Africa",
    description: "Deliver enterprise development programs, accelerators, incubators, fellowships and supplier development. Support SME growth, capital and market readiness.",
    h1: "Enterprise Development Programs in Kenya and Africa",
    intro: "Credence Africa develops and delivers enterprise and entrepreneurship support programs, accelerators, incubators, fellowships and supplier development initiatives. Companies, investors and development partners commission structured interventions that help entrepreneurs and business leaders improve operations, commercialise ideas, access investment and markets and scale competitive enterprises.",
    heroButtons: [
      { label: "Commission an Enterprise Program", href: consultHref("enterprise") },
      { label: "Explore Enterprise Products", href: "#products" },
    ],
    groups: [
      {
        h3: "Enterprise Support and Entrepreneurship Programs",
        rows: [
          {
            id: "enterprise-impact-program",
            t: "Enterprise Impact Program",
            d: "Enterprise Programs",
            b: "Design and deliver enterprise support programs around identified market, management and financing barriers. Recruit participants, diagnose business needs, implement targeted support, coordinate mentors and partners and report progress against agreed outcomes.",
          },
          {
            id: "enterprise-launchpad",
            t: "Enterprise Launchpad",
            d: "Business Incubation",
            b: "Help founders validate a business model, test demand, develop products, establish operating and commercial systems and prepare for launch through structured incubation, coaching and market testing.",
          },
          {
            id: "business-leadership-fellowship",
            t: "Business Leadership Fellowship",
            d: "Entrepreneur Leadership",
            b: "Develop fellowships for business owners and leaders combining practical business learning, mentorship, peer exchange, commercial problem solving and an enterprise growth agenda.",
          },
          {
            id: "investment-ready-accelerator",
            t: "Investment Ready Accelerator",
            d: "Capital Readiness",
            b: "Run cohorts for businesses preparing for investment or scale. Diagnose growth and financing barriers, build financial and business plans, strengthen management capability and coordinate relevant market and investor introductions.",
          },
        ],
      },
      {
        h3: "Supplier and Business Growth",
        rows: [
          {
            id: "supplier-growth-program",
            t: "Supplier Growth Program",
            d: "Local Suppliers",
            b: "Identify, diagnose and develop suppliers able to meet institutional and corporate requirements. Strengthen production, standards, procurement readiness and commercial linkages with potential buyers.",
          },
          {
            id: "growth-blueprint",
            t: "Growth Blueprint",
            d: "Growth Planning",
            b: "Identify the commercial opportunities, markets, operating improvements and capital required to grow a business. Develop a practical expansion agenda with responsibilities, resources and performance measures.",
          },
          {
            id: "commercialisation-lab",
            t: "Commercialisation Lab",
            d: "Business Commercialisation",
            b: "Test customer needs and demand, validate business models, refine pricing and revenue strategies and prepare products or services for commercial launch.",
          },
          {
            id: "product-innovation-lab",
            t: "Product Innovation Lab",
            d: "Product Innovation",
            b: "Improve or develop a product or service using customer evidence, feasibility assessment, commercial testing, positioning and launch planning.",
          },
          {
            id: "enterprise-performance-program",
            t: "Enterprise Performance Program",
            d: "Operating Performance",
            b: "Assess operating models, systems, management practices and performance bottlenecks. Develop a practical plan to improve productivity, resilience and commercial performance.",
          },
        ],
      },
      {
        h3: "Cooperative Development",
        rows: [
          {
            id: "cooperative-growth-program",
            t: "Cooperative Growth Program",
            d: "Cooperative Growth",
            b: "Help SACCOs and cooperatives improve member value, product and service design, financing capability, governance, market linkages and commercial growth.",
          },
          {
            id: "cooperatives-leadership-academy",
            t: "Cooperatives Leadership Academy",
            d: "Cooperative Leadership Training",
            b: "A specialist professional education and leadership offering through Credence Institute for SACCO and cooperative boards, executives and departmental leaders. Programs strengthen governance, leadership, enterprise performance, capital mobilisation and institutional capability.",
            links: [
              { label: "Explore Cooperatives Leadership Academy", href: "https://www.credenceinstitute.ac/pathways/cooperatives-leadership-academy" },
            ],
          },
        ],
      },
    ],
    services: [
      {
        id: "enterprise-and-entrepreneurship-support-programs",
        t: "Enterprise and entrepreneurship support programs",
        b: "Commission enterprise support and entrepreneurship programs for a specific group of businesses. Define outcomes and participant criteria, conduct business diagnostics, develop growth plans, coordinate technical assistance, mentors and commercial connections, monitor progress and report measurable results.",
      },
      {
        id: "incubators-accelerators-and-fellowships",
        t: "Incubators, accelerators and fellowships",
        b: "Develop and deliver incubators, accelerators and business leadership fellowships for founders and entrepreneurs. Combine practical learning, business advisory, mentoring, peer networks, demand testing and implementation support around participant needs, with relevant market and financing pathways.",
      },
      {
        id: "business-growth-and-expansion",
        t: "Business growth and expansion",
        b: "Assess the growth opportunities, business model, operating requirements and investment needed to expand. Develop a prioritised growth plan that covers customer acquisition, market entry, capital, commercial relationships, management systems and performance tracking.",
      },
      {
        id: "business-model-development-and-commercialisation",
        t: "Business model development and commercialisation",
        b: "Build commercially viable business models and take promising ideas, intellectual property, products and services to market. Test demand, define customer profiles, pricing and revenue models, assess costs and channels and prepare practical market launch and commercialisation plans.",
      },
      {
        id: "product-and-service-innovation",
        t: "Product and service innovation",
        b: "Use evidence about customer needs and market opportunities to develop or improve products and services. Assess feasibility, operating requirements, competitive positioning, costs, pricing and value proposition, test with prospective users and prepare a launch plan.",
      },
      {
        id: "enterprise-performance-operational-capability-and-resilience",
        t: "Enterprise performance, operational capability and resilience",
        b: "Diagnose operating and management barriers that affect productivity, commercial performance and resilience. Strengthen systems, processes, management reporting, service delivery and capacity to pursue growth and manage changing market conditions.",
      },
      {
        id: "supplier-development-cooperative-enterprise-development-and-market-readiness",
        t: "Supplier development, cooperative enterprise development and market readiness",
        b: "Develop capable local suppliers and cooperative enterprises. Support supplier qualification, procurement readiness, market linkages, product and service development, member value, business governance and enterprise growth. The Cooperatives Leadership Academy at Credence Institute builds the management and governance capability needed to implement these improvements.",
      },
    ],
    who: "Corporates, foundations, DFIs, banks and other financial institutions, investors, portfolio companies, development agencies, NGOs, industry associations, entrepreneurs, SMEs, SACCOs, cooperatives and business leaders.",
    approach: "Enterprise support programs deliver value when they address the actual barriers to business performance. Diagnostics, targeted management support, commercial linkages and capital readiness are built into the program, with a clear view of participant outcomes such as sales, new markets, contracts, income and jobs.",
    connected: "Credence Capital and Investment develops financing readiness and capital mobilisation; Credence Markets supports buyer and supplier linkages; Credence Intelligence researches program outcomes. Credence Institute delivers professional learning, executive education and Cooperatives Leadership Academy programs. Credence Engage convenes enterprise showcases, business forums and stakeholder events.",
    connectedLinks: [
      { label: "Entrepreneurship Academy", href: "https://www.credenceinstitute.ac/pathways/entrepreneurship-academy" },
      { label: "Cooperatives Leadership Academy", href: "https://www.credenceinstitute.ac/pathways/cooperatives-leadership-academy" },
      { label: "Executive Education and Leadership", href: "https://www.credenceinstitute.ac/pathways/executive-education-and-leadership-academy" },
      { label: "Exhibitions and Expos", href: "https://www.credenceengage.com/services/exhibitions-expos" },
    ],
    faqs: [
      {
        q: "Do you design and implement enterprise development programs in Kenya?",
        a: "Yes. Enterprise Impact Program covers program design, participant recruitment, assessments, coaching, technical assistance, partner coordination, implementation and results measurement.",
      },
      {
        q: "Can you run an accelerator or incubator for a corporate or development partner?",
        a: "Enterprise Launchpad and Investment Ready Accelerator are designed around enterprise stage, intended outcomes, funding needs and market readiness.",
      },
      {
        q: "Do you work with established businesses?",
        a: "Growth Blueprint, Commercialisation Lab, Product Innovation Lab and Enterprise Performance Program support established businesses and portfolio companies seeking practical growth and operational improvement.",
      },
      {
        q: "Do you support SACCO and cooperative growth?",
        a: "Cooperative Growth Program helps SACCOs and cooperatives develop products, improve member value, strengthen operations and expand markets. Cooperatives Leadership Academy complements this through leadership and governance training.",
      },
      {
        q: "Can programs connect participants to finance and markets?",
        a: "Yes. Appropriate capital readiness, buyer and supplier linkages and investment or trade work can be included in the program design through the complementary Credence practices.",
      },
    ],
    closing: "Develop an enterprise program or business growth mandate with clear commercial outcomes.",
    closingButtons: [
      { label: "Commission an Enterprise Program", href: consultHref("enterprise") },
    ],
  },
  research: {
    name: "Credence Intelligence",
    label: "Market Intelligence",
    card: "Commission market and investment research, sector reports, policy monitoring, feasibility studies, program evaluation and recurring intelligence products.",
    consult: "research",
    title: "Market Research & Intelligence Kenya | Credence Africa",
    description: "Commission market research, sector and investment intelligence, policy monitoring, feasibility studies or evaluation in Kenya and African markets.",
    h1: "Market Research and Intelligence in Kenya and Africa",
    intro: "Credence Intelligence by Credence Africa turns research, data and analysis into defined products for businesses, investors and institutions. You can commission research, order reports and data or subscribe to our intelligence products. Our work covers capital markets, financial sectors, market access, trade, policy and regulation, enterprise growth and development outcomes. Kenya is our research base. For any other market, we agree the coverage and sources before work starts.",
    heroButtons: [
      { label: "Commission Research", href: consultHref("research") },
      { label: "Explore Intelligence Products", href: "#products" },
    ],
    leads: ["credence-policy-and-markets", "credence-financing-sector", "entrepreneur-perspectives", "africa-intel-kenya"],
    groups: [
      {
        h3: "Our Research Collections",
        rows: [
          {
            id: "credence-policy-and-markets",
            t: "Credence Policy and Markets",
            d: "Policy Intelligence",
            b: "Follow policy, legislation, political economy, regulation, economic conditions and changes affecting markets. The collection includes policy alerts, reports and research on barriers to investment, trade and enterprise.",
          },
          {
            id: "credence-financing-sector",
            t: "Credence Financing Sector",
            d: "Capital and Finance",
            b: "Explore banking, fintech, payments, insurance, cooperative finance, private markets, capital raising, institutional investment and capital markets in Kenya and African markets. Research focuses on financing conditions, products, regulation, capital providers and investment opportunities.",
          },
          {
            id: "entrepreneur-perspectives",
            t: "Entrepreneur Perspectives",
            d: "Growing and Scaling",
            b: "Understand how African enterprises start, trade, access capital, innovate, enter markets and scale. Research covers entrepreneurship, growth pathways, commercialisation, value chains and cooperative enterprise. Explore corresponding founder conversations and enterprise features on Credible Perspectives.",
            links: [
              { label: "Explore Credible Perspectives", href: "https://perspectives.credence.africa/" },
            ],
          },
        ],
      },
      {
        h3: "Shared Research, Publications and Intelligence",
        rows: [
          {
            id: "africa-intel-kenya",
            t: "Africa Intel Kenya",
            d: "Monthly Intelligence",
            b: "A shared monthly intelligence edition covering enterprise finance, market entry, trade and a rotating sector module, organised through the three research collections. Request a sample edition or an institutional subscription. The three-month Quarterly Intelligence Pilot is an access term of Africa Intel, not a separate publication.",
            buttons: [
              { label: "Request a subscription", href: consultHref("research", "Africa Intel Kenya") },
            ],
          },
          {
            id: "credence-intelligence-briefs",
            t: "Credence Intelligence Briefs",
            d: "Executive Intelligence",
            b: "Request a concise decision brief on a defined market, policy, investment or sector question. Receive the relevant evidence, implications, material gaps and practical questions for management.",
          },
          {
            id: "credence-sector-reports",
            t: "Credence Sector Reports",
            d: "Sector Research",
            b: "Order sector reports covering demand, market structure, value chains, competition, commercial economics, regulation and opportunities. Each available edition states its market, period and research method.",
            buttons: [
              { label: "Request to buy", href: consultHref("research", "Credence Sector Reports") },
            ],
          },
          {
            id: "credence-market-pulse",
            t: "Credence Market Pulse",
            d: "Market Signals",
            b: "Follow changes in demand, competition, market conditions, business developments and trade across a defined geography. Product editions identify the signals monitored and their relevance to commercial decisions.",
            buttons: [
              { label: "Request a subscription", href: consultHref("research", "Credence Market Pulse") },
            ],
          },
          {
            id: "credence-policy-monitor",
            t: "Credence Policy Monitor",
            d: "Policy Monitoring",
            b: "Follow national and county legislation, regulatory changes, public policy and political developments affecting investment, trade and businesses. Monitor the status, timing and likely commercial implications of each development.",
            buttons: [
              { label: "Request a subscription", href: consultHref("research", "Credence Policy Monitor") },
            ],
          },
          {
            id: "credence-capital-monitor",
            t: "Credence Capital Monitor",
            d: "Investment Intelligence",
            b: "Track capital providers, investment activity, financing conditions, sector trends and opportunities. Coverage supports institutional research and investment committee decisions.",
            buttons: [
              { label: "Request a subscription", href: consultHref("research", "Credence Capital Monitor") },
            ],
          },
          {
            id: "credence-market-data",
            t: "Credence Market Data",
            d: "Market Data",
            b: "Access curated datasets, industry directories, sector maps and evidence tables where available and licensed, with clear source dates, definitions and coverage.",
            buttons: [
              { label: "Request to buy", href: consultHref("research", "Credence Market Data") },
            ],
          },
          {
            id: "credence-opportunity-tracker",
            t: "Credence Opportunity Tracker",
            d: "Opportunity Intelligence",
            b: "Track relevant investment, financing, procurement, trade, development funding and commercial opportunities, with source links, eligibility, dates and available information.",
            buttons: [
              { label: "Request a subscription", href: consultHref("research", "Credence Opportunity Tracker") },
            ],
          },
        ],
      },
      {
        h3: "Commissioned Research and Intelligence Solutions",
        rows: [
          {
            id: "focused-market-scan",
            t: "Focused Market Scan",
            d: "Decision Research",
            b: "Resolve a defined market question before committing to a full study. Receive a bounded market and competitor overview, evidence table, decision memo and briefing.",
          },
          {
            id: "market-entry-study-and-blueprint",
            t: "Market Entry Study and Blueprint",
            d: "Entry Evidence",
            b: "Compare customer segments, channel options, costs, competitor position and service requirements. Receive an evidence-led market entry blueprint for the named market and audience.",
          },
          {
            id: "trade-intelligence-brief",
            t: "Trade Intelligence Brief",
            d: "Trade Economics",
            b: "Assess a defined product and origin-to-destination corridor, using trade flows, buyer and channel mapping, route costs, access conditions and commercial options.",
          },
          {
            id: "investor-sector-screen",
            t: "Investor Sector Screen",
            d: "Investment Evidence",
            b: "Map the company universe and industry conditions against a fund's investment thesis. Receive a sector assessment, evidence matrix, commercial risks and priority diligence questions.",
          },
          {
            id: "customer-and-competitive-intelligence-study",
            t: "Customer and Competitive Intelligence Study",
            d: "Customer Insights",
            b: "Examine a defined customer, competitor, pricing, procurement or operating decision with agreed data and interview scope. Receive comparison evidence, alternatives and recommended management actions.",
          },
          {
            id: "policy-and-markets-briefing",
            t: "Policy and Markets Briefing",
            d: "Policy Analysis",
            b: "Commission analysis of a defined legal, policy, regulatory, market or institutional question. Receive a status and date check, evidence synthesis, commercial implications, options and an executive briefing. Policy Alert and Policy Brief are shorter formats.",
          },
          {
            id: "research-commission",
            t: "Research Commission",
            d: "Commissioned Research",
            b: "Commission sector, feasibility, baseline, evaluation or policy research, with an agreed protocol, source and evidence collection, structured analysis, report and decision brief.",
          },
          {
            id: "research-outsourcing-sprint",
            t: "Research Outsourcing Sprint",
            d: "Research Delivery",
            b: "Engage a defined research work package for a consultancy, research organisation or development contractor. Commission desk evidence, interview synthesis, data analysis, survey support or a publication component.",
          },
          {
            id: "data-and-evidence-sprint",
            t: "Data and Evidence Sprint",
            d: "Data Analysis",
            b: "Turn a bounded dataset into usable evidence through cleaning, coding, quality checks, source documentation, analysis, a handover file and interpretation.",
          },
          {
            id: "corporate-research-publication",
            t: "Corporate Research Publication",
            d: "Original Research",
            b: "Commission a research-based corporate report or sector publication with a method, executive summary, reviewed charts and approved extracts. Sponsored work is disclosed and defined by agreed research and publication rights.",
          },
          {
            id: "institutional-intelligence-desk",
            t: "Institutional Intelligence Desk",
            d: "Bespoke Intelligence",
            b: "Set recurring coverage questions, geographies and reporting cadence for your management or investment team. Receive bespoke briefings, a dated change log, agreed questions and executive discussions.",
          },
          {
            id: "report-licence",
            t: "Report Licence",
            d: "Licensed Publications",
            b: "Request a cleared, completed report edition and licence appropriate to the team's intended use. Available reports identify their coverage, method and internal circulation terms.",
            buttons: [
              { label: "Request a licence", href: consultHref("research", "Report Licence") },
            ],
          },
          {
            id: "data-licence-and-api",
            t: "Data Licence and API",
            d: "Data Access",
            b: "Request licensed, maintained data. Specify the required records, fields, refresh and usage rights. API access is not available yet. Register interest and future access will depend on dataset coverage and rights.",
            buttons: [
              { label: "Request a data licence", href: consultHref("research", "Data Licence") },
              { label: "Register interest", href: consultHref("research", "API access") },
            ],
          },
        ],
      },
    ],
    services: [
      {
        id: "capital-markets-and-investment-intelligence",
        t: "Capital markets and investment intelligence",
        b: "Understand sectors, prospective investees and capital providers before an investment or financing decision. Research company universes, demand, industry economics, capital markets, investment criteria and financing conditions; map opportunities and evidence needed before diligence or capital allocation.",
      },
      {
        id: "market-sector-and-competitive-intelligence",
        t: "Market, sector and competitive intelligence",
        b: "Commission market, sector, competitor and customer research. Analyse market size, demand, industry structure, pricing, value chains, competitors, channels, trade flows, suppliers and customer behaviour. Use findings to assess commercial viability, market entry and growth choices.",
      },
      {
        id: "political-public-policy-economic-and-regulatory-intelligence",
        t: "Political, public policy, economic and regulatory intelligence",
        b: "Track national and county public policy, legislative, regulatory, political and economic developments. Prepare country risk, geopolitical and political economy analysis, stakeholder mapping, investment climate research and regulatory assessments that explain material commercial consequences.",
      },
      {
        id: "commissioned-research-feasibility-and-market-assessments",
        t: "Commissioned research, feasibility and market assessments",
        b: "Commission feasibility studies, market assessments, economic and policy impact analysis, data collection and sector research against a defined question. Agree geography, population, source coverage and method; receive evidence, analysis, reports and actionable decision briefs.",
      },
      {
        id: "monitoring-evaluation-learning-and-impact-research",
        t: "Monitoring, evaluation, learning and impact research",
        b: "Develop baselines, monitoring and evaluation frameworks, impact research, learning studies and delivery evidence for development, enterprise and investment programs. Document indicators, methods, assumptions and limitations; distinguish measured results from estimates and interpretation.",
      },
      {
        id: "data-products-publications-and-intelligence-subscriptions",
        t: "Data products, publications and intelligence subscriptions",
        b: "Commission an intelligence desk or choose licensed reports and shared subscriptions on markets, policy, investment or enterprise. Credence Intelligence documents sources, coverage, refresh schedules and licence terms; public research may be published through Credible Perspectives.",
      },
    ],
    who: "Investment teams, fund managers, banks, fintechs, corporate strategy and expansion teams, development agencies, foundations, DFIs, industry associations, NGOs and research organisations seeking evidence for a defined decision, publication or program.",
    approach: "Before a company makes an investment, chooses a distributor or enters a new market, the information it needs must fit the decision. Credence Intelligence defines the question, geography, evidence, research method and deliverables. Published research identifies sources, dates, coverage and material limitations; commissioned research follows agreed confidentiality and publication terms.",
    connected: "Credible Perspectives publishes cleared research and analysis for its editorial audiences. Credence Engage supports public report launches, business forums and research-led discussions. Credence Institute develops research and data capability. Capital and Investment, Public Affairs, Markets and Enterprise Development use commissioned intelligence to inform practical mandates.",
    connectedLinks: [
      { label: "Credible Perspectives", href: "https://perspectives.credence.africa/" },
      { label: "Book and Report Launches", href: "https://www.credenceengage.com/services/book-report-launches" },
      { label: "Conferences and Summits", href: "https://www.credenceengage.com/services/conferences-summits" },
      { label: "Certified Data Analyst Professional", href: "https://www.credenceinstitute.ac/programs/certified-data-analyst-professional-cdap" },
    ],
    faqs: [
      {
        q: "What types of market research do you conduct?",
        a: "Market entry, customer and competitor research, sector studies, trade intelligence, investment screening, feasibility research, primary research and policy and program studies are scoped around the decision and geography.",
      },
      {
        q: "What is the difference between a commissioned study and a subscription?",
        a: "A commissioned study answers a particular client question using agreed methods and deliverables. Shared publications and subscriptions provide defined coverage and edition access; the Institutional Intelligence Desk supports bespoke recurring needs.",
      },
      {
        q: "What does Credence Policy and Markets cover?",
        a: "Policy, legislative and regulatory developments, political economy, market conditions and the implications of reforms for investment, enterprises and trade, with the Credence Policy Monitor and commissioned Policy and Markets Briefing as distinct formats.",
      },
      {
        q: "Do you research SACCOs, fintechs, capital markets and finance?",
        a: "Credence Financing Sector covers financial and capital markets, banking, fintech, insurance, SACCOs, cooperative finance, enterprise capital and investment flows. Capital Monitor and relevant sector reports provide defined intelligence.",
      },
      {
        q: "Can organisations commission and publish research with you?",
        a: "Research Commissions and Corporate Research Publications include methodology, evidence and documented outputs. Credible Perspectives may publish cleared findings, with agreed rights and editorial or sponsor disclosure.",
      },
    ],
    closing: "Commission a study, request a research publication or subscribe to an intelligence product.",
    closingButtons: [
      { label: "Commission Research", href: consultHref("research") },
    ],
  },
  "credible-perspectives": {
    name: "Credible Perspectives",
    label: "Media and Publishing",
    card: "Explore original African business, finance and policy media; commission podcasts, publications, documentaries, executive interviews and event media.",
    consult: "perspectives",
    title: "Corporate Media Production Kenya | Credible Perspectives",
    description: "Explore African business, finance and policy through articles, podcasts and publications. Commission corporate podcasts, films and conference media in Kenya.",
    h1: "Corporate Media Production and Business Media in Kenya and Africa",
    intro: "Credible Perspectives is an independent editorial and professional media platform by Credence Africa. Our vision is to make useful knowledge about African economies, businesses and institutions accessible to the people building, investing in and leading them. Original articles, interviews, explainers and publications explore how businesses grow, capital moves, markets function and public policy affects economic outcomes.",
    heroButtons: [
      { label: "Explore Credible Perspectives", href: "https://perspectives.credence.africa/" },
      { label: "Commission a Studio Project", href: consultHref("perspectives") },
    ],
    productsTitle: "Our Editorial Products and Studios",
    groups: [
      {
        eb: "Independent editorial",
        h3: "Credible Perspectives",
        d: "Original Media",
        links: [
          { label: "Explore Credible Perspectives", href: "https://perspectives.credence.africa/" },
        ],
        rows: [
          {
            id: "credible-insights",
            t: "Credible Insights",
            d: "Business Analysis",
            b: "Read original articles, analysis, expert commentary, business stories and approved research from Credible Perspectives and Credence Intelligence. Follow the companies, markets, policies and decisions shaping African economies.",
          },
          {
            id: "credible-perspectives-podcast",
            t: "Credible Perspectives Podcast",
            d: "Expert Conversations",
            b: "Listen to and watch researched conversations with African business leaders, investors, founders, professionals and specialists. Explore Credible Business and Credible Cooperatives.",
          },
          {
            id: "credible-perspectives-magazine",
            t: "Credible Perspectives Magazine",
            d: "Business Magazine",
            b: "Register interest in the Credible Perspectives Magazine, which will carry thematic features, interviews, business profiles, case studies and sector analysis.",
          },
          {
            id: "credible-perspectives-explainers",
            t: "Credible Perspectives Explainers",
            d: "Complexity Explained",
            b: "Understand financial concepts, business systems, regulations, emerging technologies and sector developments through original written, audio and video explanations.",
          },
          {
            id: "the-credible-dispatch",
            t: "The Credible Dispatch",
            d: "Editorial Newsletter",
            b: "Register interest in The Credible Dispatch, our newsletter for readers following African markets and economic affairs.",
          },
          {
            id: "credible-perspectives-documentaries",
            t: "Credible Perspectives Documentaries",
            d: "Business Stories",
            b: "Register interest in our researched documentaries on enterprise journeys, sector change, institutions, innovation and the people behind them.",
          },
          {
            id: "credible-perspectives-books-and-research-publications",
            t: "Credible Perspectives Books and Research Publications",
            d: "Knowledge Publications",
            b: "Explore our digital books and practical guides and order research reports from Credence Intelligence. Credence Intelligence develops the research and Credible Perspectives publishes it for the public.",
          },
        ],
      },
      {
        eb: "Commissioned and sponsored",
        h3: "Credible Perspectives Studio",
        d: "Create Media for Your Organisation",
        b: "Commission researched corporate podcasts, executive interviews, explainers, documentaries and impact films, corporate publications and strategic communications. Studio develops the content plan, research, scripts, production, editing and agreed publishing assets around your audience and objectives.",
        links: [
          { label: "Commission Corporate Podcast Production", href: "https://perspectives.credence.africa/services/corporate-media-production/corporate-podcasts" },
        ],
        rows: [
          {
            id: "beyond-the-panel",
            t: "Beyond the Panel",
            d: "Event Media",
            b: "Extend the benefits of conferences and business events with in-depth interviews of keynote speakers, panelists, delegates and exhibitors. Record 30 to 45 minute conversations, extended where useful and create B2B introductory videos, features and curated event content before and after the event.",
          },
        ],
      },
    ],
    services: [
      {
        id: "corporate-podcasts-executive-conversations-and-expert-visibility",
        t: "Corporate podcasts, executive conversations and expert visibility",
        b: "Create a corporate podcast, executive interview series or expert visibility program designed around your audience and institutional objectives. Studio develops the format, research, guest preparation, recording, editing, clips, captions and agreed publishing assets, with factual review and rights arrangements.",
      },
      {
        id: "explainers-and-educational-media",
        t: "Explainers and educational media",
        b: "Translate complex products, financial concepts, policy, technology and research findings into useful written, audio or video explanations. Develop scripts, expert interviews, visuals and short educational assets tailored to customers, employees, investors, stakeholders or professional audiences.",
      },
      {
        id: "documentaries-impact-films-and-institutional-storytelling",
        t: "Documentaries, impact films and institutional storytelling",
        b: "Document enterprise journeys, business operations, institutional programs and development outcomes through short or extended films. Studio researches the subject, develops the concept, prepares contributors, undertakes production, edits the film and creates agreed excerpts, with evidence and consent.",
      },
      {
        id: "event-media",
        t: "Beyond the Panel",
        d: "Event Media",
        b: "Give keynote speakers, panelists, delegates, sponsors, exhibitors and founders room to explain the decisions and expertise behind an event. Record researched interviews of typically 30 to 45 minutes, with extended sessions up to one hour where useful. Produce B2B introduction videos, speaker and sponsor features, business and enterprise stories, conference knowledge coverage and a reusable post-event media library. Work before, during and after the event with Credence Engage on the program, filming schedule, delegate experience and commercial connections, subject to participant permissions.",
      },
      {
        id: "commissioned-corporate-publications",
        t: "Commissioned corporate publications",
        b: "Commission annual reports, corporate magazines, stakeholder publications, program reports, thought leadership and digital guides. Studio organises source material, conducts interviews, develops the editorial structure, writes, edits and coordinates publication production and review.",
      },
      {
        id: "pr-media-and-corporate-communications",
        t: "PR, media and corporate communications",
        b: "Develop communications programs around a defined business, institutional or stakeholder objective, including corporate narratives, research-led content, executive commentary, speeches, media materials and engagement. Editorial and commissioned or sponsored material remain clearly identified.",
      },
    ],
    who: "Business leaders, entrepreneurs, investors, specialists, researchers, policy and professional audiences. Studio serves corporate communications and marketing teams, executive teams, associations, development institutions, event organisers, exhibitors and sponsors.",
    approach: "The people with the deepest sector knowledge often spend their time building businesses, undertaking research and leading institutions. Credible Perspectives makes room for substantive conversations and practical explanations. Clients commission Credible Perspectives Studio to produce corporate media for a defined audience and purpose. Our original editorial work stays independent of commissioned or sponsored content.",
    connected: "Credence Intelligence develops research and data products that may be published through Credible Insights. The three thematic research collections connect readers to published evidence; Credence Engage delivers conferences and events and Studio's Beyond the Panel extends their value through researched media and business conversations.",
    connectedLinks: [
      { label: "Credible Perspectives Editorial Platform", href: "https://perspectives.credence.africa/" },
      { label: "Corporate Podcast Production", href: "https://perspectives.credence.africa/services/corporate-media-production/corporate-podcasts" },
      { label: "Conferences and Summits", href: "https://www.credenceengage.com/services/conferences-summits" },
      { label: "Event Production", href: "https://www.credenceengage.com/services/event-production" },
      { label: "Independent Professionals Pathway", href: "https://www.credenceinstitute.ac/pathways/independent-professionals-pathway" },
    ],
    faqs: [
      {
        q: "Can an organisation commission a corporate podcast in Kenya?",
        a: "Yes. Studio develops the audience, format, interview research, episode preparation, production, editing, approved clips, captions and publication assets under an agreed scope.",
      },
      {
        q: "What does Beyond the Panel provide for conferences and events?",
        a: "Research-led interviews with keynote speakers, panelists, attendees, sponsors and exhibitors, usually 30 to 45 minutes, plus business introductions, features and an agreed reusable content library.",
      },
      {
        q: "Does Credible Perspectives publish original research?",
        a: "Credible Insights publishes editorial analysis and cleared research from Credence Intelligence. Each research output retains its sources, method and attribution where applicable.",
      },
      {
        q: "Can we commission a corporate publication or documentary?",
        a: "Studio produces commissioned publications, thought leadership, films, impact documentaries and educational media based on an agreed brief, interview access, factual review and rights.",
      },
      {
        q: "How can I access articles and podcasts?",
        a: "Explore the editorial platform and relevant free or paid collections. Commissioned Studio work follows a distinct enquiry and production process.",
      },
    ],
    closing: "Explore original editorial content or commission a media project for your organisation.",
    closingButtons: [
      { label: "Commission a Studio Project", href: consultHref("perspectives") },
    ],
  },
};

const toPage = (path: string, c: ServiceCopy): ServicePage => ({
  name: c.name,
  label: c.label,
  card: c.card,
  consult: c.consult,
  title: c.title,
  description: c.description,
  jsonLd: {
    "@type": "Service",
    name: c.name,
    serviceType: c.label,
    description: c.description,
    url: `${siteUrl}/services/${path}`,
    provider: { "@type": "Organization", name: "Credence Africa", url: siteUrl },
    areaServed: ["Kenya", "Africa"],
  },
  hero: {
    eyebrow: c.name,
    title: c.h1,
    intro: c.intro,
    crumbs: [{ label: "Services", href: "/services" }, { label: c.name }],
    btn1: c.heroButtons[0],
    btn2: c.heroButtons[1],
    btn3: c.heroButtons[2],
  },
  sections: [
    { type: "products", id: "products", pad: "128px 0", h2: c.productsTitle ?? "Our Products and Packaged Solutions", leads: c.leads, groups: c.groups },
    { type: "ledger", id: "services", dark: true, h2: "Our Services", rows: c.services },
    { type: "split", h2: "Who We Work With", paras: [c.who] },
    { type: "split", h2: "Our Approach", paras: [c.approach] },
    { type: "split", h2: "Connected Services", paras: [c.connected], chips: c.connectedLinks },
    { type: "faq", h2: "Frequently Asked Questions", faqs: c.faqs },
    { type: "cta", p: c.closing, links: c.closingButtons },
  ],
});

/** The navigation, footer, home page, services page and sitemaps all read from here. */
export const servicePages: Record<string, ServicePage> = Object.fromEntries(Object.entries(copy).map(([path, c]) => [path, toPage(path, c)]));

/** Credence Engage's copy, shown on /events around the live listings. */
export const engagePage: SitePage = {
  "title": "Credence Engage | Corporate Event Planning and Conferences in Kenya",
  "description": "Commission corporate events, conferences, MICE programs, launches, exhibitions and institutional convenings with Credence Engage. Explore our event platform.",
  "hero": {
    "title": "Events and convenings built around your objective",
    "intro": "Credence Engage plans and delivers events for organizations that need a clear purpose, the right audience and coordinated execution. Commission a corporate conference, meeting, product launch, exhibition, entertainment event or institutional forum. We shape the event brief around the people attending, the experience you want to create and the work required before, during and after the event.",
    "crumbs": [
      {
        "label": "Services",
        "href": "/services"
      },
      {
        "label": "Credence Engage"
      }
    ],
    "btn1": {
      "label": "Commission an event",
      "href": "https://www.credenceengage.com/plan-your-event"
    },
    "btn2": {
      "label": "Explore events",
      "href": "https://www.credenceengage.com"
    }
  },
  "sections": [
    {
      "type": "statement",
      "lead": "Alongside client commissions, our own event platforms create opportunities to participate, sponsor, exhibit and connect with relevant audiences.",
      "rest": "Choose the route that fits your objective: hire us to manage your event or explore a published event and its participation arrangements."
    },
    {
      "type": "split",
      "id": "client-events",
      "eb": "01",
      "h2": "Commission an event for your organization",
      "paras": [
        "An event should serve a defined institutional or commercial purpose. A corporation may be launching a product or meeting shareholders. An NGO may be convening partners around a funded program. An industry association may need a conference and exhibition. An investor platform may be organizing a briefing or a closed discussion.",
        "Share the purpose, date, location, audience, expected attendance, budget and services required. We will discuss the planning and production scope, client responsibilities and delivery arrangements. You retain a clear view of what is included, what needs separate approval and how the event will be measured."
      ],
      "chips": [
        {
          "label": "Corporate Event Planning",
          "href": "https://www.credenceengage.com/services/corporate-events"
        }
      ],
      "img": {
        "src": "/partners-handshake.jpg",
        "alt": "Two professionals shaking hands"
      }
    },
    {
      "type": "split",
      "eb": "02",
      "h2": "Convene formal and institutional audiences",
      "paras": [
        "The Convene arm supports conferences, summits, AGMs, shareholder meetings, board retreats, investor briefings, cooperative member meetings and policy dialogues. These formats require agenda discipline, speaker coordination, participant management and appropriate protocol.",
        "For formal meetings, the event plan should identify the institution's governance requirements and the responsibilities it retains for notices, resolutions, records and decisions. For a policy or stakeholder forum, define the subject, participants and intended outputs before designing the program. Operational coordination should support the meeting's purpose without replacing the institution's decision-making role."
      ]
    },
    {
      "type": "split",
      "eb": "03",
      "h2": "Plan MICE programs and corporate experiences",
      "paras": [
        "Meetings, incentives, conferences and exhibitions bring together travel, venues, schedules and participant experience. A MICE commission can combine venue coordination, accommodation and transport arrangements, delegate registration, meeting production and programmed activities within the agreed brief.",
        "An executive retreat, a regional sales meeting and a multi-day conference need different operating plans. Agree the geography, participant profile, accessibility needs, supplier responsibilities and contingency arrangements at the planning stage. Where travel or accommodation is included, its booking terms and costs should be visible in the proposal."
      ]
    },
    {
      "type": "split",
      "eb": "04",
      "h2": "Launch products and activate audiences",
      "paras": [
        "The Engage arm connects event production with audience experience. Product launches, brand activations, trade shows, exhibitions and buyer-seller formats can be designed around the product, target customer and commercial objective.",
        "The scope may include event positioning, demonstrations, exhibition layouts, registration, permitted lead capture and post-event reporting. Decide how enquiries will be passed to your team and what follow-up the organization will undertake. Attendance, engagement and qualified enquiries can be measured; commercial results depend on the offer, audience and follow-through."
      ]
    },
    {
      "type": "split",
      "eb": "05",
      "h2": "Produce entertainment and public events",
      "paras": [
        "Entertainment programs, celebrations and public-facing events require a production plan that fits the audience and venue. A commission can cover program coordination, artist and supplier liaison, staging, sound, lighting, registration and on-site operations, with responsibilities agreed in advance.",
        "Neutral political-event logistics can also be scoped as an operational service: venue and stage planning, schedules, transport coordination, registration and event-day delivery. The brief must define the event's operational requirements, permissions and safety arrangements. The commission is for event organization and logistics."
      ]
    },
    {
      "type": "split",
      "id": "owned-events",
      "eb": "06",
      "h2": "Credence Events and participation opportunities",
      "paras": [
        "Credence Events brings together our owned event formats and flagship platforms. Explore the event platform for the specific program, date, location, participation options and current terms. A listed event may offer tickets, sponsorship, exhibition or partnership opportunities, depending on its format.",
        "Organizations considering sponsorship should review the actual package, audience definition, deliverables, branding rights and reporting arrangements. Event-specific commitments should be documented so the sponsor and organizer have the same understanding of the purchase."
      ],
      "chips": [
        {
          "label": "Events",
          "href": "/events"
        }
      ]
    },
    {
      "type": "split",
      "eb": "07",
      "h2": "Credible Networks and continuing engagement",
      "paras": [
        "Community and network formats can sustain discussion and relationships beyond a single event. Where a relevant network is available, discuss its purpose, membership arrangements and participation terms. An institution can also commission a sequence of meetings or an ongoing engagement program around its own audience and objectives."
      ]
    },
    {
      "type": "split",
      "eb": "08",
      "h2": "What your event commission can include",
      "paras": [
        "Agree the required components: concept and program design, venue and supplier coordination, speaker or performer management, delegate registration, event communications, technical production, on-site staffing and post-event reporting. An assignment may include all of these or a selected set.",
        "The proposal should separate management fees, supplier budgets and optional services and set out deposits, approval deadlines and change arrangements. Confirm who owns the event assets, participant records and publication rights. This allows your organization to manage the event as an accountable project."
      ]
    },
    {
      "type": "split",
      "eb": "09",
      "h2": "From event brief to delivery",
      "paras": [
        "We begin with the brief and a discussion of scope. A proposal sets out the operating plan, responsibilities, costs and milestones. Once approved, planning proceeds through documented decisions on venue, program, suppliers and production. Event-day delivery follows the agreed running order. Reporting then reviews the outputs and measures defined in the brief."
      ]
    },
    {
      "type": "faq",
      "h2": "Frequently asked questions",
      "faqs": [
        {
          "q": "Can you manage an event under our organization's brand?",
          "a": "Yes. Client-owned event planning and delivery is a commercial service. The scope can be tailored to the event and the support your organization requires."
        },
        {
          "q": "Do you support conferences and MICE programs?",
          "a": "Yes. Share the meeting or conference purpose, location, delegate profile and travel requirements so the relevant arrangements can be scoped."
        },
        {
          "q": "Can we commission a product launch?",
          "a": "Yes. Explain the product, target audience, desired experience and commercial objectives. Agree demonstrations, production and enquiry handling in the event plan."
        },
        {
          "q": "Can an NGO commission a stakeholder forum?",
          "a": "Yes. Include the program objective, participants, funder requirements and reporting needs so the convening is designed around the institution's brief."
        },
        {
          "q": "Do you handle entertainment events?",
          "a": "Entertainment production can be included in an agreed commission. Program, venue, performer, technical, permission and safety responsibilities must be specified."
        },
        {
          "q": "What does neutral political event logistics include?",
          "a": "It concerns operational event work such as venue arrangements, production, schedules, registration and coordination. The specific services and responsibilities belong in the event brief."
        },
        {
          "q": "How do we attend or sponsor your own events?",
          "a": "Visit the event platform and the individual event page. Review its current date, program, ticket options and sponsorship or exhibition arrangements."
        },
        {
          "q": "How are event management fees quoted?",
          "a": "Fees depend on the planning and delivery scope. The proposal should distinguish the management fee, supplier budget and optional components, with approved payment terms."
        }
      ]
    },
    {
      "type": "cta",
      "h2": "Discuss your event",
      "p": "Tell us the event purpose, audience, date, location, attendance estimate and budget. We will discuss the operating scope and the information needed for a proposal.",
      "links": [
        {
          "label": "Send an event brief",
          "href": "https://www.credenceengage.com/plan-your-event"
        },
        {
          "label": "Email connect@credence.africa",
          "href": "mailto:connect@credence.africa"
        },
        {
          "label": "View the event platform",
          "href": "https://www.credenceengage.com"
        }
      ]
    }
  ]
};
