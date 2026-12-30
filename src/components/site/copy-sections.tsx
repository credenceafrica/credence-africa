import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { Hero, type HeroProps } from "./hero";
import { Arrow, Check, Chip, CtaBand, FaqJsonLd, FaqList, IconTile, Pill, SmartLink, num, phoneFull } from "./primitives";
import { LedgerRow, ReadMore } from "./read-more";

export type CopyLink = { label: string; href: string };

/** One service or product in a ledger. `id` is its address on the page. */
export type LedgerItem = { id: string; t: string; paras: string[]; points?: string[]; links?: CopyLink[] };
/** Rows under an optional title. The numbers run on from one group to the next. */
export type LedgerGroup = { id?: string; h3?: string; paras?: string[]; rows: LedgerItem[] };

/** A body section of the copy template, which every content page uses. */
export type CopySection = {
  type: "statement" | "split" | "ledger" | "cards" | "steps" | "directory" | "faq" | "cta";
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
  /** Closing band text. */
  p?: string;
  paras?: string[];
  /** Split: titled blocks under the paragraphs. */
  subs?: { h3: string; paras: string[] }[];
  /** Split, on phones: the first paragraph with the rest and the chips behind Read more, and full-width buttons. */
  compact?: boolean;
  /** Ledger: the numbered rows. On phones each row opens from its title. */
  groups?: LedgerGroup[];
  /** Ledger: a closing remark under the rows. */
  note?: string;
  links?: CopyLink[];
  chips?: CopyLink[];
  /** Split and directory: a caption for the chips. */
  chipsLabel?: string;
  cards?: { t: string; b: string; href: string; cta?: string }[];
  steps?: string[];
  items?: { label: string; href: string; icon: string }[];
  faqs?: { q: string; a: string }[];
  img?: { src: string; alt: string; pos?: string };
};

export type CopyPage = { hero: HeroProps; sections: CopySection[] };

/** A copy-template page with the design's search title and description. */
export type SitePage = CopyPage & { title: string; description: string };

/** The design's titles are complete, so they skip the layout's " | Credence Africa" suffix. */
export const pageMetadata = (page: SitePage): Metadata => ({ title: { absolute: page.title }, description: page.description });

/** A whole copy-template page: hero, body sections and the FAQ's structured data. */
export function CopyPageView({ page }: { page: CopyPage }) {
  const faqs = page.sections.find((s) => s.type === "faq")?.faqs;
  return (
    <>
      {faqs && <FaqJsonLd items={faqs} />}
      <Hero {...page.hero} />
      <CopySections sections={page.sections} />
    </>
  );
}

const h2Section = "h2 m-0 text-balance text-[clamp(29px,2.88vw,41.5px)] font-normal leading-[1.1] tracking-[-0.035em]";

/** Heading left, copy right; one column under 900px. */
const split = "grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-start gap-14 max-[900px]:grid-cols-1 max-[900px]:gap-7";

function Links({ links, dark, full }: { links: CopyLink[]; dark: boolean; full?: boolean }) {
  const className = full ? phoneFull : undefined;
  return (
    <div className="mt-2.5 flex flex-wrap gap-3">
      {links.map((l, j) =>
        j === 0 ? (
          <Pill key={l.href + j} href={l.href} variant={dark ? "light" : "dark"} className={className}>
            {l.label}
          </Pill>
        ) : (
          <Pill key={l.href + j} href={l.href} variant={dark ? "outline" : "outlineDark"} className={className}>
            {l.label}
          </Pill>
        ),
      )}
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
              <div className="mt-2 flex flex-col gap-3.5">
                {s.chipsLabel && <h3 className={cn("m-0 text-[13px] font-medium leading-[1.4]", s.compact && "max-[720px]:hidden")}>{s.chipsLabel}</h3>}
                <div className="flex flex-wrap gap-2.5">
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
                      {s.compact ? paras?.slice(0, 1) : paras}
                      {s.compact && (paras?.[1] || chips) && (
                        <ReadMore label={paras?.[1] ? undefined : s.chipsLabel}>
                          {paras?.slice(1)}
                          {chips}
                        </ReadMore>
                      )}
                      {s.subs?.length ? (
                        <div className="mt-2 flex flex-col">
                          {s.subs.map((u) => (
                            <div key={u.h3} className={cn("mt-4 border-t pt-6", theme.line)}>
                              <h3 className="mb-3 mt-0 text-[19px] font-medium leading-[1.3] tracking-[-0.015em]">{u.h3}</h3>
                              {u.paras.map((p) => (
                                <p key={p} className={cn("mb-3 mt-0 text-[15px]", theme.body)}>
                                  {p}
                                </p>
                              ))}
                            </div>
                          ))}
                        </div>
                      ) : null}
                      {!s.compact && chips}
                      {s.links?.length ? <Links links={s.links} dark={dark} full={s.compact} /> : null}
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

          case "ledger": {
            let row = 0;
            return (
              <section key={i} id={s.id || undefined} className={theme.section} style={style}>
                <div className="wrap">
                  <div className={cn(split, "border-t pt-10", s.groups?.[0].h3 ? "" : "pb-14 max-[720px]:pb-9", theme.line)}>
                    <h2 className={h2Section}>{s.h2}</h2>
                    <div className="flex max-w-[720px] flex-col gap-[18px]">{paras}</div>
                  </div>
                  {s.groups?.map((g, j) => (
                    <div key={g.id ?? j} id={g.id} className="scroll-mt-6">
                      {g.h3 && (
                        <div className={cn(split, "pb-9 pt-16 max-[900px]:gap-4 max-[720px]:pb-6 max-[720px]:pt-12")}>
                          <h3 className="m-0 text-balance text-[clamp(21px,1.95vw,28px)] font-normal leading-[1.2] tracking-[-0.025em]">{g.h3}</h3>
                          {g.paras?.map((p) => (
                            <p key={p} className={cn("m-0 max-w-[720px] text-[15.5px]", theme.body)}>
                              {p}
                            </p>
                          ))}
                        </div>
                      )}
                      {g.rows.map((r) => (
                        <LedgerRow key={r.id} id={r.id} number={num(row++)} title={r.t} heading={g.h3 ? "h4" : "h3"} dark={dark}>
                          {r.paras.map((p) => (
                            <p key={p} className={cn("m-0 text-[15px]", theme.body)}>
                              {p}
                            </p>
                          ))}
                          {r.points && (
                            <ul className={cn("m-0 flex list-none flex-col gap-3 p-0 text-[14.5px]", theme.body)}>
                              {r.points.map((p) => (
                                <li key={p} className="flex gap-3">
                                  <Check className={dark ? "text-primary" : "text-primary-deep"} />
                                  <span>{p}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                          {r.links && (
                            <div className="flex flex-wrap gap-x-7 gap-y-3">
                              {r.links.map((l) => (
                                <SmartLink
                                  key={l.href}
                                  href={l.href}
                                  className={cn("hit inline-flex items-center gap-2 text-[13px] font-semibold", dark ? "hover:text-primary" : "hover:text-primary-deep")}
                                >
                                  {l.label}
                                  <Arrow />
                                </SmartLink>
                              ))}
                            </div>
                          )}
                        </LedgerRow>
                      ))}
                    </div>
                  ))}
                  {s.note && (
                    <div className={cn(split, "border-t pt-9", theme.line)}>
                      <p className="m-0 max-w-[720px] text-[13.5px] text-mute min-[901px]:col-start-2">{s.note}</p>
                    </div>
                  )}
                </div>
              </section>
            );
          }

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
                        <h3 className="mb-0 mt-9 text-[19px] font-medium leading-[1.25] tracking-[-0.01em]">{c.t}</h3>
                        <p className={cn("m-0 text-[13.5px]", theme.body)}>{c.b}</p>
                        <span className="mt-auto inline-flex items-center gap-2 pt-2 text-[12.5px] font-semibold">
                          {c.cta ?? "Explore"}
                          <Arrow />
                        </span>
                      </SmartLink>
                    ))}
                  </div>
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
              <CtaBand key={i} heading={s.h2 ?? ""} text={s.p} size="copy">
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
