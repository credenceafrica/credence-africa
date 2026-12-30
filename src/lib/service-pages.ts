// The six core services, from the client's December 2026 copy. Edit freely; it is plain data.
import type { SitePage } from "@/components/site/copy-sections";

/**
 * Keyed by path under /services, in the order the site lists them. The navigation, footer, home page,
 * directory and sitemaps all read from here. `summary` is the paragraph used outside the service's own page.
 * A row or group `id` is a public address (/services/capital-raising#grant-ready): next.config.ts redirects to several.
 */
export type ServicePage = SitePage & { name: string; tagline: string; summary: string };

export const servicePages: Record<string, ServicePage> = {
  "capital-raising": {
    "name": "Credence Capital and Investment",
    "tagline": "Investment Facilitation, Structuring and Capital Raising",
    "summary": "We connect institutional investors and other capital providers to screened and appropriately verified investment opportunities in Kenya and Africa. We provide deal origination, investor advisory, investment facilitation and establishment, investment promotion, investment structuring and capital raising. We also support investors, investee and portfolio companies with post investment performance, expansion and access to further capital.",
    "title": "Investment Facilitation and Capital Raising | Credence Africa",
    "description": "Deal origination, investor advisory, investment facilitation, structuring and capital raising for investors and enterprises in Kenya and across Africa.",
    "hero": {
      "title": "Credence Capital and Investment",
      "tagline": "Investment Facilitation, Structuring and Capital Raising",
      "intro": "Investing in Kenya and Africa requires local market knowledge, credible opportunities, an understanding of policy and commercial conditions and practical support from the investment decision through establishment and operation. Credence Capital and Investment works alongside investors throughout this journey.",
      "crumbs": [
        {
          "label": "Services",
          "href": "/services"
        },
        {
          "label": "Credence Capital and Investment"
        }
      ],
      "btn1": {
        "label": "Discuss an investment mandate",
        "href": "/consult?consult=capital"
      },
      "btn2": {
        "label": "See our packaged solutions",
        "href": "#solutions"
      }
    },
    "sections": [
      {
        "type": "statement",
        "lead": "We originate opportunities, connect investors with suitable investees, provide investment decision support, structure investments and coordinate establishment, implementation and expansion.",
        "rest": "We support foreign and domestic investors establishing or expanding investments in Kenya and Africa, including diaspora investors."
      },
      {
        "type": "split",
        "h2": "Who we work with",
        "paras": [
          "Our principal clients are institutional investors and other capital providers deploying capital: private equity firms, venture capital funds, private debt and private credit funds, pension funds, insurers, family offices, impact investors, development finance institutions, infrastructure funds, angel investors and strategic corporate investors.",
          "We work directly with developers, industrial parks, special economic zones, export processing zones, sector businesses and development institutions to develop investment propositions, attract capital and retain investors. We originate our own private sector investment promotion and project development initiatives, collaborating with investment promotion agencies, counties and other authorities as appropriate. We also support investee and portfolio companies, businesses, SMEs, SACCOs, cooperatives, social enterprises and project sponsors seeking to prepare for and raise capital, strengthen performance and grow."
        ],
        "compact": true,
        "chips": [
          {
            "label": "Investors and Capital Platforms",
            "href": "/who-we-work-with/investors-and-capital-platforms"
          },
          {
            "label": "Foreign Investors",
            "href": "/who-we-work-with/foreign-investors"
          },
          {
            "label": "Cooperatives",
            "href": "/who-we-work-with/cooperatives"
          },
          {
            "label": "Growth-Stage SMEs and Enterprises",
            "href": "/who-we-work-with/growth-stage-smes"
          }
        ]
      },
      {
        "type": "ledger",
        "id": "services",
        "h2": "Our services",
        "groups": [
          {
            "rows": [
              {
                "id": "deal-origination-and-pipeline-development",
                "t": "Deal origination and pipeline development",
                "paras": [
                  "We originate investment opportunities on behalf of capital providers. We work against a defined investor mandate, identifying enterprises and projects in Kenya and Africa that fit the investor's investment objectives, geographic and sector priorities, ticket size, investment stage, preferred instruments, risk and impact criteria. We source, screen and help structure opportunities for fund managers and institutional investors, including opportunities to invest in African SMEs. We connect investors with enterprises and project sponsors whose available information we have screened and verified against agreed criteria."
                ],
                "points": [
                  "Investor mandate definition, investment landscape mapping, proactive opportunity sourcing, including investments in African SMEs and development of enterprise and project pipelines.",
                  "Preliminary screening against investment criteria, verification of available enterprise and project information, identification of material information gaps and preparation of opportunity profiles and qualified shortlists.",
                  "Investor and investee introductions, management meetings, commercial engagement, pipeline updates, opportunity briefings and tracking of the progression of sourced opportunities."
                ]
              },
              {
                "id": "investor-advisory-and-investment-decision-support",
                "t": "Investor advisory and investment decision support",
                "paras": [
                  "We support institutional and other investors in evaluating opportunities before committing capital. We analyse the commercial, market, policy and institutional environment affecting the proposed investment and coordinate the information required for the investor's decision process. Our political economy and country risk analysis helps investment teams assess the regulatory environment, operating conditions and exposure to changes in public policy before investment."
                ],
                "points": [
                  "Country, sector, market and investment climate assessment, demand and competition analysis, investment opportunity evaluation, commercial due diligence, business model and commercial viability assessment.",
                  "Political and regulatory risk, sector policy, material commercial barriers, stakeholder exposure, project economics and impact assessment, including ESG considerations where relevant to the investment mandate.",
                  "Investment briefs, investment committee support materials, analysis of information gaps and transaction milestones, coordination of specialist diligence, counterparties and information requests."
                ]
              },
              {
                "id": "investment-facilitation-and-establishment",
                "t": "Investment facilitation and establishment",
                "paras": [
                  "We accompany foreign and domestic investors from assessing an investment destination through establishment, implementation, operation and expansion. We support the practical issues that affect the investor's ability to establish a business or execute a project in Kenya and across Africa. We provide business and investment facilitation for financial services investors, international financial institutions and development finance institutions, including assessment of the local regulatory environment, establishment requirements and coordination of implementation with the relevant institutions."
                ],
                "points": [
                  "Investment destination, country, sector and location assessment, comparison of establishment options, local feasibility coordination, entry strategy, establishment plan and identification of sites, local partners, service providers and suppliers.",
                  "Establishment requirements and approvals roadmap covering applicable business registration, ownership requirements, tax registration, licences, permits, immigration, investment incentives, utilities and relevant authorities, working with qualified professionals.",
                  "Industrial and manufacturing establishment, industrial parks, special economic zones and export processing zones, including site assessment, operating conditions, logistics, supplier readiness and supply chain coordination.",
                  "Stakeholder mapping, government and agency liaison, coordination of approvals and project dependencies, implementation milestones, resolution of investment bottlenecks and operational establishment."
                ]
              },
              {
                "id": "investment-promotion-and-project-pipeline-development",
                "t": "Investment promotion and project pipeline development",
                "paras": [
                  "We actively promote investment in Kenya and African markets. We identify promising sectors, enterprises and projects, develop credible investment propositions, build qualified investor pipelines and create the commercial relationships that move opportunities towards investment. Our work includes private sector led investment promotion, domestic and foreign direct investment attraction, investor servicing, targeted sector promotion and project preparation. We work directly with investors, developers, industrial parks, economic zones, businesses, sector bodies and development institutions. We coordinate with investment promotion institutions and public authorities where necessary for establishment, approvals and implementation."
                ],
                "points": [
                  "Identification and assessment of priority sectors and projects, investment opportunity mapping, preparation of investor ready project profiles, investment prospectuses and investment promotion strategies.",
                  "Investor targeting and outreach, investment missions, qualified investor engagement, investor relationship and pipeline management, local supplier development and investment aftercare systems.",
                  "Project preparation and pipeline development for industrial, infrastructure and other investment projects, including commercial feasibility coordination, investor readiness and support for appropriate public private project arrangements."
                ]
              },
              {
                "id": "investment-structuring",
                "t": "Investment structuring",
                "paras": [
                  "We help investors, fund managers, investees and project sponsors assess how proposed investments may be structured from a commercial and financing perspective. We analyse the economics, funding requirements, cash flows, financing arrangements, risk allocation and performance expectations of the proposed transaction. We work on the investor side of transaction preparation, evaluating suitable investment instruments, funding structures and commercial terms alongside the investor and its appointed specialists."
                ],
                "points": [
                  "Investment and capital structure assessment, evaluation of equity, debt, private credit, blended finance and other financing layers and comparison of funding instruments and available capital sources.",
                  "Financial modelling, capital requirements and projected cash flows, assessment of transaction economics, project finance and bankability, material commercial contracts, financing readiness and risk allocation.",
                  "Investment transaction preparation and coordination with appropriately authorised legal, tax, finance and other technical specialists on investment vehicles, transaction documentation and local requirements."
                ]
              },
              {
                "id": "capital-raising-and-access-to-finance",
                "t": "Capital raising and access to finance",
                "paras": [
                  "We support enterprises seeking finance, including businesses identified through investment pipelines, existing investees and portfolio companies, SMEs, corporate enterprises, SACCOs, cooperatives, social enterprises and project sponsors. We assess capital needs, financing readiness and suitable sources of finance. Our capital raising work connects financing needs to appropriate debt, equity, grants, institutional capital and project finance. We support both established enterprises and SMEs seeking investment in Kenya and Africa."
                ],
                "points": [
                  "Capital strategy, financing needs assessment, financial management and planning, appropriate financing instruments, cash flow analysis and corporate finance support.",
                  "Equity, debt, private equity, venture capital, private credit, institutional capital, development finance, working capital, trade finance, asset finance, grants, blended finance and cooperative finance.",
                  "Investment readiness diagnostics, readiness gap remediation, business plans, financial modelling and projections, investment memoranda, pitch and financing materials, business and project information, data room preparation and grant eligibility assessment.",
                  "Identification of suitable capital providers, grant and financing application preparation, investor and lender engagement, due diligence coordination, transaction preparation, negotiation support and progress through agreed financing milestones.",
                  "Capital access and investment readiness programs for institutions supporting SMEs, cooperatives, women and youth owned enterprises, financial inclusion, enterprise investment preparation and private capital mobilisation. We design programs, assess participating enterprises, prepare them for finance and measure financing outcomes."
                ]
              },
              {
                "id": "post-investment-support-portfolio-development-and-investor-aftercare",
                "t": "Post investment support, portfolio development and investor aftercare",
                "paras": [
                  "Our support continues after an investor deploys capital or an investment is established. We work with investors, fund managers, investee and portfolio companies and projects to strengthen commercial performance, resolve operating constraints and identify further growth and reinvestment opportunities. We also work alongside investors to strengthen portfolio company management and commercial capabilities, support subsequent capital mobilisation and address policy, market access and growth constraints."
                ],
                "points": [
                  "Investor and investee aftercare, operating challenges and issue resolution, government and stakeholder coordination, regulatory exposure, local supplier and buyer linkages, commercial expansion and reinvestment support.",
                  "Portfolio company growth and enterprise development, market access, product commercialisation, performance improvement, further investment readiness and follow on financing support.",
                  "Investor reporting, investor relations, financial and operating performance tracking, project implementation milestones, investment commitments, impact indicators and post investment performance improvement."
                ]
              }
            ]
          }
        ]
      },
      {
        "type": "ledger",
        "id": "solutions",
        "dark": true,
        "h2": "Our packaged solutions",
        "groups": [
          {
            "id": "deal-origination-and-investor-advisory",
            "h3": "Deal origination and investor advisory",
            "rows": [
              {
                "id": "deal-origination-and-pipeline-screening",
                "t": "Deal Origination and Pipeline Screening",
                "paras": [
                  "Dedicated sourcing and screening of investment prospects for fund managers and other capital providers. We prepare targeted opportunity registers, profiles and shortlists against the investor's sector, geography, stage and investment criteria."
                ]
              },
              {
                "id": "investor-connect",
                "t": "Investor Connect",
                "paras": [
                  "Introductions to screened enterprises and projects that fit a defined investor mandate. We establish selection criteria, identify suitable prospects, coordinate introductions and document the checks undertaken."
                ]
              },
              {
                "id": "capital-pipeline",
                "t": "Capital Pipeline",
                "paras": [
                  "Ongoing investment pipeline development for investors with continuing capital deployment mandates. We maintain a qualified opportunity register, screen prospects against agreed criteria, provide regular opportunity briefings and pipeline reports and coordinate investor meetings and follow up."
                ]
              },
              {
                "id": "investment-lens",
                "t": "Investment Lens",
                "paras": [
                  "Structured investment opportunity assessment covering commercial, market, regulatory and impact factors. We review available evidence, identify material gaps and present a decision brief for the investor."
                ]
              },
              {
                "id": "deal-desk",
                "t": "Deal Desk",
                "paras": [
                  "Coordination of commercial due diligence, information requests, counterparties and transaction milestones for an investor pursuing a specific opportunity."
                ]
              }
            ]
          },
          {
            "id": "investment-facilitation-establishment-and-promotion",
            "h3": "Investment facilitation, establishment and promotion",
            "rows": [
              {
                "id": "invest-kenya",
                "t": "Invest Kenya",
                "paras": [
                  "Practical support for investors entering or expanding in Kenya. We assess the proposed investment, identify establishment requirements and local partners and coordinate a roadmap from investment decision to operation."
                ]
              },
              {
                "id": "invest-africa",
                "t": "Invest Africa",
                "paras": [
                  "Support for investors evaluating African destinations and establishing operations across the continent. We assess country and sector conditions, identify suitable locations and partners and coordinate local support."
                ]
              },
              {
                "id": "investment-setup",
                "t": "Investment Setup",
                "paras": [
                  "An implementation roadmap and coordination support for establishing a new business or investment, including applicable registrations, licences, operating requirements and relevant service providers."
                ]
              },
              {
                "id": "project-activation",
                "t": "Project Activation",
                "paras": [
                  "Support for investors and project developers managing the implementation of a specific investment. We coordinate stakeholders, approvals dependencies, project milestones, risks and commercial bottlenecks."
                ]
              },
              {
                "id": "industrial-invest",
                "t": "Industrial Invest",
                "paras": [
                  "Support for industrial and manufacturing investors assessing sites, special economic zones, export processing zones, utilities, operating conditions, logistics and supplier requirements."
                ]
              },
              {
                "id": "investment-catalyst",
                "t": "Investment Catalyst",
                "paras": [
                  "Private sector led investment promotion and project pipeline development. We identify promising projects and enterprises, develop investment propositions, prepare an investor opportunity portfolio, map and engage suitable capital providers, organise targeted investor meetings and track opportunities through implementation."
                ]
              }
            ]
          },
          {
            "id": "investment-structuring-solutions",
            "h3": "Investment structuring",
            "rows": [
              {
                "id": "capital-structure",
                "t": "Capital Structure",
                "paras": [
                  "For investors, fund managers and project sponsors evaluating investment transactions. We assess the proposed investment, financing options, commercial structure, instruments, cash flows and risk allocation and coordinate relevant specialist input."
                ]
              },
              {
                "id": "project-finance-and-bankability",
                "t": "Project Finance and Bankability",
                "paras": [
                  "For infrastructure, industrial and other project sponsors seeking financing. We assess project feasibility from a financing perspective, projected revenues, material contracts, costs and financing readiness."
                ]
              }
            ]
          },
          {
            "id": "capital-raising",
            "h3": "Capital raising",
            "rows": [
              {
                "id": "investor-ready",
                "t": "Investor Ready",
                "paras": [
                  "For businesses preparing to raise capital. We assess the business against financing and investor requirements, address readiness gaps and develop the financial model, investment case and supporting documentation."
                ]
              },
              {
                "id": "capital-raise",
                "t": "Capital Raise",
                "paras": [
                  "For businesses and projects ready to approach funders. We support the development of financing materials, identify suitable capital providers, coordinate engagement and due diligence and support transaction preparation."
                ]
              },
              {
                "id": "enterprise-growth-capital",
                "t": "Enterprise Growth Capital",
                "paras": [
                  "For businesses seeking capital to grow. We assess financing requirements, develop a capital strategy, prepare financial information and identify suitable financing pathways."
                ]
              },
              {
                "id": "cooperative-finance",
                "t": "Cooperative Finance",
                "paras": [
                  "For SACCOs and cooperatives seeking to diversify their financing, mobilise capital and finance institutional growth. We assess capital needs, financing options, readiness and the structure required to access funding."
                ]
              },
              {
                "id": "grant-ready",
                "t": "Grant Ready",
                "paras": [
                  "For enterprises and institutions seeking grant funding. We review funder fit and eligibility, assess organisational and project readiness and support concept development, application preparation and funding proposals."
                ]
              }
            ]
          },
          {
            "id": "post-investment-support",
            "h3": "Post investment support",
            "rows": [
              {
                "id": "investor-aftercare",
                "t": "Investor Aftercare",
                "paras": [
                  "Continuing support for established investors seeking to resolve operating challenges, strengthen local supplier relationships, expand or reinvest."
                ]
              },
              {
                "id": "portfolio-growth",
                "t": "Portfolio Growth",
                "paras": [
                  "Support for investors and portfolio companies seeking to enter new markets, improve commercial performance, manage policy exposure and access growth opportunities."
                ]
              },
              {
                "id": "portfolio-performance-desk",
                "t": "Portfolio Performance Desk",
                "paras": [
                  "For businesses managing investor and financing commitments. We support reporting frameworks, performance tracking, investor communications and financial accountability after capital has been secured."
                ]
              }
            ]
          }
        ],
        "note": "Our investor sourcing and screening work is based on the agreed investment mandate and the information and verification checks available. We coordinate specialist diligence and support investment decisions, with final investment decisions resting with the investor."
      },
      {
        "type": "split",
        "h2": "Related services",
        "paras": [
          "We bring together relevant disciplines across our six core services and work with specialist partners when an assignment requires additional expertise or professional authorisation."
        ],
        "chips": [
          {
            "label": "Credence Intelligence",
            "href": "/services/research"
          },
          {
            "label": "Credence Public Affairs",
            "href": "/services/public-affairs"
          },
          {
            "label": "Credence Enterprise Development",
            "href": "/services/enterprise-development"
          },
          {
            "label": "Investor briefings with Credence Engage",
            "href": "https://www.credenceengage.com/services/investor-briefings"
          }
        ]
      },
      {
        "type": "cta",
        "h2": "Discuss an investment mandate",
        "p": "Tell us the mandate, sector, market and stage. We will discuss the service and scope that fit.",
        "links": [
          {
            "label": "Book a consultation",
            "href": "/consult?consult=capital"
          },
          {
            "label": "Email connect@credence.africa",
            "href": "mailto:connect@credence.africa"
          }
        ]
      }
    ]
  },
  "public-affairs": {
    "name": "Credence Public Affairs",
    "tagline": "Public Affairs and Policy Advocacy",
    "summary": "We help corporations, investors and institutions navigate political, legislative and regulatory environments. We provide public affairs strategy, government relations, lobbying, political and regulatory monitoring, crisis and issues management, political communications and policy and legal reform advocacy. Our systems thinking approach addresses barriers to investment, enterprise development and trade. We advise on regulatory affairs, political strategy, public policy and economic reform, with a focus on business and institutional outcomes.",
    "title": "Public Affairs and Policy Advocacy in Kenya | Credence Africa",
    "description": "Public affairs strategy, government relations, lobbying, regulatory affairs, political monitoring and policy reform for corporates, investors and institutions.",
    "hero": {
      "title": "Credence Public Affairs",
      "tagline": "Public Affairs and Policy Advocacy",
      "intro": "Credence Public Affairs helps corporates, regulated businesses, investors and institutions navigate the political, public policy and regulatory environments in which they operate. We provide public affairs strategy, lobbying, government relations, political monitoring, political communications, crisis and issues management and policy advocacy.",
      "crumbs": [
        {
          "label": "Services",
          "href": "/services"
        },
        {
          "label": "Credence Public Affairs"
        }
      ],
      "btn1": {
        "label": "Discuss a public affairs mandate",
        "href": "/consult?consult=public-affairs"
      },
      "btn2": {
        "label": "See our packaged solutions",
        "href": "#solutions"
      }
    },
    "sections": [
      {
        "type": "statement",
        "lead": "We approach public policy through systems thinking.",
        "rest": "We examine how legislation, institutions, market incentives, administrative processes and stakeholder interests interact. We develop practical reforms and support their implementation, with a focus on business development, investment, trade, enterprise competitiveness, income generation and employment."
      },
      {
        "type": "split",
        "h2": "Who we work with",
        "paras": [
          "We work primarily with corporates, regulated businesses, institutional investors, industry associations, chambers, business coalitions, cooperatives, development finance institutions, development agencies, foundations, philanthropy and NGOs seeking to improve conditions for business and investment. We convene businesses and institutions around shared policy priorities, including where collective industry advocacy needs strengthening. We engage governments and regulators as stakeholders and collaborate with them on selected reform and implementation assignments.",
          "We help clients address commercial and regulatory barriers, protect business interests and advance practical reforms that support investment, trade, enterprise development and growth. Our corporate public affairs consultancy serves clients in Kenya and across Africa, providing strategic advisory at the intersection of business, politics, regulation and public policy."
        ],
        "compact": true,
        "chips": [
          {
            "label": "Corporations",
            "href": "/who-we-work-with/corporations"
          },
          {
            "label": "Industry Associations and Ecosystem Actors",
            "href": "/who-we-work-with/industry-associations"
          },
          {
            "label": "Nonprofits and Development Organisations",
            "href": "/who-we-work-with/non-profits"
          },
          {
            "label": "Governments and Public Institutions",
            "href": "/who-we-work-with/governments-and-public-institutions"
          }
        ]
      },
      {
        "type": "ledger",
        "id": "services",
        "h2": "Our services",
        "groups": [
          {
            "rows": [
              {
                "id": "corporate-public-affairs-and-government-relations",
                "t": "Corporate public affairs and government relations",
                "paras": [
                  "We advise businesses and investors on how government policy, regulatory institutions and political developments affect their operations, commercial strategy and investment decisions. Our government affairs advisory combines political and commercial strategy, corporate public affairs consulting, political economy analysis and institutional engagement. We advise on engagement with ministries, Parliament, county governments, county assemblies, regulators and other public institutions, including the coordination of government relations across East Africa."
                ],
                "points": [
                  "Public affairs strategy, government and institutional stakeholder mapping, stakeholder engagement planning, government relations and public private dialogue at national and county levels.",
                  "Political risk assessment, stakeholder and authority analysis, executive briefings, public affairs counsel and coordination of engagement with relevant government and regulatory institutions."
                ]
              },
              {
                "id": "political-legislative-and-regulatory-monitoring",
                "t": "Political, legislative and regulatory monitoring",
                "paras": [
                  "We help clients identify the policy, legal and regulatory changes affecting their businesses before and during implementation. Our political intelligence includes parliamentary and county assembly monitoring, regulatory horizon scanning, country risk assessments, geopolitical risk advisory, political economy assessments, stakeholder and power mapping, policy foresight and scenario planning. We interpret developments for decision makers and identify implications for commercial strategy, investment and business continuity."
                ],
                "points": [
                  "Political monitoring, legislative tracking, policy and regulatory intelligence, analysis of national and county government developments and commercial implications of proposed legislation, taxes, levies, licensing requirements and sector rules.",
                  "Issue alerts, political and regulatory risk analysis, policy briefings, assessment of business exposure, impact on operations and investment and monitoring of policy processes and implementation milestones."
                ]
              },
              {
                "id": "lobbying-and-policy-advocacy",
                "t": "Lobbying and policy advocacy",
                "paras": [
                  "We help corporates, investors, associations and sector coalitions develop evidence based positions and pursue policy changes that improve the conditions for doing business, investment and trade. We deliver corporate policy advocacy, legislative and regulatory lobbying, business and industry advocacy and economic policy advocacy. In Kenya, we support businesses and industry bodies engaging on county legislation, county finance bills, county taxation and levies, business licensing, national tax and excise duty policy and sector regulatory reform. We develop public participation strategies, policy submissions and common positions for engagement with Parliament, county assemblies and regulators."
                ],
                "points": [
                  "Lobbying and strategic advocacy at national and county levels, policy submissions, position papers, legislative engagement, public participation, consultation responses, stakeholder briefings and policy dialogue.",
                  "Industry and sector advocacy, member consultations, common policy agendas, coalition building, member mobilisation, reform campaigns and coordinated stakeholder engagement.",
                  "Advocacy addressing legal, administrative and regulatory barriers to enterprise growth, investment and trade, including policy and legal reform coordination and strategic litigation support through appropriately qualified legal counsel."
                ]
              },
              {
                "id": "crisis-and-issues-management-and-political-communications",
                "t": "Crisis and issues management and political communications",
                "paras": [
                  "We support clients when a political, policy, regulatory or stakeholder issue threatens business continuity, projects, investment, commercial interests or reputation. We advise on policy crises, adverse government decisions, regulatory interventions, government disputes, political risk and regulatory disruption. Our work covers corporate crisis management, regulatory dispute response strategy, risk mitigation, business continuity, reputation risk and stakeholder confidence. Where a challenge requires strategic or public interest litigation, including constitutional or policy challenges, we support the policy research, commercial impact analysis, stakeholder strategy and coordination alongside qualified legal counsel retained for the legal work."
                ],
                "points": [
                  "Rapid issues assessment, commercial exposure and stakeholder analysis, policy and regulatory response strategy, engagement plans, crisis communications, political communications and reputation advisory.",
                  "Coordination of public affairs response, government and stakeholder communications, response monitoring, escalation planning, follow up and practical resolution of business and regulatory bottlenecks."
                ]
              },
              {
                "id": "public-policy-design-and-legal-and-regulatory-reform",
                "t": "Public policy design and legal and regulatory reform",
                "paras": [
                  "We work with businesses, investors, sector coalitions, development partners and associations to develop practical policy and reform proposals that improve the business environment and support economic development. We engage governments and regulators on policy design, adoption and implementation and undertake selected institutional mandates. Our public policy consultancy covers economic policy advisory, national policy development, policy review, legislative and regulatory reform and public sector innovation. We evaluate regulatory and economic impacts of proposed legislation, develop evidence based reform proposals and support regulatory harmonisation, administrative reform, policy implementation and government delivery. We also advise on financial sector, industrial, investment and trade policy, national competitiveness and ease of doing business."
                ],
                "points": [
                  "Policy research and analysis, review of existing laws and regulations, regulatory and institutional diagnostics, reform options, evidence and impact assessment, policy design and legislative policy development.",
                  "Stakeholder consultations, reform recommendations, legislative policy instructions, regulatory and administrative process review, implementation planning and monitoring of the adoption and practical application of reforms."
                ]
              },
              {
                "id": "systems-transformation-business-environment-and-market-systems-development",
                "t": "Systems transformation, business environment and market systems development",
                "paras": [
                  "We apply systems thinking to understand how policies, institutions, market incentives, administrative processes, value chains and the conduct of market actors shape business and investment outcomes. We design practical interventions that address barriers to the functioning of markets. Our focus includes inclusive economic growth, private sector development, financial inclusion and inclusive finance, MSME policy, entrepreneurship and innovation ecosystems, cooperative development, agricultural market systems and value chains. We advise on gender inclusive market development, women's economic empowerment, youth economic inclusion, jobs and employment strategies, local economic development, digital economy policy and innovation, economic resilience and climate resilient market systems."
                ],
                "points": [
                  "Business environment and investment climate diagnostics, trade and investment policy reform, market systems analysis, value chain assessment, sector constraints, actor and incentive mapping and private sector development.",
                  "Economic development, industrial and sector strategies, SME and cooperative ecosystems, local economic transformation, access to finance, market participation, enterprise resilience and inclusive employment and livelihoods.",
                  "Design and support of interventions that improve enterprise competitiveness, market access, investment flows, institutional coordination, income generation and employment, including business oriented initiatives for women and youth owned enterprises."
                ]
              },
              {
                "id": "institutional-strengthening-development-program-design-and-implementation",
                "t": "Institutional strengthening, development program design and implementation",
                "paras": [
                  "We support development finance institutions, bilateral and multilateral development partners, foundations, philanthropic institutions, industry coalitions and implementing organisations seeking sustained policy, market and enterprise outcomes. We design and lead business oriented interventions and collaborate with public institutions where their involvement supports delivery. We provide development consulting and technical assistance in Kenya and Africa, including multi country program feasibility, program strategy, local implementation partnerships, public sector delivery and private sector engagement. We coordinate development partnerships and multi stakeholder coalitions, map development ecosystems, mobilise implementation partners and support institutional capacity building. Our work connects public policy, market systems and enterprise development with measurable results in market access, investment, trade, income and jobs."
                ],
                "points": [
                  "Institutional capability assessments, governance, operational and administrative processes, institutional coordination, service delivery and public private partnership support.",
                  "Development program design, theory of change, intervention selection, participant and partner selection, implementation plans, delivery coordination, program management and practical support to implement agreed reforms.",
                  "Results frameworks, policy implementation monitoring, learning and evaluation, evidence of changes in business conditions, market participation, enterprise performance, income and jobs, working with Credence Intelligence where required."
                ]
              },
              {
                "id": "regulatory-affairs-and-regulatory-strategy",
                "t": "Regulatory affairs and regulatory strategy",
                "paras": [
                  "We advise regulated businesses, investors and industry bodies on regulatory affairs, regulatory strategy, regulatory engagement and regulatory risk management in Kenya and Africa. We assess the implications of existing and proposed regulations, identify barriers to business operations and investment and develop practical strategies for engaging regulatory institutions and responding to regulatory change.",
                  "Our work includes regulatory landscape reviews, analysis of regulatory obligations and commercial implications, regulatory reform agendas, consultation responses, engagement with national and county authorities and coordination of regulatory dispute response with appropriately qualified specialists."
                ]
              },
              {
                "id": "political-and-strategic-communications",
                "t": "Political and strategic communications",
                "paras": [
                  "We provide political communications and strategic communications advisory for businesses, investors, industry coalitions, institutions and development partners. We design public affairs and policy communications strategies, advocacy campaigns, strategic narratives and communications for public awareness, reform initiatives and stakeholder engagement.",
                  "Our work includes media engagement, corporate spokesperson advisory, issues based communications, crisis and reputation communications, coalition and behaviour change communications, social and political risk communications, community engagement and stakeholder strategies to build and maintain a social licence to operate."
                ]
              }
            ]
          }
        ]
      },
      {
        "type": "ledger",
        "id": "solutions",
        "dark": true,
        "h2": "Our packaged solutions",
        "paras": [
          "These are defined public affairs engagements that combine relevant services into a clear scope, deliverables and action plan. We agree the objective, duration and responsibilities with each client. Recurring intelligence products are provided through Credence Intelligence, while customised monitoring and briefings may form part of a public affairs engagement."
        ],
        "groups": [
          {
            "rows": [
              {
                "id": "public-affairs-desk",
                "t": "Public Affairs Desk",
                "paras": [
                  "An ongoing public affairs support program for corporates, investors and regulated enterprises. Includes a defined issues register, political and regulatory monitoring, executive briefings, stakeholder engagement plan, agreed engagement activity and regular action reviews."
                ]
              },
              {
                "id": "government-relations-gateway",
                "t": "Government Relations Gateway",
                "paras": [
                  "A structured national and county government engagement program. We map relevant authorities and decision processes, assess stakeholder interests, prepare briefing materials and coordinate agreed engagements, recording commitments and next steps."
                ]
              },
              {
                "id": "crisis-response-desk",
                "t": "Crisis Response Desk",
                "paras": [
                  "A coordinated response program for a policy, regulatory, political or stakeholder issue threatening business continuity, projects, investment or reputation. We deliver an issues and exposure assessment, response plan, stakeholder engagement priorities, communications briefs and action tracking."
                ]
              },
              {
                "id": "advocacy-blueprint",
                "t": "Advocacy Blueprint",
                "paras": [
                  "A defined policy advocacy assignment for a specific commercial or institutional objective. We develop the evidence, policy position, stakeholder map, engagement strategy, consultation submissions and implementation milestones."
                ]
              },
              {
                "id": "sector-voice",
                "t": "Sector Voice",
                "paras": [
                  "A collective advocacy program for industry bodies, business coalitions and sectors. We convene affected enterprises, identify shared priorities, develop a common position, prepare policy submissions and coordinate collective engagement with decision makers."
                ]
              },
              {
                "id": "reform-accelerator",
                "t": "Reform Accelerator",
                "paras": [
                  "A structured campaign to advance a defined policy, legislative or regulatory reform. Includes research, coalition development, stakeholder consultations, advocacy materials, reform milestones and progress reviews."
                ]
              },
              {
                "id": "policy-reform-blueprint",
                "t": "Policy Reform Blueprint",
                "paras": [
                  "A policy and legal reform design package. We assess current rules and their economic impact, identify institutional and commercial barriers, develop reform options, prepare evidence based proposals and an implementation roadmap. Where formal legal work is needed, appropriately qualified legal counsel undertakes it separately."
                ]
              },
              {
                "id": "business-environment-reset",
                "t": "Business Environment Reset",
                "paras": [
                  "A defined business environment improvement program. We diagnose regulatory, administrative and institutional conditions affecting business establishment, operation, investment and growth, identify reform priorities and coordinate practical process and policy improvements."
                ]
              },
              {
                "id": "market-systems-catalyst",
                "t": "Market Systems Catalyst",
                "paras": [
                  "A program for development institutions, industry coalitions and investors seeking better functioning markets. We map actors, rules, relationships and incentives, diagnose constraints and design interventions that improve market participation, enterprise performance and sustained economic opportunity."
                ]
              },
              {
                "id": "institutional-capability-program",
                "t": "Institutional Capability Program",
                "paras": [
                  "A structured institutional improvement package covering governance, administrative and delivery processes, stakeholder coordination, capability gaps and a practical improvement plan where these affect businesses, trade and investment."
                ]
              },
              {
                "id": "private-sector-growth-program",
                "t": "Private Sector Growth Program",
                "paras": [
                  "A defined development intervention addressing barriers to enterprise, investment and market access. We identify target enterprises and market constraints, design interventions and support delivery and measurement of results."
                ]
              },
              {
                "id": "economic-growth-blueprint",
                "t": "Economic Growth Blueprint",
                "paras": [
                  "A sector, regional or institutional economic growth strategy. We map competitive opportunities and constraints, develop investment, enterprise, trade and employment priorities and prepare an implementation and monitoring framework."
                ]
              },
              {
                "id": "development-delivery-program",
                "t": "Development Delivery Program",
                "paras": [
                  "A commissioned development program design and implementation package for development institutions, foundations and business oriented initiatives. We develop a theory of change, workplan, partner and participant framework, delivery arrangements and results measurement."
                ]
              },
              {
                "id": "regulatory-pathway",
                "t": "Regulatory Pathway",
                "paras": [
                  "A regulatory affairs and regulatory engagement package for regulated enterprises and investors. Includes a regulatory landscape and risk review, an assessment of business implications, engagement priorities, consultation or response materials and implementation coordination with relevant specialists."
                ]
              },
              {
                "id": "policy-voice",
                "t": "Policy Voice",
                "paras": [
                  "A political and strategic communications package for corporate or institutional policy objectives. We define audiences and narratives, develop advocacy and public awareness messages, prepare spokespersons and media materials and coordinate agreed campaign communications."
                ]
              }
            ]
          }
        ],
        "note": "Our public affairs work supports businesses and institutions pursuing constructive policy engagement and reforms. Where a matter requires formal legal advice or litigation, we work with appropriately qualified legal counsel under a separate engagement."
      },
      {
        "type": "split",
        "h2": "Related services",
        "paras": [
          "We bring together relevant disciplines across our six core services and work with specialist partners when an assignment requires additional expertise or professional authorisation."
        ],
        "chips": [
          {
            "label": "Credence Intelligence",
            "href": "/services/research"
          },
          {
            "label": "Credence Markets",
            "href": "/services/trade-growth"
          },
          {
            "label": "Credible Perspectives",
            "href": "/services/credible-perspectives"
          },
          {
            "label": "Association events with Credence Engage",
            "href": "https://www.credenceengage.com/services/association-chamber-events"
          }
        ]
      },
      {
        "type": "cta",
        "h2": "Discuss a public affairs mandate",
        "p": "Tell us the policy, regulatory or stakeholder issue and the decision it affects.",
        "links": [
          {
            "label": "Book a consultation",
            "href": "/consult?consult=public-affairs"
          },
          {
            "label": "Email connect@credence.africa",
            "href": "mailto:connect@credence.africa"
          }
        ]
      }
    ]
  },
  "trade-growth": {
    "name": "Credence Markets",
    "tagline": "Trade and Market Access",
    "summary": "We help international businesses access Kenya and African markets through market entry, customer and partner sourcing, distribution development and commercial establishment. We also support African businesses expanding within Africa, accessing global export markets and trading across African borders through market linkages, export readiness, export processing, import and export support, trade facilitation and international sourcing. Our work also covers export development and promotion, trade information, international market development and regional integration.",
    "title": "Trade and Market Access in Kenya and Africa | Credence Africa",
    "description": "Market entry, regional expansion, export readiness, trade facilitation and international sourcing for businesses entering Kenya and trading across Africa.",
    "hero": {
      "title": "Credence Markets",
      "tagline": "Trade and Market Access",
      "intro": "Credence Markets helps international businesses enter and grow in Kenya and across Africa. We support foreign companies, investors, manufacturers and suppliers seeking African customers, distribution partners, local agents, commercial relationships and operating opportunities. We help clients assess demand and competition, understand local market conditions and establish a commercially viable route to market.",
      "crumbs": [
        {
          "label": "Services",
          "href": "/services"
        },
        {
          "label": "Credence Markets"
        }
      ],
      "btn1": {
        "label": "Discuss your target market",
        "href": "/consult?consult=trade"
      },
      "btn2": {
        "label": "See our packaged solutions",
        "href": "#solutions"
      }
    },
    "sections": [
      {
        "type": "statement",
        "lead": "We also help Kenyan and African businesses expand into other African markets, access international export markets outside Africa and trade within Africa.",
        "rest": "We develop the market linkages, export readiness, commercial relationships, distribution and supply chain arrangements required to compete internationally."
      },
      {
        "type": "split",
        "h2": "Who we work with",
        "paras": [
          "We work with international businesses, multinational companies, investors, manufacturers, exporters, importers, distributors, retailers, SMEs, agricultural enterprises and cooperatives. We build buyer and supplier networks, develop market linkages, convene trade delegations and undertake trade promotion initiatives directly. We also partner with financial institutions, development partners, chambers, industry associations and trade promotion institutions to improve market access and trade performance."
        ],
        "chips": [
          {
            "label": "Foreign Investors",
            "href": "/who-we-work-with/foreign-investors"
          },
          {
            "label": "Corporations",
            "href": "/who-we-work-with/corporations"
          },
          {
            "label": "Growth-Stage SMEs and Enterprises",
            "href": "/who-we-work-with/growth-stage-smes"
          },
          {
            "label": "Cooperatives",
            "href": "/who-we-work-with/cooperatives"
          }
        ]
      },
      {
        "type": "ledger",
        "id": "services",
        "h2": "Our services",
        "groups": [
          {
            "rows": [
              {
                "id": "market-access-for-international-businesses-entering-africa",
                "t": "Market access for international businesses entering Africa",
                "paras": [
                  "We help foreign businesses establish a commercially viable presence in Kenya and other African markets. We assess where and how the business should enter, how to reach customers and which local relationships and operational requirements are material to market success. Our Africa market access and market entry advisory includes trade information, business establishment coordination and local partner sourcing. We connect international companies with commercial counterparts and advise on the local regulatory environment, market requirements and entry barriers."
                ],
                "points": [
                  "Market entry strategy, market and demand assessment, competition, customer segments, pricing and route to market, identification of viable locations and regulatory and commercial entry requirements.",
                  "Local buyer, agent, distributor and commercial partner identification and assessment, business matchmaking, buyer and partner meetings, market setup, distribution development and relationship management.",
                  "Market activation, customer discovery, sales and commercial development, local supply chain coordination, launch support, ongoing market intelligence and commercial follow up."
                ]
              },
              {
                "id": "business-expansion-within-africa",
                "t": "Business expansion within Africa",
                "paras": [
                  "We help Kenyan and African enterprises and international businesses operating in Africa, expand into new African markets and develop sustainable regional operations. We support cross border expansion, regional market development and trade facilitation, identifying commercial and regulatory obstacles to expansion within Africa and coordinating solutions with the relevant partners."
                ],
                "points": [
                  "Regional expansion readiness, market selection and prioritisation, comparative market assessment, expansion strategy, sector and country conditions, commercial risk and operating requirements.",
                  "Regional partner, buyer, distributor and supplier development, local market entry and commercial setup, cross border market expansion, market development and performance tracking.",
                  "Trade missions, business matchmaking, commercial meetings, supply chain development, local supplier development and support for establishing viable multi market operations."
                ]
              },
              {
                "id": "global-market-access-for-african-exporters",
                "t": "Global market access for African exporters",
                "paras": [
                  "We help Kenyan and African enterprises access export markets outside Africa. Our work covers export readiness, identifying international markets, sourcing suitable overseas buyers and distributors, product preparation and supporting commercial export relationships. Our export development and promotion services cover international market development, trade information, market linkages and buyer sourcing. We support processing, value addition and preparation for international buyers, from assessing export potential to developing sustained trading relationships."
                ],
                "points": [
                  "Export potential and readiness assessment, export market prioritisation, market research, overseas buyer and distributor profiling, international market development, export strategy and export action plans.",
                  "Product adaptation, quality and standards requirements, certifications and documentation readiness, packaging and labelling, pricing, commercial terms and preparation for market specific requirements.",
                  "Export processing and value addition, aggregation, processing capacity, product preparation, packaging, storage, cold chain where relevant, transport and shipment coordination through qualified providers.",
                  "Overseas buyer sourcing, introductions, commercial meetings, distributor relationships, export promotion, inward buyer meetings, trade missions, order follow up and ongoing export support."
                ]
              },
              {
                "id": "intra-african-trade-import-support-and-international-sourcing",
                "t": "Intra African trade, import support and international sourcing",
                "paras": [
                  "We support businesses trading goods and services within Africa and businesses sourcing products and suppliers from international markets. We help clients assess commercially viable sourcing and trade arrangements, trade requirements and reliable supply and distribution relationships. Our trade advisory includes practical trade facilitation, regional integration, access to regional markets and identification and resolution of trade barriers. We support importers and exporters in understanding applicable trade requirements, border processes and market access conditions and engage with relevant trade institutions where policy or administrative reform is required."
                ],
                "points": [
                  "Cross border trade facilitation, regional and international trade arrangements, rules of origin readiness, trade documentation, trade barriers, approvals and coordination with appropriately qualified customs and logistics specialists.",
                  "International supplier and product sourcing, supplier assessment and verification of available information, procurement planning, pricing, landed cost analysis, import requirements, customs and logistics coordination.",
                  "Buyer and supplier matching, commercial terms, trade routes, distribution channels, supply capacity, warehousing and transport readiness, trade finance readiness and coordination of commercial contracting through relevant specialists."
                ]
              },
              {
                "id": "institutional-trade-and-exporter-development-programs",
                "t": "Institutional trade and exporter development programs",
                "paras": [
                  "We originate, design and deliver trade and market access programs that strengthen local and international trade. We connect exporters, buyers, suppliers and distributors, develop trade information, build export pipelines and organise targeted trade missions and business matchmaking. We work with corporates, financial institutions, industry associations, development partners and enterprise networks, collaborating with trade promotion institutions and public authorities where their involvement is needed. Our programs address export development, export promotion, international market development, regional integration and barriers to trade."
                ],
                "points": [
                  "Exporter recruitment and readiness diagnostics, export skills and technical support, product development and adaptation, value chain and supplier development, buyer linkage and export promotion programs for SMEs, cooperatives and manufacturers.",
                  "Programs supporting women and youth owned enterprises, agricultural value chains, export processing and value addition, local supplier inclusion, regional trade, export competitiveness and business participation.",
                  "Tracking the development of exporter capabilities, commercial buyer and supplier relationships, market linkages, orders and contracts, export shipments, repeat sales and export performance."
                ]
              }
            ]
          }
        ]
      },
      {
        "type": "ledger",
        "id": "solutions",
        "dark": true,
        "h2": "Our packaged solutions",
        "groups": [
          {
            "id": "access-africa",
            "h3": "ACCESS AFRICA",
            "paras": [
              "For international businesses outside Africa seeking to enter Kenyan and other African markets. We help clients assess demand, competition, regulation, routes to market and local partner options. We support the choice of market, commercial setup, launch and continuing market development."
            ],
            "rows": [
              {
                "id": "market-entry-blueprint",
                "t": "Market Entry Blueprint",
                "paras": [
                  "Establishes where and how to enter a target market through market assessment, commercial opportunities, buyer and partner mapping, regulatory considerations, entry options and an action plan."
                ]
              },
              {
                "id": "market-setup-system",
                "t": "Market Setup System",
                "paras": [
                  "Supports the practical establishment of the commercial presence, including partner identification, distribution model, operational planning and coordination of relevant establishment requirements."
                ]
              },
              {
                "id": "market-launch-engine",
                "t": "Market Launch Engine",
                "paras": [
                  "Supports initial market activation through targeted introductions, customer development, commercial partnerships, launch activities and conversion tracking."
                ]
              },
              {
                "id": "market-command",
                "t": "Market Command",
                "paras": [
                  "Provides ongoing market intelligence, commercial development, relationship management and support in responding to market and regulatory developments."
                ]
              }
            ]
          },
          {
            "id": "scale-africa",
            "h3": "SCALE AFRICA",
            "paras": [
              "For African businesses and international businesses already operating in Africa that seek to expand into additional African markets. We assess regional demand and expansion readiness, identify priority markets, build local commercial relationships, support implementation and help clients manage the growth of their regional operations."
            ],
            "rows": [
              {
                "id": "regional-scaling-blueprint",
                "t": "Regional Scaling Blueprint",
                "paras": [
                  "Assesses expansion readiness, market opportunities, geographic priorities, operational requirements and commercial risks."
                ]
              },
              {
                "id": "multi-market-expansion-system",
                "t": "Multi Market Expansion System",
                "paras": [
                  "Develops the market entry and operational plan for several African markets, including distribution, partners, establishment requirements and coordination of local resources."
                ]
              },
              {
                "id": "market-development-engine",
                "t": "Market Development Engine",
                "paras": [
                  "Supports market growth through buyer and partner engagement, distribution development, local commercial opportunities and expansion execution."
                ]
              },
              {
                "id": "growth-command",
                "t": "Growth Command",
                "paras": [
                  "Provides ongoing coordination of the company's multi market growth plan, market performance, commercial relationships and emerging expansion opportunities."
                ]
              }
            ]
          },
          {
            "id": "go-global",
            "h3": "GO GLOBAL",
            "paras": [
              "For Kenyan and African businesses seeking buyers and distribution opportunities in international markets outside Africa. We support export strategy, international market selection, product and standards readiness, overseas buyers and distributors, export promotion and the development of sustainable international commercial relationships."
            ],
            "rows": [
              {
                "id": "global-markets-blueprint",
                "t": "Global Markets Blueprint",
                "paras": [
                  "Identifies suitable international markets, assesses export potential and competitive positioning and develops a market entry and export strategy."
                ]
              },
              {
                "id": "global-structuring-framework",
                "t": "Global Structuring Framework",
                "paras": [
                  "Supports international commercial and distribution arrangements, export readiness, pricing, market requirements and coordination of specialist advice."
                ]
              },
              {
                "id": "global-access-engine",
                "t": "Global Access Engine",
                "paras": [
                  "Identifies and engages appropriate overseas buyers, distributors, agents and market partners and supports the establishment of commercial linkages."
                ]
              },
              {
                "id": "global-command",
                "t": "Global Command",
                "paras": [
                  "Provides ongoing international market development, export support, business relationship management and market intelligence."
                ]
              }
            ]
          },
          {
            "id": "trade-africa",
            "h3": "TRADE AFRICA",
            "paras": [
              "For Kenyan and African businesses seeking to export, import and expand trade within Africa. We help clients structure viable trade relationships, identify counterparties, assess commercial and logistics requirements and develop reliable channels for buying, selling and distributing goods or services across African borders."
            ],
            "rows": [
              {
                "id": "trade-structuring-framework",
                "t": "Trade Structuring Framework",
                "paras": [
                  "Assesses trade routes, transaction requirements, commercial terms, supply capacity, trade procedures and risks."
                ]
              },
              {
                "id": "supply-chain-system",
                "t": "Supply Chain System",
                "paras": [
                  "Supports supplier and logistics partner sourcing, supply chain planning, product movement, trade documentation workflows and operational readiness."
                ]
              },
              {
                "id": "trade-activation-engine",
                "t": "Trade Activation Engine",
                "paras": [
                  "Connects businesses with relevant buyers, suppliers and distributors, supports trade meetings and coordinates commercial follow up."
                ]
              },
              {
                "id": "trade-command",
                "t": "Trade Command",
                "paras": [
                  "Provides continuing trade support, commercial relationship development, issue resolution, market intelligence and trade performance monitoring."
                ]
              }
            ]
          },
          {
            "id": "specialised-trade-solutions",
            "h3": "Specialised trade solutions",
            "rows": [
              {
                "id": "export-ready",
                "t": "Export Ready",
                "paras": [
                  "An exporter assessment, target market selection, product and standards gap analysis, export action plan and support to prepare for international trade."
                ]
              },
              {
                "id": "trade-connect",
                "t": "Trade Connect",
                "paras": [
                  "Identification and assessment of relevant buyers, suppliers, distributors and business partners, followed by introductions, commercial meetings and relationship development."
                ]
              },
              {
                "id": "export-operations",
                "t": "Export Operations",
                "paras": [
                  "Support for enterprises preparing products for export, including value addition, processing, packaging, standards, documentation and coordination of shipment and logistics specialists."
                ]
              },
              {
                "id": "source-global",
                "t": "Source Global",
                "paras": [
                  "Support for businesses sourcing products and suppliers outside their home markets. We assess supplier suitability, import requirements, commercial terms, landed costs and operational arrangements."
                ]
              },
              {
                "id": "exporter-development-program",
                "t": "Exporter Development Program",
                "paras": [
                  "Institutional programs supporting enterprise cohorts through export readiness assessments, trade advisory, buyer linkages, export development and results measurement."
                ]
              }
            ]
          }
        ]
      },
      {
        "type": "split",
        "h2": "Related services",
        "paras": [
          "We bring together relevant disciplines across our six core services and work with specialist partners when an assignment requires additional expertise or professional authorisation."
        ],
        "chips": [
          {
            "label": "Credence Capital and Investment",
            "href": "/services/capital-raising"
          },
          {
            "label": "Credence Public Affairs",
            "href": "/services/public-affairs"
          },
          {
            "label": "Credence Intelligence",
            "href": "/services/research"
          },
          {
            "label": "Exhibitions and expos with Credence Engage",
            "href": "https://www.credenceengage.com/services/exhibitions-expos"
          }
        ]
      },
      {
        "type": "cta",
        "h2": "Discuss your target market",
        "p": "Tell us the product or service, the market and the stage you have reached.",
        "links": [
          {
            "label": "Book a consultation",
            "href": "/consult?consult=trade"
          },
          {
            "label": "Email connect@credence.africa",
            "href": "mailto:connect@credence.africa"
          }
        ]
      }
    ]
  },
  "enterprise-development": {
    "name": "Credence Enterprise Development",
    "tagline": "Enterprise Transformation and Growth",
    "summary": "We develop and deliver enterprise and entrepreneurship support programs, accelerators, incubators and fellowships. We help businesses, entrepreneurs and business leaders improve performance, build viable business models, commercialise products and ideas, access markets, develop suppliers and grow competitive and resilient enterprises.",
    "title": "Enterprise Development Programs in Africa | Credence Africa",
    "description": "Accelerators, incubators, fellowships, supplier development and growth advisory for institutions, SMEs, cooperatives and entrepreneurs in Kenya and Africa.",
    "hero": {
      "title": "Credence Enterprise Development",
      "tagline": "Enterprise Transformation and Growth",
      "intro": "We develop and implement accelerators, incubators and fellowships, supplier development programs and enterprise readiness and growth interventions. Our approach combines practical business advisory, structured enterprise programs, mentorship and implementation support.",
      "crumbs": [
        {
          "label": "Services",
          "href": "/services"
        },
        {
          "label": "Credence Enterprise Development"
        }
      ],
      "btn1": {
        "label": "Discuss an enterprise program",
        "href": "/consult?consult=enterprise-development"
      },
      "btn2": {
        "label": "See our packaged solutions",
        "href": "#solutions"
      }
    },
    "sections": [
      {
        "type": "statement",
        "lead": "We help investee and portfolio companies, SMEs, businesses, entrepreneurs, business leaders, cooperatives and social enterprises improve performance, build viable business models, commercialise ideas, develop competitive products and services, access markets and grow."
      },
      {
        "type": "split",
        "h2": "Who we work with",
        "paras": [
          "Credence Enterprise Development works with corporates, investors, financial institutions, development finance institutions, foundations, corporate foundations, development agencies and business associations seeking to design and deliver enterprise and entrepreneurship support programs."
        ],
        "chips": [
          {
            "label": "Nonprofits and Development Organisations",
            "href": "/who-we-work-with/non-profits"
          },
          {
            "label": "Corporations",
            "href": "/who-we-work-with/corporations"
          },
          {
            "label": "Growth-Stage SMEs and Enterprises",
            "href": "/who-we-work-with/growth-stage-smes"
          },
          {
            "label": "Startups and Innovators",
            "href": "/who-we-work-with/startups-and-innovators"
          },
          {
            "label": "Cooperatives",
            "href": "/who-we-work-with/cooperatives"
          }
        ]
      },
      {
        "type": "ledger",
        "id": "services",
        "h2": "Our services",
        "groups": [
          {
            "rows": [
              {
                "id": "enterprise-and-entrepreneurship-support-programs",
                "t": "Enterprise and entrepreneurship support programs",
                "paras": [
                  "We work with institutional clients to design, manage and deliver enterprise support programs that address the practical constraints facing entrepreneurs and businesses. We support private sector development, entrepreneurial innovation ecosystems, economic inclusion and sustainable livelihoods, including programs for agricultural market systems, women and youth economic empowerment and inclusive enterprise participation."
                ],
                "points": [
                  "Enterprise needs and ecosystem assessment, program design, target participant profiles, recruitment and selection, enterprise diagnostics, individual growth plans and intervention design.",
                  "Training, business advisory, coaching, mentoring, technical assistance, implementation coordination, partner and resource mobilisation, participant progression and program results measurement.",
                  "Design of programs for SMEs, cooperatives, social enterprises, early stage and growing businesses, women and youth owned enterprises, supplier development, climate resilient enterprises and inclusive livelihoods through enterprise and income generation."
                ]
              },
              {
                "id": "incubators-accelerators-and-fellowships",
                "t": "Incubators, accelerators and fellowships",
                "paras": [
                  "We design and deliver structured entrepreneurship incubators, business accelerators and business leadership fellowships. We combine enterprise diagnostics, practical learning, mentorship, peer networks and ongoing advisory support."
                ],
                "points": [
                  "Incubation programs covering idea and opportunity assessment, customer discovery, business model development, commercial validation, early product and service development and market testing.",
                  "Acceleration programs covering growth strategy, operational readiness, financial readiness, commercial performance, market and investor linkages, implementation milestones and business growth.",
                  "Entrepreneurship and business leadership fellowships covering practical business capabilities, leadership development, mentorship, professional networks, growth planning and measurable progress."
                ]
              },
              {
                "id": "business-growth-and-expansion",
                "t": "Business growth and expansion",
                "paras": [
                  "We help established and growing enterprises identify and execute growth opportunities, strengthen business performance and expand into new customer segments and markets."
                ],
                "points": [
                  "Growth and scale diagnostics, business strategy, strategic planning, expansion priorities, customer and channel development, market positioning, revenue growth, commercial partnerships and implementation plans.",
                  "Performance review, financial and operational resource requirements, expansion readiness, management indicators and progress monitoring."
                ]
              },
              {
                "id": "business-model-development-and-commercialisation",
                "t": "Business model development and commercialisation",
                "paras": [
                  "We support entrepreneurs and businesses to turn ideas, knowledge, products and services into commercially viable propositions."
                ],
                "points": [
                  "Business model design and validation, customer needs, value proposition, commercial feasibility, competitive positioning, pricing, unit economics, revenue models, business plans and commercial launch strategy.",
                  "Commercialisation strategy, product and service development, market validation, customer acquisition and market access planning."
                ]
              },
              {
                "id": "product-and-service-innovation",
                "t": "Product and service innovation",
                "paras": [
                  "We support businesses developing new products and services or improving existing propositions in response to customer needs and market opportunities."
                ],
                "points": [
                  "Product and service design, customer research, opportunity assessment, product testing and commercial validation, product positioning, pricing models, launch planning and implementation support."
                ]
              },
              {
                "id": "enterprise-performance-operational-capability-and-resilience",
                "t": "Enterprise performance, operational capability and resilience",
                "paras": [
                  "We help businesses improve their commercial and institutional capabilities so they are better equipped to operate, grow and manage change."
                ],
                "points": [
                  "Financial management, commercial performance, operating models, processes, organisational efficiency, management systems, performance indicators, cost and revenue analysis, governance and enterprise resilience.",
                  "Business process and operating improvement, formalisation coordination, leadership and management capability and practical implementation support."
                ]
              },
              {
                "id": "supplier-development-cooperative-enterprise-development-and-market-readiness",
                "t": "Supplier development, cooperative enterprise development and market readiness",
                "paras": [
                  "We help corporates, investors, institutions and enterprises develop stronger local supply chains, develop cooperative enterprises and improve participation in markets. Our supplier and cooperative programs address value chain development, financial inclusion, access to markets and sustainable, climate resilient enterprise growth."
                ],
                "points": [
                  "Supplier assessment, procurement readiness, qualification requirements, capability development, commercial linkages and supply chain participation.",
                  "Cooperative enterprise strategy, member value proposition, product and service development, commercial performance, governance, market linkages and growth strategies.",
                  "Enterprise investment and market readiness, support to prepare for capital access, buyer and investor linkages, value chain participation, commercial partnerships and program outcome tracking."
                ]
              }
            ]
          }
        ]
      },
      {
        "type": "ledger",
        "id": "solutions",
        "dark": true,
        "h2": "Our packaged solutions",
        "groups": [
          {
            "rows": [
              {
                "id": "enterprise-impact-program",
                "t": "Enterprise Impact Program",
                "paras": [
                  "A designed and delivered enterprise support program for development institutions, foundations, corporates, investors and sector networks. We assess needs, design targeted interventions, recruit participants, deliver advisory and coaching, support implementation and report progress."
                ]
              },
              {
                "id": "enterprise-launchpad",
                "t": "Enterprise Launchpad",
                "paras": [
                  "Structured programs for early stage entrepreneurs and growth enterprises, bringing together business model validation, product development, coaching, market testing, financial and investment readiness and enterprise growth support."
                ]
              },
              {
                "id": "business-leadership-fellowship",
                "t": "Business Leadership Fellowship",
                "paras": [
                  "Design and delivery of fellowships for entrepreneurs and business leaders, combining practical learning, mentoring, peer networks and support for enterprise growth and leadership development."
                ]
              },
              {
                "id": "investment-ready-accelerator",
                "t": "Investment Ready Accelerator",
                "paras": [
                  "Structured support for enterprise cohorts preparing to grow, access markets and raise capital. We combine business diagnostics, growth advisory, financial readiness, coaching and appropriate market or investor introductions."
                ]
              },
              {
                "id": "supplier-growth-program",
                "t": "Supplier Growth Program",
                "paras": [
                  "Support for institutions and corporates developing qualified local suppliers. We assess supplier capabilities, address readiness gaps, support procurement participation and strengthen commercial linkages."
                ]
              },
              {
                "id": "growth-blueprint",
                "t": "Growth Blueprint",
                "paras": [
                  "A business growth assessment and practical expansion strategy covering commercial opportunities, performance, operating requirements, financial resources and implementation priorities."
                ]
              },
              {
                "id": "commercialisation-lab",
                "t": "Commercialisation Lab",
                "paras": [
                  "Support for founders and enterprises to develop viable business models, validate demand, define pricing, strengthen revenue strategies and commercialise products or services."
                ]
              },
              {
                "id": "product-innovation-lab",
                "t": "Product Innovation Lab",
                "paras": [
                  "Development and assessment of new products and services, customer needs, commercial viability, positioning and launch arrangements."
                ]
              },
              {
                "id": "enterprise-performance-program",
                "t": "Enterprise Performance Program",
                "paras": [
                  "Assessment of operating models, business processes, management systems and performance barriers, with practical improvement plans and implementation support."
                ]
              },
              {
                "id": "cooperative-growth-program",
                "t": "Cooperative Growth Program",
                "paras": [
                  "Support for cooperatives seeking to improve member value, develop products and services, strengthen governance and operations, create commercial opportunities and grow."
                ]
              }
            ]
          }
        ]
      },
      {
        "type": "split",
        "h2": "Related services",
        "paras": [
          "We bring together relevant disciplines across our six core services and work with specialist partners when an assignment requires additional expertise or professional authorisation."
        ],
        "chips": [
          {
            "label": "Credence Capital and Investment",
            "href": "/services/capital-raising"
          },
          {
            "label": "Credence Markets",
            "href": "/services/trade-growth"
          },
          {
            "label": "Credence Intelligence",
            "href": "/services/research"
          },
          {
            "label": "Corporate training with Credence Institute",
            "href": "https://www.credenceinstitute.ac/corporate-training"
          }
        ]
      },
      {
        "type": "cta",
        "h2": "Discuss an enterprise program",
        "p": "Tell us who the program or business serves, where it operates and the outcomes you need.",
        "links": [
          {
            "label": "Book a consultation",
            "href": "/consult?consult=enterprise-development"
          },
          {
            "label": "Email connect@credence.africa",
            "href": "mailto:connect@credence.africa"
          }
        ]
      }
    ]
  },
  "research": {
    "name": "Credence Intelligence",
    "tagline": "Research and Market Intelligence",
    "summary": "We provide research and market intelligence, sector and investment research, political and regulatory intelligence, feasibility studies, market assessments, data analysis, monitoring and evaluation and impact research to inform business, investment, policy and institutional decisions in Kenya and Africa. Our intelligence includes political economy, country and geopolitical risk, legislative and parliamentary developments and sector and trade intelligence. Our owned intelligence products provide recurring access to market, sector, investment and policy research, data and opportunity information.",
    "title": "Research and Market Intelligence in Africa | Credence Africa",
    "description": "Market research, investment and policy intelligence, feasibility studies, impact research and data products for decisions in Kenya and across Africa.",
    "hero": {
      "title": "Credence Intelligence",
      "tagline": "Research and Market Intelligence",
      "intro": "Credence Intelligence is our research and market intelligence practice. We provide business leaders, investors, policymakers and institutions with evidence to understand markets, assess commercial opportunities, manage exposure, develop strategy and evaluate performance.",
      "crumbs": [
        {
          "label": "Services",
          "href": "/services"
        },
        {
          "label": "Credence Intelligence"
        }
      ],
      "btn1": {
        "label": "Commission research",
        "href": "/consult?consult=research"
      },
      "btn2": {
        "label": "See our intelligence products",
        "href": "#solutions"
      }
    },
    "sections": [
      {
        "type": "statement",
        "lead": "Our owned intelligence products provide recurring access to market, sector, investment and policy research, data and opportunity information.",
        "rest": "Our intelligence includes political economy, country and geopolitical risk, legislative and parliamentary developments and sector and trade intelligence."
      },
      {
        "type": "split",
        "h2": "Who we work with",
        "paras": [
          "We work primarily with institutional investors, fund managers, development finance institutions, corporates, private enterprises, development agencies, foundations, industry associations, NGOs and program implementers seeking evidence and intelligence to inform important decisions. We undertake selected public institution research assignments where they advance investment, enterprise, trade or development outcomes."
        ],
        "chips": [
          {
            "label": "Investors and Capital Platforms",
            "href": "/who-we-work-with/investors-and-capital-platforms"
          },
          {
            "label": "Corporations",
            "href": "/who-we-work-with/corporations"
          },
          {
            "label": "Nonprofits and Development Organisations",
            "href": "/who-we-work-with/non-profits"
          },
          {
            "label": "Industry Associations and Ecosystem Actors",
            "href": "/who-we-work-with/industry-associations"
          }
        ]
      },
      {
        "type": "ledger",
        "id": "services",
        "h2": "Our services",
        "groups": [
          {
            "rows": [
              {
                "id": "capital-markets-and-investment-intelligence",
                "t": "Capital markets and investment intelligence",
                "paras": [
                  "We provide investors, financial institutions, fund managers and investment promotion institutions with evidence to support capital deployment, investment strategy and opportunity assessment. Our research also covers financial services investment, international financial institutions, development finance, private capital mobilisation, the financial and regulatory environment and opportunities for investment in African SMEs. An Investor Sector Screen provides a scoped company landscape and shortlist against the investor's screening criteria."
                ],
                "points": [
                  "Country and investment climate intelligence, capital markets and funding landscape research, investment opportunity mapping, sector and market intelligence, commercial opportunity analysis and investment research.",
                  "Investment pipeline research, sector profiles, investor mandate relevant evidence, investment decision briefs, market and commercial due diligence research and analysis of financing conditions."
                ]
              },
              {
                "id": "market-sector-and-competitive-intelligence",
                "t": "Market, sector and competitive intelligence",
                "paras": [
                  "We help business leaders and institutions understand markets, demand, industry structure and commercial opportunities. We produce trade information and research on market linkages, export potential, international market development, regional integration, market access and barriers to trade. Clients may commission a Focused Market Scan for a defined commercial question or a Market Entry Study for a more detailed assessment."
                ],
                "points": [
                  "Market sizing and market research, sector and industry analysis, competitor and customer analysis, market trends, consumer and enterprise behaviour, demand assessment and value chain mapping.",
                  "Market entry, trade and expansion research, supplier and buyer landscape research, enterprise needs assessments, commercial opportunity studies and executive intelligence reports."
                ]
              },
              {
                "id": "political-public-policy-economic-and-regulatory-intelligence",
                "t": "Political, public policy, economic and regulatory intelligence",
                "paras": [
                  "We monitor changes in the policy, political, regulatory and economic environment and explain the implications for businesses, sectors, investors and institutions. Our political intelligence reports cover political economy analysis, country and geopolitical risk, legislative and parliamentary monitoring, regulatory horizon scanning, stakeholder and power mapping, policy foresight, political scenario planning and regulatory scenario analysis."
                ],
                "points": [
                  "Political, legislative, regulatory and policy monitoring, national and county government developments, economic trends, emerging commercial risks, policy and regulatory exposure and executive alerts and briefings.",
                  "Public policy research, legal and regulatory landscape analysis, investment climate research, sector policy assessment, business environment evidence and research supporting advocacy and institutional reform."
                ]
              },
              {
                "id": "commissioned-research-feasibility-and-market-assessments",
                "t": "Commissioned research, feasibility and market assessments",
                "paras": [
                  "We undertake research assignments tailored to the decisions or evidence needs of a client. We also carry out economic impact assessments of legislation, regulatory impact assessments, policy effectiveness studies, institutional and development ecosystem research and evidence reviews for program and reform design."
                ],
                "points": [
                  "Research design and methodology, desk research, surveys, interviews, stakeholder consultations, data collection and analysis, qualitative and quantitative research, validation and synthesis of findings.",
                  "Feasibility studies, market and project assessments, commercial viability research, enterprise needs assessments, sector and value chain studies and research informing program and investment design."
                ]
              },
              {
                "id": "monitoring-evaluation-learning-and-impact-research",
                "t": "Monitoring, evaluation, learning and impact research",
                "paras": [
                  "We help development institutions, investors, foundations, corporates and implementers understand project, investment and program performance and the outcomes achieved. We assess development, policy and market systems interventions using evidence of changes in firm capability, investment and capital mobilisation, trade facilitation, market access, income generation and employment, with attribution and limitations made clear."
                ],
                "points": [
                  "Baseline and endline research, monitoring and results frameworks, indicator design, data collection, beneficiary and enterprise assessments, performance evaluations, impact research and learning reports.",
                  "Tracking investment, financing, enterprise growth, trade, market access, policy implementation, jobs and income outcomes, supported by defined evidence sources and appropriate methods."
                ]
              },
              {
                "id": "data-products-publications-and-intelligence-subscriptions",
                "t": "Data products, publications and intelligence subscriptions",
                "paras": [
                  "We develop bespoke intelligence desks, recurring research and data services for institutions and business leaders requiring evidence specific to their operating environment. We agree the monitoring questions, geographic and sector coverage, delivery schedule and review requirements. Our Institutional Intelligence Desk supplies client specific briefings and analysis; our standard intelligence subscriptions and publications are listed separately as products."
                ],
                "points": [
                  "Commissioned executive briefings, sector monitoring, regulatory alerts, bespoke dashboards, research datasets, company mapping and business and investment opportunity tracking.",
                  "Clear research scope, source documentation, verification of available information, methodology, coverage, update cadence and material assumptions and limitations, subject to applicable data and usage rights."
                ]
              }
            ]
          }
        ]
      },
      {
        "type": "ledger",
        "id": "solutions",
        "dark": true,
        "h2": "Our intelligence products",
        "paras": [
          "We develop owned, repeatable knowledge and data products for investors, businesses and institutions that need continuing access to evidence on African markets. These products are distributed as standard publications, defined subscriptions or data collections, with coverage, frequency, methodology and access specified for each release. Bespoke studies, feasibility assessments and evaluations remain commissioned research services."
        ],
        "groups": [
          {
            "rows": [
              {
                "id": "credence-intelligence-briefs",
                "t": "Credence Intelligence Briefs",
                "paras": [
                  "Concise research led executive briefings on a defined market, sector, policy development or business issue, providing evidence, context and implications for decision makers."
                ],
                "links": [
                  {
                    "label": "Register for briefings",
                    "href": "#briefings"
                  }
                ]
              },
              {
                "id": "credence-sector-reports",
                "t": "Credence Sector Reports",
                "paras": [
                  "In depth published sector intelligence on demand, market size, industry structure, companies, value chains, competition, regulation and investment or growth opportunities."
                ]
              },
              {
                "id": "credence-market-pulse",
                "t": "Credence Market Pulse",
                "paras": [
                  "Subscription access to recurring market and business intelligence, tracking market trends, commercial developments, sector opportunities and material changes across the covered geographies."
                ]
              },
              {
                "id": "credence-policy-monitor",
                "t": "Credence Policy Monitor",
                "paras": [
                  "Subscription access to political, legislative, parliamentary, county, policy and regulatory developments, with timely intelligence briefs and analysis of business implications."
                ]
              },
              {
                "id": "credence-capital-monitor",
                "t": "Credence Capital Monitor",
                "paras": [
                  "A recurring investment and capital markets intelligence product covering investment activity, capital providers, financing conditions, sector opportunities and trends relevant to African investment mandates."
                ]
              },
              {
                "id": "credence-market-data",
                "t": "Credence Market Data",
                "paras": [
                  "Curated datasets, industry and company directories, sector maps and data tables on defined markets, with documented sources, coverage and material limitations."
                ]
              },
              {
                "id": "credence-opportunity-tracker",
                "t": "Credence Opportunity Tracker",
                "paras": [
                  "A maintained information product tracking relevant investment, enterprise financing, trade, procurement, development funding and commercial opportunities across defined sectors and markets. Each collection records source, eligibility or mandate criteria and available information."
                ]
              }
            ]
          }
        ],
        "note": "Approved public reports, research publications and selected findings are made available through Credible Insights. Research remains subject to the applicable source licences, client confidentiality, permissions and publication arrangements."
      },
      {
        "type": "split",
        "h2": "Related services",
        "paras": [
          "We bring together relevant disciplines across our six core services and work with specialist partners when an assignment requires additional expertise or professional authorisation."
        ],
        "chips": [
          {
            "label": "Credence Capital and Investment",
            "href": "/services/capital-raising"
          },
          {
            "label": "Credence Public Affairs",
            "href": "/services/public-affairs"
          },
          {
            "label": "Credible Perspectives",
            "href": "/services/credible-perspectives"
          },
          {
            "label": "Report launches with Credence Engage",
            "href": "https://www.credenceengage.com/services/book-report-launches"
          }
        ]
      },
      {
        "type": "cta",
        "h2": "Commission research or intelligence",
        "p": "Tell us the decision, the question and the market you need to understand.",
        "links": [
          {
            "label": "Book a consultation",
            "href": "/consult?consult=research"
          },
          {
            "label": "Email connect@credence.africa",
            "href": "mailto:connect@credence.africa"
          }
        ]
      }
    ]
  },
  "credible-perspectives": {
    "name": "Credible Perspectives",
    "tagline": "Media and Publishing",
    "summary": "We are an independent editorial and professional media platform exploring the people, businesses, institutions and decisions shaping African economies. Through Credible Insights, our podcast, magazine, newsletter, explainers and other original publications, we make business, finance, markets, policy and specialist expertise accessible and useful. Credible Perspectives Studio produces corporate podcasts, films, publications, strategic communications and in depth event media for businesses and institutions.",
    "title": "Corporate Podcasts, Media and Publishing | Credible Perspectives",
    "description": "Corporate podcasts, documentaries, explainers, event media and commissioned publications, with independent coverage of African business and public policy.",
    "hero": {
      "title": "Credible Perspectives",
      "tagline": "Media and Publishing",
      "intro": "Credible Perspectives is a business, economic and public policy media and publishing platform. Our vision is to make serious, practical knowledge about African economies, businesses and institutions more accessible to the people building, investing in and leading them.",
      "crumbs": [
        {
          "label": "Services",
          "href": "/services"
        },
        {
          "label": "Credible Perspectives"
        }
      ],
      "btn1": {
        "label": "Commission a media project",
        "href": "/consult?consult=perspectives"
      },
      "btn2": {
        "label": "Read Credible Perspectives",
        "href": "https://perspectives.credence.africa"
      }
    },
    "sections": [
      {
        "type": "statement",
        "lead": "We are interested in how money moves, how businesses are built and scaled, how markets function and how public policy shapes economic outcomes.",
        "rest": "We examine business models, investment decisions, innovation, enterprise journeys, institutional performance, regulatory developments and the systems that determine whether people and businesses participate in economic opportunity. Our coverage starts in Kenya, extends across Africa and examines relevant international markets and relationships."
      },
      {
        "type": "split",
        "h2": "An independent editorial platform",
        "paras": [
          "We want African business leaders, innovators, researchers, investors and specialists to explain how their industries work, the decisions they make, the challenges they face and the opportunities they see, in their own voices and with the depth those subjects deserve.",
          "Many of the people with the most useful knowledge of a sector spend their time operating businesses, conducting research or building institutions. We create space for their expertise through researched interviews, long form conversations, explanatory journalism, practical features, documentaries and publications. Our editorial work translates complex information into accessible, substantive content for CEOs, investors, managers, entrepreneurs, professionals, policymakers and informed audiences. Our principal coverage includes finance, investment, trade, enterprise, technology, health, mobility and public policy.",
          "We combine research, editorial judgement, informed interviewing, storytelling and professional production. We examine evidence, identify sources, explain context and distinguish reported facts, personal experience and interpretation. We publish original work through our own editorial channels and retain editorial control over topics, reporting and contributor selection."
        ],
        "compact": true
      },
      {
        "type": "split",
        "h2": "Credible Perspectives Studio",
        "paras": [
          "Credible Perspectives Studio is our commissioned media, communications and publishing practice. We work with corporate organisations, executive teams, communications and marketing teams, development institutions, professional associations and conference organisers seeking to explain their work, develop visible expertise, communicate with stakeholders and create lasting media assets.",
          "Commissioned and sponsored material is distinguished from our independent editorial work and is produced under agreed terms for factual review, permissions, rights and publication."
        ]
      },
      {
        "type": "ledger",
        "id": "services",
        "h2": "Our services",
        "groups": [
          {
            "rows": [
              {
                "id": "corporate-podcasts-executive-conversations-and-expert-visibility",
                "t": "Corporate podcasts, executive conversations and expert visibility",
                "paras": [
                  "We develop and produce corporate podcasts, executive interview series and leadership conversations that help organisations communicate expertise, deepen understanding of their work and reach relevant decision makers. We also help business leaders and subject specialists develop substantive public profiles through thoughtful, researched interviews, commentary and professional content.",
                  "Our production scope includes audience and editorial concept development, topic planning, research, guest preparation, scripting, hosting, filming, sound, editing, graphics, captions, trailers, full episodes and shorter edits for agreed distribution channels. We develop pilots, standalone features and continuing corporate media series."
                ],
                "links": [
                  {
                    "label": "Corporate podcasts",
                    "href": "https://perspectives.credence.africa/services/corporate-media-production/corporate-podcasts"
                  }
                ]
              },
              {
                "id": "explainers-and-educational-media",
                "t": "Explainers and educational media",
                "paras": [
                  "We produce corporate videos, explainers and educational media that translate complex products, services, technical processes, research findings, financial concepts, regulations and policy developments into content suited to the intended audience. We combine source review, research, interview preparation, scripts, graphics, filming, editing and appropriate versions for the organisation's channels."
                ],
                "links": [
                  {
                    "label": "Corporate video",
                    "href": "https://perspectives.credence.africa/services/corporate-media-production/corporate-video"
                  }
                ]
              },
              {
                "id": "documentaries-impact-films-and-institutional-storytelling",
                "t": "Documentaries, impact films and institutional storytelling",
                "paras": [
                  "We document business operations, enterprise and founder journeys, institutional programs, development outcomes and sector change through long form films and shorter documentary features. We develop the concept, research the subject, prepare and interview contributors, undertake field production and edit evidence led stories. We distinguish participant accounts from measured outcomes and agree consent, factual review and usage rights before release."
                ],
                "links": [
                  {
                    "label": "Commissioned documentaries",
                    "href": "https://perspectives.credence.africa/services/corporate-media-production/commissioned-documentaries"
                  }
                ]
              },
              {
                "id": "beyond-the-panel",
                "t": "Beyond the Panel: Event Media and Business Conversations",
                "paras": [
                  "We extend the intellectual and commercial value of conferences, exhibitions, summits, investment forums, trade missions, industry roundtables and other business events. Speakers often have limited time within a keynote or panel to explain the decisions, technical questions and practical experience that would be valuable to delegates. Beyond the Panel gives selected keynote speakers, panelists and subject experts time for substantive, researched interviews of typically 30 to 45 minutes, with extended conversations of up to one hour where appropriate.",
                  "Working with Credence Engage and the event organiser, we design a dedicated interview and content program alongside the event agenda. We prepare questions based on each speaker's experience and topic, record conversations before, during or after the event and produce full interviews for agreed release before or after the event. The event's expertise becomes useful to audiences beyond the venue and continues to serve delegates after the conference ends.",
                  "The program extends to delegates, investors, founders, buyers, sponsors, exhibitors and other invited participants. We capture their perspectives, business stories, sector expertise, innovations and commercial intentions. With consent, we produce short business introduction videos that enable relevant buyers, investors, partners and suppliers to discover one another, understand their business propositions and arrange follow up conversations.",
                  "Credence Engage leads event planning, convening, delegate experience and business matchmaking as separately scoped. Credible Perspectives leads the editorial preparation, interviews and media production. The joint offering helps event organisers build an event content library, offer additional value to speakers and delegates, support commercial connections and give sponsors and exhibitors relevant, reusable media. Participation and publication follow agreed consent, confidentiality, sponsorship disclosure and rights arrangements.",
                  "Event organisers may commission the following coverage as part of a tailored media program:"
                ],
                "points": [
                  "Pre event speaker conversations, topic explainers, speaker profiles, program previews and enterprise or investor stories that build informed interest in the event.",
                  "An on site interview studio for full length speaker and panelist conversations, delegate interviews, investor and founder conversations, exhibitor demonstrations and curated business introductions.",
                  "Business connection profiles: concise videos introducing participating companies, their products, markets, investment interests or partnership needs, shared with relevant opted in participants or audiences.",
                  "Event knowledge coverage: selected panel and keynote recordings, sector explainers, thematic summaries, expert exchanges, highlights and written insights that preserve the substance of the discussions.",
                  "Sponsor and exhibitor media: clearly identified partner features, product demonstrations, client stories and interviews that explain the sponsor's contribution or the exhibitor's commercial proposition.",
                  "Post event media library: full interviews, searchable or chaptered recordings where commissioned, transcripts, short social edits, thematic recap films, newsletters, editorial features and curated assets for continued business engagement."
                ],
                "links": [
                  {
                    "label": "Plan an event with Credence Engage",
                    "href": "https://www.credenceengage.com/plan-your-event"
                  }
                ]
              },
              {
                "id": "commissioned-corporate-publications",
                "t": "Commissioned corporate publications",
                "paras": [
                  "We help organisations produce annual reports, corporate and industry magazines, program reports, stakeholder publications, thought leadership reports, branded newsletters, digital guides and other publications. We organise approved source material, interview contributors, develop editorial structure and content, edit, design and prepare agreed digital or print ready outputs. Original research is commissioned through Credence Intelligence where required."
                ],
                "links": [
                  {
                    "label": "Corporate publications",
                    "href": "https://perspectives.credence.africa/services/commissioned-corporate-publications"
                  }
                ]
              },
              {
                "id": "pr-media-and-corporate-communications",
                "t": "PR, media and corporate communications",
                "paras": [
                  "We develop corporate communications, editorial content, media relations, executive thought leadership and communication programs around a defined audience and purpose. Our work includes communications planning, corporate narratives, executive interviews and articles, speeches, media materials, spokesperson preparation and targeted media outreach. Policy influence, regulatory engagement and crisis public affairs mandates are delivered with Credence Public Affairs when required."
                ],
                "links": [
                  {
                    "label": "Corporate communications",
                    "href": "https://perspectives.credence.africa/services/pr-media-corporate-communications"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "type": "ledger",
        "id": "solutions",
        "dark": true,
        "h2": "Our editorial products",
        "paras": [
          "Our owned editorial products form a distinct publishing portfolio. They serve readers, viewers, listeners and professional audiences directly through our publishing channels, with free or paid access as specified for each publication or series. Corporate commissions remain Studio services."
        ],
        "groups": [
          {
            "rows": [
              {
                "id": "credible-insights",
                "t": "Credible Insights",
                "paras": [
                  "Our editorial and knowledge platform bringing together articles, analysis, business stories, expert commentary, sector insights and published research from Credible Perspectives and Credence Intelligence. Readers explore the issues, institutions, sectors and themes shaping African markets."
                ],
                "links": [
                  {
                    "label": "Read Credible Insights",
                    "href": "https://perspectives.credence.africa/insights"
                  }
                ]
              },
              {
                "id": "credible-perspectives-podcast",
                "t": "Credible Perspectives Podcast",
                "paras": [
                  "Original audio and video conversations with business leaders, entrepreneurs, investors, researchers, practitioners and specialists. We explore how businesses and industries work, the decisions behind growth, finance and investment, public policy and economic development, with room for technical detail and practical experience. Series include Credible Business, Credible Cooperatives, Credible Women, Credible Experts and other subject focused conversations."
                ],
                "links": [
                  {
                    "label": "Listen to the podcasts",
                    "href": "https://perspectives.credence.africa/podcasts"
                  }
                ]
              },
              {
                "id": "credible-perspectives-magazine",
                "t": "Credible Perspectives Magazine",
                "paras": [
                  "Thematic business and economic publications featuring original reporting, interviews, profiles, analysis, case studies and specialist perspectives. Each issue is organised around sectors, institutions or issues shaping enterprise, capital, trade, innovation and public policy."
                ],
                "links": [
                  {
                    "label": "Open the magazine",
                    "href": "https://perspectives.credence.africa/magazine"
                  }
                ]
              },
              {
                "id": "credible-perspectives-explainers",
                "t": "Credible Perspectives Explainers",
                "paras": [
                  "Original research led written, audio and video explanations of financial concepts, business systems, market developments, technology, policy and regulation. We unpack how processes work and the practical implications for business leaders and professionals."
                ]
              },
              {
                "id": "the-credible-dispatch",
                "t": "The Credible Dispatch: Credible Perspectives Newsletter",
                "paras": [
                  "A regular editorial briefing that brings together selected analysis, stories, interviews, market developments and relevant publications for readers following African business and economic affairs."
                ],
                "links": [
                  {
                    "label": "Read The Credible Dispatch",
                    "href": "https://perspectives.credence.africa/dispatch"
                  }
                ]
              },
              {
                "id": "credible-perspectives-documentaries",
                "t": "Credible Perspectives Documentaries",
                "paras": [
                  "Original long form and short documentary features examining businesses, sectors, institutions, innovation and the people shaping economic development, with researched storytelling and evidence."
                ],
                "links": [
                  {
                    "label": "Watch the documentaries",
                    "href": "https://perspectives.credence.africa/documentaries"
                  }
                ]
              },
              {
                "id": "credible-perspectives-books-and-research-publications",
                "t": "Credible Perspectives Books and Research Publications",
                "paras": [
                  "Original digital books, practical guides, thematic publications and selected research reports designed for professional learning and informed decision making. Credence Intelligence develops research and data products; Credible Perspectives provides the editorial publishing channel for approved public work."
                ],
                "links": [
                  {
                    "label": "Browse e-books",
                    "href": "https://perspectives.credence.africa/ebooks"
                  },
                  {
                    "label": "Browse reports",
                    "href": "https://perspectives.credence.africa/reports"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "type": "split",
        "h2": "Related services",
        "paras": [
          "We bring together relevant disciplines across our six core services and work with specialist partners when an assignment requires additional expertise or professional authorisation."
        ],
        "chips": [
          {
            "label": "Credence Intelligence",
            "href": "/services/research"
          },
          {
            "label": "Credence Public Affairs",
            "href": "/services/public-affairs"
          },
          {
            "label": "Conferences and summits with Credence Engage",
            "href": "https://www.credenceengage.com/services/conferences-summits"
          },
          {
            "label": "Read Credible Perspectives",
            "href": "https://perspectives.credence.africa"
          }
        ]
      },
      {
        "type": "cta",
        "h2": "Commission a media project",
        "p": "Tell us the audience, the subject and the format you have in mind.",
        "links": [
          {
            "label": "Book a consultation",
            "href": "/consult?consult=perspectives"
          },
          {
            "label": "Email connect@credence.africa",
            "href": "mailto:connect@credence.africa"
          }
        ]
      }
    ]
  }
};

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
      "href": "/consult?consult=engage"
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
          "q": "Can you manage an event under our organization's brand",
          "a": "Yes. Client-owned event planning and delivery is a commercial service. The scope can be tailored to the event and the support your organization requires."
        },
        {
          "q": "Do you support conferences and MICE programs",
          "a": "Yes. Share the meeting or conference purpose, location, delegate profile and travel requirements so the relevant arrangements can be scoped."
        },
        {
          "q": "Can we commission a product launch",
          "a": "Yes. Explain the product, target audience, desired experience and commercial objectives. Agree demonstrations, production and enquiry handling in the event plan."
        },
        {
          "q": "Can an NGO commission a stakeholder forum",
          "a": "Yes. Include the program objective, participants, funder requirements and reporting needs so the convening is designed around the institution's brief."
        },
        {
          "q": "Do you handle entertainment events",
          "a": "Entertainment production can be included in an agreed commission. Program, venue, performer, technical, permission and safety responsibilities must be specified."
        },
        {
          "q": "What does neutral political event logistics include",
          "a": "It concerns operational event work such as venue arrangements, production, schedules, registration and coordination. The specific services and responsibilities belong in the event brief."
        },
        {
          "q": "How do we attend or sponsor your own events",
          "a": "Visit the event platform and the individual event page. Review its current date, program, ticket options and sponsorship or exhibition arrangements."
        },
        {
          "q": "How are event management fees quoted",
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
          "href": "/consult?consult=engage"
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
