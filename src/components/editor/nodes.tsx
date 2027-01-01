import { ListItemNode } from "@lexical/list";
import { BlockWithAlignableContents } from "@lexical/react/LexicalBlockWithAlignableContents";
import { DecoratorBlockNode, type SerializedDecoratorBlockNode } from "@lexical/react/LexicalDecoratorBlockNode";
import { TableCellNode, TableNode } from "@lexical/table";
import {
  $createParagraphNode,
  $getSelection,
  $isNodeSelection,
  $isTextNode,
  ElementNode,
  TextNode,
  type DOMConversionMap,
  type DOMConversionOutput,
  type ElementFormatType,
  type HTMLConfig,
  type LexicalNode,
  type NodeKey,
  type SerializedElementNode,
  type Spread,
} from "lexical";
import { memo, type ReactNode } from "react";
import { XPosts } from "@/components/x-posts";
import { xPostId, youtubeId } from "@/lib/article-html";

/* What the editor adds to Lexical's own nodes. An insight is stored as HTML, so each node here can
   write itself as HTML and read it back; the same HTML is shown on the site and sent in briefings. */

/** Selects a picture or embed on click, for aligning or deleting. */
function Block({ node, children }: { node: DecoratorBlockNode; children: ReactNode }) {
  return (
    <BlockWithAlignableContents
      nodeKey={node.getKey()}
      format={node.__format}
      className={{ base: "cursor-pointer", focus: "outline outline-2 outline-offset-2 outline-primary" }}
    >
      {children}
    </BlockWithAlignableContents>
  );
}

/** Starts a line under the selected picture, embed or divider. False when none is selected. */
export function $leaveBlock() {
  const selection = $getSelection();
  const block = $isNodeSelection(selection) && selection.getNodes().at(-1);
  if (!block) return false;
  const line = $createParagraphNode();
  block.insertAfter(line);
  line.select();
  return true;
}

/* --- Pictures --------------------------------------------------------------------------------- */

export type Picture = { src: string; alt: string; caption: string; width: number; height: number };

export class ImageNode extends DecoratorBlockNode {
  __picture: Picture;

  static getType() {
    return "image";
  }
  static clone(node: ImageNode) {
    return new ImageNode(node.__picture, node.__format, node.__key);
  }
  static importJSON({ picture, format }: Spread<{ picture: Picture }, SerializedDecoratorBlockNode>) {
    return new ImageNode(picture, format);
  }
  static importDOM(): DOMConversionMap {
    return {
      figure: (figure) => {
        const img = figure.querySelector("img");
        // Pictures pasted from other sites and documents stay out: their addresses stop working.
        if (!img?.src.startsWith("https://firebasestorage.googleapis.com/")) return null;
        const picture = {
          src: img.src,
          alt: img.alt,
          caption: figure.querySelector("figcaption")?.textContent ?? "",
          width: Number(img.getAttribute("width")),
          height: Number(img.getAttribute("height")),
        };
        return { conversion: () => ({ node: new ImageNode(picture, figure.style.textAlign as ElementFormatType) }), priority: 1 };
      },
    };
  }

  constructor(picture: Picture, format?: ElementFormatType, key?: NodeKey) {
    super(format, key);
    this.__picture = picture;
  }
  exportJSON() {
    return { ...super.exportJSON(), type: "image", picture: this.__picture };
  }
  exportDOM() {
    const { src, alt, caption, width, height } = this.__picture;
    const figure = document.createElement("figure");
    figure.style.textAlign = this.__format;
    // `loading` goes first, or the browser would fetch the picture again on every change to the text.
    figure.append(Object.assign(document.createElement("img"), { loading: "lazy", src, alt, width, height }));
    if (caption) figure.append(Object.assign(document.createElement("figcaption"), { textContent: caption }));
    return { element: figure };
  }
  getPicture() {
    return this.getLatest().__picture;
  }
  setPicture(picture: Picture) {
    this.getWritable().__picture = picture;
  }
  decorate() {
    const { src, alt, caption, width, height } = this.__picture;
    return (
      <Block node={this}>
        <figure className="pointer-events-none">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} width={width} height={height} />
          {caption && <figcaption>{caption}</figcaption>}
        </figure>
      </Block>
    );
  }
}

/* --- Embeds ----------------------------------------------------------------------------------- */

export const embeds = {
  youtube: {
    id: youtubeId,
    html: (id: string) =>
      `<iframe src="https://www.youtube-nocookie.com/embed/${id}" title="YouTube video" loading="lazy" allowfullscreen="" referrerpolicy="strict-origin-when-cross-origin"></iframe>`,
  },
  x: {
    id: xPostId,
    // X's script draws a post only from an address with one word before "status".
    html: (id: string) => `<blockquote class="twitter-tweet"><a href="https://x.com/i/status/${id}">View this post on X</a></blockquote>`,
  },
};
type EmbedKind = keyof typeof embeds;

/** Memoised, or each undo would write the HTML again: the video would reload and the post turn back into its link. */
const Embed = memo(function Embed({ kind, id }: { kind: EmbedKind; id: string }) {
  return (
    <>
      <div className="pointer-events-none" dangerouslySetInnerHTML={{ __html: embeds[kind].html(id) }} />
      {kind === "x" && <XPosts />}
    </>
  );
});

export class EmbedNode extends DecoratorBlockNode {
  __kind: EmbedKind;
  __embedId: string;

  static getType() {
    return "embed";
  }
  static clone(node: EmbedNode) {
    return new EmbedNode(node.__kind, node.__embedId, node.__key);
  }
  static importJSON({ kind, embedId }: Spread<{ kind: EmbedKind; embedId: string }, SerializedDecoratorBlockNode>) {
    return new EmbedNode(kind, embedId);
  }
  static importDOM(): DOMConversionMap {
    const read = (kind: EmbedKind, address: string) => {
      const id = embeds[kind].id(address);
      return id ? { conversion: () => ({ node: new EmbedNode(kind, id) }), priority: 1 as const } : null;
    };
    return {
      iframe: (dom) => read("youtube", (dom as HTMLIFrameElement).src),
      blockquote: (dom) => (dom.classList.contains("twitter-tweet") ? read("x", dom.innerHTML) : null),
    };
  }

  constructor(kind: EmbedKind, embedId: string, key?: NodeKey) {
    super("", key);
    this.__kind = kind;
    this.__embedId = embedId;
  }
  exportJSON() {
    return { ...super.exportJSON(), type: "embed", kind: this.__kind, embedId: this.__embedId };
  }
  exportDOM() {
    const holder = document.createElement("div");
    holder.innerHTML = embeds[this.__kind].html(this.__embedId);
    return { element: holder.firstElementChild as HTMLElement };
  }
  decorate() {
    return (
      <Block node={this}>
        <Embed kind={this.__kind} id={this.__embedId} />
      </Block>
    );
  }
}

/* --- Columns ---------------------------------------------------------------------------------- */

const box = (attribute: string) => {
  const element = document.createElement("div");
  element.setAttribute(attribute, "");
  return element;
};
/** Priority 2, because Lexical's code block claims every div at 1. */
const fromBox = (attribute: string, create: () => ElementNode): DOMConversionMap => ({
  div: (dom) => (dom.hasAttribute(attribute) ? { conversion: () => ({ node: create() }), priority: 2 } : null),
});

/** Leaves a node's content where the node was. */
export function $unwrap(node: ElementNode) {
  for (const child of node.getChildren()) node.insertBefore(child);
  node.remove();
}

export class ColumnsNode extends ElementNode {
  static getType() {
    return "columns";
  }
  static transform() {
    return (node: LexicalNode) => {
      if (node instanceof ColumnsNode && !node.getChildren().every((child) => child instanceof ColumnNode)) $unwrap(node);
    };
  }
  static clone(node: ColumnsNode) {
    return new ColumnsNode(node.__key);
  }
  static importJSON(_json: SerializedElementNode) {
    return new ColumnsNode();
  }
  static importDOM() {
    return fromBox("data-columns", () => new ColumnsNode());
  }
  exportJSON() {
    return { ...super.exportJSON(), type: "columns" };
  }
  createDOM() {
    return box("data-columns");
  }
  updateDOM() {
    return false;
  }
  isShadowRoot() {
    return true;
  }
  canBeEmpty() {
    return false;
  }
}

export class ColumnNode extends ElementNode {
  static getType() {
    return "column";
  }
  static transform() {
    return (node: LexicalNode) => {
      if (!(node instanceof ColumnNode)) return;
      if (!(node.getParent() instanceof ColumnsNode)) $unwrap(node);
      // An emptied column keeps a line to write on.
      else if (node.isEmpty()) node.append($createParagraphNode());
    };
  }
  static clone(node: ColumnNode) {
    return new ColumnNode(node.__key);
  }
  static importJSON(_json: SerializedElementNode) {
    return new ColumnNode();
  }
  static importDOM() {
    return fromBox("data-column", () => new ColumnNode());
  }
  exportJSON() {
    return { ...super.exportJSON(), type: "column" };
  }
  createDOM() {
    return box("data-column");
  }
  updateDOM() {
    return false;
  }
  isShadowRoot() {
    return true;
  }
}

/* --- Colours ---------------------------------------------------------------------------------- */

// Every text colour reads at 4.5:1 or better on white and on each highlight.
export const textColours = { Vermillion: "rgb(196, 45, 10)", Green: "rgb(20, 104, 63)", Blue: "rgb(29, 78, 137)", Grey: "rgb(92, 92, 99)" };
export const highlights = { Vermillion: "rgb(255, 226, 217)", Yellow: "rgb(255, 241, 184)", Green: "rgb(217, 240, 227)", Grey: "rgb(239, 237, 234)" };

/** The palette colours on an element. Any other colour came with pasted text and is dropped. */
const paletteStyle = ({ color, backgroundColor }: CSSStyleDeclaration) =>
  (Object.values(textColours).includes(color) ? `color: ${color};` : "") + (Object.values(highlights).includes(backgroundColor) ? `background-color: ${backgroundColor};` : "");

/** Lexical's own reading of a text tag, plus its palette colours. */
const withColours = ([tag, read]: [string, NonNullable<DOMConversionMap[string]>]): [string, DOMConversionMap[string]] => [
  tag,
  (dom) => {
    const own = read(dom);
    const style = own && dom.style ? paletteStyle(dom.style) : "";
    if (!own || !style) return null;
    return {
      conversion: (element) => {
        const output = own.conversion(element) as DOMConversionOutput;
        return {
          ...output,
          forChild: (child, parent) => {
            const node = output.forChild ? output.forChild(child, parent) : child;
            if ($isTextNode(node)) node.setStyle(style);
            return node;
          },
        };
      },
      priority: 1,
    };
  },
];

/* --- HTML ------------------------------------------------------------------------------------- */

export const html: HTMLConfig = {
  // Lexical saves tables with black borders and 75px cells. These styles are inline because emails need them there.
  export: new Map<typeof TableNode | typeof TableCellNode, (editor: unknown, node: LexicalNode) => { element: HTMLElement; after?: (table: any) => null }>([
    [
      TableNode,
      () => {
        const element = document.createElement("table");
        element.style.cssText = "width: 100%; border-collapse: collapse";
        return {
          element,
          after: (table: HTMLTableElement) => {
            const body = document.createElement("tbody");
            body.append(...table.children);
            table.append(body);
            return null;
          },
        };
      },
    ],
    [
      TableCellNode,
      (_editor, node) => {
        const cell = node as TableCellNode;
        const element = document.createElement(cell.getTag()) as HTMLTableCellElement;
        if (cell.getColSpan() > 1) element.colSpan = cell.getColSpan();
        if (cell.getRowSpan() > 1) element.rowSpan = cell.getRowSpan();
        element.style.cssText = "border: 1px solid #D9D6D2; padding: 10px 14px; text-align: left; vertical-align: top";
        return { element };
      },
    ],
  ]) as HTMLConfig["export"],
  import: {
    ...Object.fromEntries(
      Object.entries(TextNode.importDOM()!)
        .filter(([tag]) => tag !== "#text")
        .map((entry) => withColours(entry as Parameters<typeof withColours>[0])),
    ),
    // Lexical saves a list item's alignment but does not read it back.
    li: (dom) =>
      dom.style.textAlign
        ? {
            conversion: (element) => {
              const output = ListItemNode.importDOM()!.li(element)!.conversion(element) as { node: ListItemNode };
              output.node.setFormat(dom.style.textAlign as ElementFormatType);
              return output;
            },
            priority: 1,
          }
        : null,
  },
};
