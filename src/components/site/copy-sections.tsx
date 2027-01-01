import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Hero, type HeroProps } from "./hero";
import { Arrow, Chip, CtaBand, FaqJsonLd, FaqList, IconTile, JsonLd, Pill, SmartLink, num } from "./primitives";
import { LedgerRow, SeeAll } from "./read-more";

export type CopyLink = { label: string; href: string };

/** One service or product. `id` is its address on the page and `d` its plain label, shown under the name. */
export type CopyItem = { id: string; t: string; d?: string; b: string; links?: CopyLink[]; buttons?: CopyLink[] };
/** Products under a group's name. `eb` tells editorial work from commissioned work. */
export type CopyGroup = { id?: string; eb?: string; h3: string; d?: string; b?: string; links?: CopyLink[]; rows: CopyItem[] };

/** A body section of the copy template, which every content page uses. */
export type CopySection = {
  type: "statement" | "split" | "products" | "ledger" | "cards" | "steps" | "directory" | "faq" | "cta";
  id?: string;
  /** Sets the section on ink. Steps and the closing band are always dark. */
  dark?: boolean;
  /** CSS padding override, e.g. "128px 0". */
  pad?: string;
  eb?: string;
  h2?: string;
  /** Statement: the dark lead and its grey continuation. */
  lead?: string;
  rest?: string;
  /** Closing band text. Without an `h2` it is the band's large closing line. */
  p?: string;
  paras?: string[];
  /** Ledger: on phones each row opens from its title. */
  rows?: CopyItem[];
  /** Products: the ids shown first. The rest wait in their groups under "See all products"; without leads every group shows. */
  leads?: string[];
  groups?: CopyGroup[];
  /** Cards: the buttons sit under the grid. */
  links?: CopyLink[];
  chips?: CopyLink[];
  /** Directory: a caption for the chips. */
  chipsLabel?: string;
  /** `d` is the card's plain label, shown under its name. */
  cards?: { t: string; d?: string; b: string; href: string; cta?: string }[];
  steps?: string[];
  items?: { label: string; href: string; icon: string }[];
  faqs?: { q: string; a: string }[];
  img?: { src: string; alt: string; pos?: string };
};

/** `jsonLd` describes the page to search engines, beyond the trail and questions every page marks up. */
export type CopyPage = { hero: HeroProps; sections: CopySection[]; jsonLd?: object };

/** A copy-template page with the design's search title and description. */
export type SitePage = CopyPage & { title: string; description: string };

/** The design's titles are complete, so they skip the layout's " | Credence Africa" suffix. */
export const pageMetadata = (page: SitePage): Metadata => ({ title: { absolute: page.title }, description: page.description });

/** A whole copy-template page: hero, body sections and structured data. `beforeFaq` goes above the questions. */
export function CopyPageView({ page, beforeFaq }: { page: CopyPage; beforeFaq?: ReactNode }) {
  const at = page.sections.findIndex((s) => s.type === "faq");
  const faqs = page.sections[at]?.faqs;
  return (
    <>
      {page.jsonLd && <JsonLd data={page.jsonLd} />}
      {faqs && <FaqJsonLd items={faqs} />}
      <Hero {...page.hero} />
      {beforeFaq ? (
        <>
          <CopySections sections={page.sections.slice(0, at)} />
          {beforeFaq}
          <CopySections sections={page.sections.slice(at)} />
        </>
      ) : (
        <CopySections sections={page.sections} />
      )}
    </>
  );
}

const h2Section = "h2 m-0 text-balance text-[clamp(29px,2.88vw,41.5px)] font-normal leading-[1.1] tracking-[-0.035em]";

/** Heading left, copy right; one column under 900px. */
const split = "grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-start gap-14 max-[900px]:grid-cols-1 max-[900px]:gap-7";

function Links({ links, dark, className }: { links: CopyLink[]; dark: boolean; className?: string }) {
  return (
    <div className={cn("mt-2.5 flex flex-wrap gap-3", className)}>
      {links.map((l, j) =>
        j === 0 ? (
          <Pill key={l.href + j} href={l.href} variant={dark ? "light" : "dark"}>
            {l.label}
          </Pill>
        ) : (
          <Pill key={l.href + j} href={l.href} variant={dark ? "outline" : "outlineDark"}>
            {l.label}
          </Pill>
        ),
      )}
    </div>
  );
}

/** A name with its plain label on the next line, both inside the heading. */
const named = (t: string, d?: string, dark?: boolean) => (
  <>
    {t}
    {d && (
      <>
        <span className="sr-only">: </span>
        <span className={cn("mt-1 block text-[13.5px] font-medium leading-[1.4] tracking-normal", dark ? "text-primary" : "text-primary-deep")}>{d}</span>
      </>
    )}
  </>
);

const TextLinks = ({ links, dark }: { links: CopyLink[]; dark?: boolean }) =>
  links.map((l) => (
    <SmartLink
      key={l.href}
      href={l.href}
      className={cn("hit inline-flex items-center gap-2 text-[13px] font-semibold", dark ? "hover:text-primary" : "hover:text-primary-deep")}
    >
      {l.label}
      <Arrow />
    </SmartLink>
  ));

/** A product's or service's text, then what the reader can do about it. */
function ItemText({ item, dark }: { item: CopyItem; dark?: boolean }) {
  return (
    <>
      <p className={cn("m-0 text-[14.5px]", dark ? "text-body-dark" : "text-body")}>{item.b}</p>
      {(item.links || item.buttons) && (
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3">
          {item.buttons?.map((l) => (
            <Pill key={l.label} href={l.href} variant="outlineDark" className="px-[18px] py-2.5 text-[12.5px]">
              {l.label}
              <span className="sr-only">: {item.t}</span>
            </Pill>
          ))}
          {item.links && <TextLinks links={item.links} dark={dark} />}
        </div>
      )}
    </>
  );
}

/** Cells stretch to fill their row. Three sit across, or four (two by two on tablets) where three would leave one alone. */
const across = (cells: number) => cn("min-w-0", cells % 3 === 1 ? "flex-[1_1_280px] max-[1239px]:basis-[40%]" : "flex-[1_1_340px]", "max-[720px]:basis-full");

/** A group of products as one grid: its name on ink, then a cell for each. A group of four sits four across under its name. */
function ProductGroup({ id, eb, h3, d, b, links, rows }: CopyGroup) {
  const four = rows.length === 4;
  const cell = across(four ? 4 : rows.length + 1);
  return (
    <div id={id} className="bgrid flex scroll-mt-6 flex-wrap border-l border-t border-line">
      <div className={cn("on-dark flex flex-col gap-3 bg-ink p-7 text-white max-[720px]:px-5 max-[720px]:py-6", four ? "basis-full" : cell)}>
        {eb && <div className="eb text-[12px] text-body-dark">{eb}</div>}
        <h3 className="m-0 text-balance text-[clamp(21px,1.75vw,25px)] font-normal leading-[1.2] tracking-[-0.025em]">{named(h3, d, true)}</h3>
        {b && <p className="m-0 text-[14.5px] text-body-dark">{b}</p>}
        {links && (
          <div className="mt-auto flex flex-wrap gap-x-6 gap-y-3 pt-1">
            <TextLinks links={links} dark />
          </div>
        )}
      </div>
      {rows.map((r) => (
        <LedgerRow key={r.id} id={r.id} title={named(r.t, r.d)} heading="h4" cell className={cell}>
          <ItemText item={r} />
        </LedgerRow>
      ))}
    </div>
  );
}

/** Renders the long-form page body section by section, as the design's copy template does. */
export function CopySections({ sections }: { sections: CopySection[] }) {
  return (
    <div className="w-full">
      {sections.map((s, i) => {
        const dark = !!s.dark || s.type === "cta" || s.type === "steps";
        const next = sections[i + 1];
        const pad =
          s.pad ??
          (dark ? "112px 0" : next && (next.type === "split" || next.type === "ledger") && !next.dark ? "112px 0 0" : "112px 0 128px");
        const theme = dark
          ? { section: "on-dark bg-ink text-white", line: "border-line-dark", body: "text-body-dark" }
          : { section: "bg-white text-ink", line: "border-line", body: "text-body" };
        const style: CSSProperties = { padding: pad };
        const paras = s.paras?.map((p) => (
          <p key={p} className={cn("m-0 text-[15.5px]", theme.body)}>
            {p}
          </p>
        ));

        switch (s.type) {
          case "statement": {
            const padB = next && (next.type === "split" || next.type === "cards") && !next.dark ? "0" : "128px";
            return (
              <section key={i} className="bg-white text-ink" style={{ padding: `128px 0 ${padB}` }}>
                <div className="wrap">
                  <p className="h2 m-0 max-w-[1080px] text-[clamp(27px,3.06vw,45px)] font-normal leading-[1.12] tracking-[-0.035em]">
                    {s.lead} <span className="text-mute">{s.rest}</span>
                  </p>
                </div>
              </section>
            );
          }

          case "split": {
            const chips = s.chips?.length ? (
              <div className="mt-2 flex flex-wrap gap-2.5">
                {s.chips.map((c) =>
                  dark ? (
                    <SmartLink key={c.href} href={c.href} className="rounded-full border border-[#3A3A3A] px-4 py-[9px] text-[12.5px] font-medium hover:text-primary">
                      {c.label}
                    </SmartLink>
                  ) : (
                    <Chip key={c.href} href={c.href}>
                      {c.label}
                    </Chip>
                  ),
                )}
              </div>
            ) : null;
            return (
              <section key={i} id={s.id || undefined} className={theme.section} style={style}>
                <div className="wrap">
                  <div className={cn(split, "border-t pt-10", theme.line)}>
                    <div>
                      {s.eb && <div className="eb mb-[18px] text-[12px]">{s.eb}</div>}
                      <h2 className={h2Section}>{s.h2}</h2>
                    </div>
                    <div className="flex max-w-[720px] flex-col gap-[18px]">
                      {paras}
                      {chips}
                      {s.links?.length ? <Links links={s.links} dark={dark} /> : null}
                    </div>
                  </div>
                  {s.img && (
                    <div className="relative mt-[72px] h-[480px] overflow-hidden bg-tile max-[720px]:h-[300px]">
                      <Image
                        src={s.img.src}
                        alt={s.img.alt}
                        fill
                        sizes="(min-width: 1400px) 1320px, 100vw"
                        className="object-cover"
                        style={{ objectPosition: s.img.pos ?? "center 35%" }}
                      />
                    </div>
                  )}
                </div>
              </section>
            );
          }

          case "products": {
            const rows = s.groups?.flatMap((g) => g.rows.map((r) => ({ ...r, group: g.h3 }))) ?? [];
            const leads = s.leads?.map((id) => rows.find((r) => r.id === id)!);
            const groups = s.groups?.map((g) => ({ ...g, rows: g.rows.filter((r) => !s.leads?.includes(r.id)) })).filter((g) => g.rows.length);
            const rest = (
              <div className="flex flex-col gap-7">
                {groups?.map((g) => <ProductGroup key={g.h3} {...g} />)}
              </div>
            );
            return (
              <section key={i} id={s.id} className={theme.section} style={style}>
                <div className="wrap">
                  <h2 className={cn(h2Section, "mb-12 max-[720px]:mb-8")}>{s.h2}</h2>
                  {leads ? (
                    <>
                      <div className="bgrid flex flex-wrap border-l border-t border-line">
                        {leads.map((r) => (
                          <div key={r.id} id={r.id} className={cn("cell flex scroll-mt-24 flex-col gap-3 bg-white p-7 max-[720px]:px-5 max-[720px]:py-6", across(leads.length === 4 ? 3 : leads.length))}>
                            <span className="text-[12px] text-body-3">{r.group}</span>
                            <h3 className="m-0 mt-3 text-balance text-[19px] font-medium leading-[1.3] tracking-[-0.015em]">{named(r.t, r.d)}</h3>
                            <ItemText item={r} />
                          </div>
                        ))}
                      </div>
                      <SeeAll>{rest}</SeeAll>
                    </>
                  ) : (
                    rest
                  )}
                </div>
              </section>
            );
          }

          case "ledger":
            return (
              <section key={i} id={s.id || undefined} className={theme.section} style={style}>
                <div className="wrap">
                  <h2 className={cn(h2Section, "mb-12 max-[720px]:mb-8")}>{s.h2}</h2>
                  {s.rows?.map((r) => (
                    <LedgerRow key={r.id} id={r.id} title={named(r.t, r.d, dark)} heading="h3" dark={dark}>
                      <ItemText item={r} dark={dark} />
                    </LedgerRow>
                  ))}
                </div>
              </section>
            );

          case "cards":
            return (
              <section key={i} id={s.id || undefined} className={theme.section} style={style}>
                <div className="wrap">
                  <div className={cn(split, "mb-14")}>
                    <div>
                      {s.eb && <div className="eb mb-[18px] text-[12px]">{s.eb}</div>}
                      <h2 className={h2Section}>{s.h2}</h2>
                    </div>
                    <div className="flex max-w-[720px] flex-col gap-[18px]">{paras}</div>
                  </div>
                  <div
                    className={cn(
                      "bgrid grid border-l border-t",
                      // Six sit three across, so no row is left short.
                      s.cards?.length === 6
                        ? "grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))]"
                        : "grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))]",
                      theme.line,
                    )}
                  >
                    {s.cards?.map((c, j) => (
                      <SmartLink
                        key={c.t}
                        href={c.href}
                        className={cn(
                          "flex min-h-[300px] flex-col gap-3 p-7",
                          dark ? "bg-panel text-white" : "cell bg-white text-ink",
                        )}
                      >
                        <div className="flex items-start justify-between">
                          <span className={cn("tile flex size-11 items-center justify-center text-[15.5px] text-primary", dark ? "bg-tile" : "bg-ink")}>
                            {num(j)}
                          </span>
                          <Arrow size={18} className="text-mute" />
                        </div>
                        <h3 className="mb-0 mt-9 text-[19px] font-medium leading-[1.25] tracking-[-0.01em]">{named(c.t, c.d, dark)}</h3>
                        <p className={cn("m-0 text-[13.5px]", theme.body)}>{c.b}</p>
                        <span className="mt-auto inline-flex items-center gap-2 pt-2 text-[12.5px] font-semibold">
                          {c.cta ?? "Explore"}
                          <Arrow />
                        </span>
                      </SmartLink>
                    ))}
                  </div>
                  {s.links && <Links links={s.links} dark={dark} className="mt-10" />}
                  {s.img && (
                    <div className="relative mt-14 h-[520px] overflow-hidden bg-tile max-[720px]:h-[300px]">
                      <Image
                        src={s.img.src}
                        alt={s.img.alt}
                        fill
                        sizes="(min-width: 1400px) 1320px, 100vw"
                        className="object-cover"
                        style={{ objectPosition: s.img.pos ?? "center 35%" }}
                      />
                    </div>
                  )}
                </div>
              </section>
            );

          case "steps":
            return (
              <section key={i} className="on-dark bg-ink py-32 text-white">
                <div className="wrap">
                  <h2 className="h2 mb-16 mt-0 max-w-[900px] text-[clamp(30.5px,3.33vw,48.5px)] font-normal leading-[1.1] tracking-[-0.035em]">
                    {s.h2}
                  </h2>
                  <div className="bgrid grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] border-l border-t border-line-dark">
                    {s.steps?.map((t, j) => (
                      <div key={t} className="flex min-h-[220px] flex-col bg-panel">
                        <div className="px-6 py-[22px] text-[39.5px] font-light leading-none text-[#5A5A5A]">{num(j)}</div>
                        <div className="mx-6 border-t-[3px] border-primary pb-7 pt-5 text-[14.5px] leading-[1.55] text-[#E5E5E5]">{t}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            );

          case "directory":
            return (
              <section key={i} className="bg-white py-32 text-ink">
                <div className="wrap">
                  <div className={cn(split, "mb-14")}>
                    <h2 className={h2Section}>{s.h2}</h2>
                    <div className="flex max-w-[720px] flex-col gap-[18px]">
                      {paras}
                      {s.links?.length ? <Links links={s.links} dark={false} /> : null}
                    </div>
                  </div>
                  <div className="bgrid grid grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] border-l border-t border-line">
                    {s.items?.map((a) => (
                      <SmartLink key={a.href} href={a.href} className="cell flex min-h-[180px] flex-col gap-4 bg-white p-6 text-ink">
                        <div className="flex items-start justify-between">
                          <IconTile path={a.icon} />
                          <Arrow size={16} className="text-mute" />
                        </div>
                        <h3 className="mb-0 mt-auto text-[15.5px] font-medium leading-[1.3] tracking-[-0.01em]">{a.label}</h3>
                      </SmartLink>
                    ))}
                  </div>
                  {s.chips?.length ? (
                    <div className="flex flex-wrap items-center gap-2.5 border border-t-0 border-line px-6 py-[22px]">
                      <span className="eb mr-3 text-[12px]">{s.chipsLabel}</span>
                      {s.chips.map((c) => (
                        <Chip key={c.href} href={c.href} className="px-[15px] py-2">
                          {c.label}
                        </Chip>
                      ))}
                    </div>
                  ) : null}
                </div>
              </section>
            );

          case "faq": {
            const faqs = s.faqs ?? [];
            const half = Math.ceil(faqs.length / 2);
            return (
              <section key={i} className="bg-white py-32 text-ink">
                <div className="wrap">
                  <h2 className="h2 mb-12 mt-0 text-[clamp(29px,2.88vw,41.5px)] font-normal leading-[1.1] tracking-[-0.035em]">{s.h2}</h2>
                  {/* Questions in two columns; under 900px they stack and the second column drops its top rule. */}
                  <div className="grid grid-cols-2 items-start gap-x-14 max-[900px]:grid-cols-1 max-[900px]:[&>*+*]:border-t-0">
                    <FaqList items={faqs.slice(0, half)} />
                    <FaqList items={faqs.slice(half)} />
                  </div>
                </div>
              </section>
            );
          }

          case "cta":
            return (
              <CtaBand key={i} heading={s.h2 ?? s.p ?? ""} text={s.h2 && s.p} as={s.h2 ? "h2" : "p"} size={s.h2 ? "copy" : "line"}>
                <div className="flex flex-wrap justify-center gap-3">
                  {s.links?.map((l, j) => (
                    <Pill key={l.href + j} href={l.href} variant={j === 0 ? "light" : "outline"}>
                      {l.label}
                    </Pill>
                  ))}
                </div>
              </CtaBand>
            );
        }
      })}
    </div>
  );
}
