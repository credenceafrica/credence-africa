/** The text of a fragment of editor HTML, which only ever escapes these four characters. */
const text = (html: string) =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

/** Editor HTML prepared for the article page, with its h2s for the "In this article" rail and its opening lines. */
export function prepareArticle(content: string) {
  const toc: { id: string; label: string }[] = [];
  const filled = content
    // A script tag does nothing when a browser sets this HTML, but would run now the server sends it.
    .replace(/<(?=\/?script)/gi, "&lt;")
    // Blank spacer lines: the design sets the rhythm.
    .replace(/<(p|h[1-6])\b[^>]*>(?:\s|&nbsp;|<(?!img\b|\/?\1\b)[^>]*>)*<\/\1>/gi, "");
  // The title is the page's only h1, so the heading levels a writer used become h2, h3 and so on, in order.
  const levels = [...new Set(Array.from(filled.matchAll(/<h([1-6])\b/gi), (m) => m[1]))].sort();
  const html = filled
    .replace(/<(\/?)h([1-6])\b/gi, (_, slash, level) => `<${slash}h${Math.min(levels.indexOf(level) + 2, 6)}`)
    .replace(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/gi, (_, attributes, inner) => {
      const id = `s${toc.length + 1}`;
      toc.push({ id, label: text(inner) });
      return `<h2 id="${id}"${attributes}>${inner}</h2>`;
    })
    // Wide tables scroll sideways on phones.
    .replace(/<table\b[\s\S]*?<\/table>/gi, '<div class="table-scroll">$&</div>');

  const opening = text(html.replace(/<table\b[\s\S]*?<\/table>/gi, "").match(/<p\b[^>]*>[\s\S]*?<\/p>/i)?.[0] ?? "");
  const dek = opening.length > 160 ? `${opening.slice(0, 160).replace(/\s+\S*$/, "")}…` : opening;
  return { html, toc, dek };
}

/** The video id in a YouTube address of any kind: watch, share, Shorts, live or embed. */
export const youtubeId = (address: string) =>
  address.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:embed\/|shorts\/|live\/|v\/|watch\?(?:.*&)?v=))([\w-]{11})/)?.[1];

/** The post id in an X or Twitter address. */
export const xPostId = (address: string) => address.match(/(?:twitter|x)\.com\/(?:i\/web|\w+)\/status\/(\d+)/)?.[1];

/** The full address for a link as someone typed it, or null when it can't be one. */
export function linkAddress(typed: string) {
  const value = typed.trim();
  const address = /^(https?:\/\/|mailto:|tel:)/i.test(value) ? value : /^[^\s@/]+@[^\s@/]+$/.test(value) ? `mailto:${value}` : `https://${value}`;
  return /^(https?:\/\/[^\s/]+\.[^\s/]|mailto:[^\s@]+@[^\s@]+$|tel:[+\d])\S*$/i.test(address) ? address : null;
}
