import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BriefingsBand } from "@/components/site/briefings-band";
import { Arrow, Chip, Pill, SmartLink } from "@/components/site/primitives";
import { XPosts } from "@/components/x-posts";
import { prepareArticle } from "@/lib/article-html";
import { getInsight, getInsights } from "@/lib/insights";
import { servicePages } from "@/lib/service-pages";
import { siteUrl } from "@/lib/site-map";
import { cn } from "@/lib/utils";
import { Comments, CopyLinkButton, LikeButton, ViewCounter, WaitForPage } from "./interactive";

// Edits go live as soon as they are saved, so each visit reads the insight afresh.
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const insight = await getInsight(slug);

  if (!insight) {
    return {
      title: 'Insight Not Found',
    };
  }

  const title = insight.seoTitle || insight.title;
  const description = insight.seoDescription || prepareArticle(insight.content).dek;
  const images = [insight.image || "/hero-terrace.jpg"];

  return {
    title,
    description: description,
    openGraph: {
      title,
      siteName: "Credence Africa",
      url: "./",
      description: description,
      images,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: description,
      images,
    }
  };
}

/** The core service an article leads to, from the word its category opens with. */
const serviceFor = (category = "") => {
  if (/^trade/i.test(category)) return "trade-growth";
  if (/^capital/i.test(category)) return "capital-raising";
  if (/^(policy|regulatory)/i.test(category)) return "public-affairs";
  return "research";
};

/** The design's article typography, applied to the editor's HTML. The opening paragraph is the lead. */
const bodyCls = [
  "rich-text prose max-w-none text-[16px] leading-[1.75] text-[#2E2E33] [&>:first-child]:mt-0",
  "[&_p]:mb-[22px] [&_p]:mt-0",
  "[&>p:first-child]:mb-8 [&>p:first-child]:text-[20px] [&>p:first-child]:leading-[1.55] [&>p:first-child]:tracking-[-0.01em] [&>p:first-child]:text-ink max-[720px]:[&>p:first-child]:text-[17px]",
  "[&_h2]:mb-4 [&_h2]:mt-12 [&_h2]:scroll-mt-6 [&_h2]:text-[25px] [&_h2]:font-medium [&_h2]:leading-[1.25] [&_h2]:tracking-[-0.02em] [&_h2]:text-ink [&_h2_*]:font-medium",
  "[&_blockquote]:my-10 [&_blockquote]:border-l-[3px] [&_blockquote]:border-primary [&_blockquote]:py-1 [&_blockquote]:pl-7 [&_blockquote]:text-[23.5px] [&_blockquote]:font-normal [&_blockquote]:not-italic [&_blockquote]:leading-[1.35] [&_blockquote]:tracking-[-0.015em] [&_blockquote]:text-ink [&_blockquote_p]:m-0 [&_blockquote_p]:before:content-none [&_blockquote_p]:after:content-none",
  "[&_ul]:mb-6 [&_ul]:mt-0 [&_ul]:flex [&_ul]:list-none [&_ul]:flex-col [&_ul]:gap-2.5 [&_ul]:p-0",
  "[&_ul>li]:relative [&_ul>li]:my-0 [&_ul>li]:pl-7 [&_ul>li]:leading-[1.6]",
  "[&_ul>li::before]:absolute [&_ul>li::before]:left-0 [&_ul>li::before]:top-3 [&_ul>li::before]:size-1.5 [&_ul>li::before]:bg-primary [&_ul>li::before]:content-['']",
  "[&_a]:text-ink [&_a:hover]:text-primary-deep",
].join(" ");

const metaLabel = "block text-[11px] uppercase tracking-[0.08em] text-[#7A7A7A]";
const shareCls =
  "inline-flex size-[38px] items-center justify-center rounded-full border border-white/[0.22] text-white hover:border-primary hover:text-primary";

function ShareIcon({ d, size = 15 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  // "More insights" shows the three most recent others, so the newest four always hold enough.
  const [insight, newest] = await Promise.all([getInsight(slug), getInsights(4)]);
  if (!insight) notFound();

  const related = newest.filter((i) => i.id !== insight.id).slice(0, 3);
  const article = prepareArticle(insight.content);
  const serviceKey = serviceFor(insight.category);
  const service = servicePages[serviceKey];
  const address = `${siteUrl}/insights/${insight.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    mainEntityOfPage: address,
    headline: insight.title,
    description: article.dek,
    image: insight.image ?? undefined,
    datePublished: insight.createdAt,
    dateModified: insight.updatedAt,
    author: { "@type": "Organization", name: insight.author, url: siteUrl },
    publisher: { "@type": "Organization", name: "Credence Africa", url: siteUrl },
  };
  const url = encodeURIComponent(address);
  const title = encodeURIComponent(insight.title);
  const share = [
    { label: "Share on LinkedIn", href: `https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${title}`, d: "M6 10v9M6 6v.01M10 19v-9M10 14a4 4 0 0 1 8 0v5" },
    { label: "Share on X", href: `https://twitter.com/intent/tweet?url=${url}&text=${title}`, d: "M4 4l16 16M20 4L4 20", size: 13 },
  ];

  return (
    <WaitForPage className="bg-white leading-[1.7] text-ink">
      {/* CMS text: `<` is escaped so a title cannot close the script tag. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <ViewCounter id={insight.id} />

      {/* Masthead */}
      <section className="on-dark bg-ink pt-[168px] text-white">
        <div className="wrap">
          <nav className="cr-in cr-d1 mb-10" aria-label="Breadcrumb">
            <ol className="m-0 flex list-none flex-wrap items-center gap-2 p-0 text-[12.5px] text-white/[0.65]">
              <li>
                <SmartLink href="/" className="hit text-white/[0.65]">Home</SmartLink>
              </li>
              <li aria-hidden="true" className="text-white/[0.35]">/</li>
              <li>
                <SmartLink href="/insights" className="hit text-white/[0.65]">Insights</SmartLink>
              </li>
              {insight.category && (
                <>
                  <li aria-hidden="true" className="text-white/[0.35]">/</li>
                  <li aria-current="page" className="eb text-white">{insight.category}</li>
                </>
              )}
            </ol>
          </nav>
          <div className="cr-in cr-d2 max-w-[980px]">
            <h1 className="mb-6 mt-0 text-balance break-words text-[clamp(34px,4.14vw,59.5px)] font-normal leading-[1.04] tracking-[-0.035em]">
              {insight.title}
            </h1>
            {article.dek && <p className="m-0 max-w-[720px] text-[17px] leading-[1.55] text-body-dark">{article.dek}</p>}
          </div>
          <div className="cr-in mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-white/[0.16] pb-[120px] pt-6 ![animation-delay:0.5s]">
            <div className="flex flex-wrap items-center gap-7 text-[13px] text-body-dark">
              {insight.author && (
                <span className="inline-flex items-center gap-3">
                  <span aria-hidden="true" className="inline-flex size-10 items-center justify-center rounded-full border border-[#333] bg-tile text-[11.5px] text-primary">
                    CA
                  </span>
                  <span className="font-medium text-white">{insight.author}</span>
                </span>
              )}
              <span>
                <span className={metaLabel}>Published</span>
                {insight.date}
              </span>
              <span>
                <span className={metaLabel}>Reading time</span>
                {Math.max(1, Math.ceil(insight.wordCount / 200))} min read
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="mr-1 text-[11.5px] text-[#7A7A7A]">Share</span>
              {share.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className={shareCls}>
                  <ShareIcon d={s.d} size={s.size} />
                </a>
              ))}
              <a href={`mailto:?subject=${title}&body=${url}`} aria-label="Share by email" className={shareCls}>
                <ShareIcon d="M3 6h18v12H3zM3 7l9 6 9-6" />
              </a>
              <CopyLinkButton className={shareCls}>
                <ShareIcon d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
              </CopyLinkButton>
            </div>
          </div>
        </div>
      </section>

      {/* Featured image, half over the masthead */}
      <section className="bg-[linear-gradient(#0A0A0A_0_50%,#FFFFFF_50%_100%)]">
        <div className="wrap">
          <div className="ph cr-in relative -mt-[72px] h-[clamp(280px,38vw,560px)] ![animation-delay:0.7s]">
            {insight.image && (
              <Image src={insight.image} alt={insight.title} fill className="object-cover" data-ai-hint="article header" />
            )}
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="pb-28 pt-[72px]">
        <div className="wrap grid grid-cols-[240px_minmax(0,1fr)] items-start gap-20 max-[960px]:grid-cols-1 max-[960px]:gap-10">
          <aside className="max-[960px]:hidden">
            <div className="sticky top-8 flex flex-col gap-7">
              {article.toc.length > 0 && (
                <div>
                  <div className="mb-3 text-[11px] uppercase tracking-[0.1em] text-mute">In this article</div>
                  <ol className="m-0 list-none border-l border-line p-0">
                    {article.toc.map((t, i) => (
                      <li key={t.id}>
                        <a
                          href={`#${t.id}`}
                          className={cn(
                            "-ml-px block border-l-2 py-2 pl-4 text-[13px] leading-[1.4] hover:border-l-ink hover:text-ink",
                            i === 0 ? "border-l-primary text-ink" : "border-l-transparent text-body-3",
                          )}
                        >
                          {t.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
              <div className="flex flex-col gap-3.5 border-t border-line pt-6">
                <span className="text-[13px] leading-[1.45]">Need this analysed for your institution?</span>
                <Pill href="/services/research" variant="dark" arrow={false} className="self-start px-[18px] py-[11px] text-[12.5px]">
                  Commission research
                  <Arrow size={13} />
                </Pill>
              </div>
            </div>
          </aside>

          <article className="min-w-0 max-w-[720px]">
            <div className={bodyCls} dangerouslySetInnerHTML={{ __html: article.html }} />
            {article.html.includes('class="twitter-tweet"') && <XPosts />}

            <div className="mt-10 flex flex-wrap items-center gap-2">
              <Chip href="/insights" className="px-3.5 py-[7px] text-[12px]">Insights</Chip>
              {insight.category && (
                <Chip href="/insights" className="px-3.5 py-[7px] text-[12px]">{insight.category}</Chip>
              )}
              <LikeButton id={insight.id} slug={insight.slug} count={insight.likes} />
            </div>

            <div className="on-dark mt-12 flex flex-wrap items-center justify-between gap-5 bg-ink p-8 text-white">
              <p className="m-0 max-w-[380px] text-[21.5px] leading-[1.25] tracking-[-0.02em]">Discuss what this means for your institution.</p>
              <div className="flex flex-wrap gap-2.5">
                <Pill href={service.hero.btn1?.href ?? "/consult"} variant="accent">Book a consultation</Pill>
                <Pill href={`/services/${serviceKey}`} variant="outlineAccent">Explore {service.name}</Pill>
              </div>
            </div>

            <Comments id={insight.id} slug={insight.slug} title={insight.title} />
          </article>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="pb-32">
          <div className="wrap">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-5 border-t border-line pt-10">
              <h2 className="h2 m-0 text-[clamp(27px,2.7vw,38px)] font-normal leading-[1.1] tracking-[-0.035em]">More insights</h2>
              <Pill href="/insights" variant="outlineDark" className="px-5 py-[11px] hover:text-primary-deep">
                All insights
              </Pill>
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-7">
              {related.map((r) => (
                <SmartLink key={r.id} href={`/insights/${r.slug}`} className="group flex flex-col gap-4 text-ink">
                  <div className="overflow-hidden">
                    {/* Zooms on card hover; `!` beats the shared `a .ph` filter transition. */}
                    <div className="ph relative h-[240px] ![transition:transform_0.8s_cubic-bezier(0.2,0.7,0.2,1),filter_0.6s_ease] group-hover:scale-[1.04]">
                      {r.image && <Image src={r.image} alt="" fill sizes="(max-width: 720px) 100vw, 33vw" className="object-cover" />}
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 text-[11.5px] text-mute">
                    {r.category && <span className="font-semibold text-primary-deep">{r.category}</span>}
                    <span>{r.date}</span>
                  </div>
                  <h3 className="m-0 text-[18px] font-medium leading-[1.3] tracking-[-0.01em] group-hover:text-primary-deep">{r.title}</h3>
                </SmartLink>
              ))}
            </div>
          </div>
        </section>
      )}

      <BriefingsBand />
    </WaitForPage>
  );
}
