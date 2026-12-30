// The rules that turn editor HTML into an article or an email. Run with: npx tsx scripts/check-article.ts
import assert from "node:assert/strict";
import { linkAddress, prepareArticle, xPostId, youtubeId } from "../src/lib/article-html";
import { briefingHtml } from "../src/lib/briefing-email";

const table = "<table><tbody><tr><td><p>In a cell</p></td></tr></tbody></table>";
const article = prepareArticle(
  `<p><br></p>${table}<p>The <b>lead</b> &amp; more</p><h2 class="x"><span>One</span></h2><h2><br></h2><p><img src="a.png"></p><h2>Two &lt; three</h2><script>alert(1)</script>`,
);
assert.deepEqual(article.toc, [{ id: "s1", label: "One" }, { id: "s2", label: "Two < three" }]);
assert.equal(article.dek, "The lead & more");
assert.equal(
  article.html,
  `<div class="table-scroll">${table}</div><p>The <b>lead</b> &amp; more</p><h2 id="s1" class="x"><span>One</span></h2><p><img src="a.png"></p><h2 id="s2">Two &lt; three</h2>&lt;script>alert(1)&lt;/script>`,
);
// The page title is the only h1, whichever heading levels the writer picked.
const headings = (content: string) => prepareArticle(content).html.replace(/ id="s\d+"/g, "");
assert.equal(headings("<h1>A</h1><h1>B</h1>"), "<h2>A</h2><h2>B</h2>");
assert.equal(headings("<h1>A</h1><h2>B</h2><h1>C</h1>"), "<h2>A</h2><h3>B</h3><h2>C</h2>");
assert.equal(headings("<h2>A</h2><h3>B</h3><hr>"), "<h2>A</h2><h3>B</h3><hr>");
assert.equal(headings("<h1><br></h1><h2>A</h2><h4>B</h4>"), "<h2>A</h2><h3>B</h3>");
assert.equal(headings("<h1>1</h1><h2>2</h2><h3>3</h3><h4>4</h4><h5>5</h5><h6>6</h6>"), "<h2>1</h2><h3>2</h3><h4>3</h4><h5>4</h5><h6>5</h6><h6>6</h6>");
assert.equal(prepareArticle(`<p>${"word ".repeat(40)}</p>`).dek, `${"word ".repeat(31)}word…`);

for (const address of ["watch?v=dQw4w9WgXcQ", "watch?list=PL1&v=dQw4w9WgXcQ&t=5", "shorts/dQw4w9WgXcQ", "live/dQw4w9WgXcQ", "embed/dQw4w9WgXcQ"]) {
  assert.equal(youtubeId(`https://www.youtube.com/${address}`), "dQw4w9WgXcQ", address);
}
assert.equal(youtubeId("https://youtu.be/dQw4w9WgXcQ?si=abc"), "dQw4w9WgXcQ");
assert.equal(youtubeId("https://vimeo.com/12345"), undefined);
assert.equal(xPostId("https://x.com/jack/status/20?s=20"), "20");
assert.equal(xPostId("https://twitter.com/i/web/status/20"), "20");
assert.equal(xPostId("https://x.com/jack"), undefined);

assert.equal(linkAddress(" credence.africa/events "), "https://credence.africa/events");
assert.equal(linkAddress("http://credence.africa"), "http://credence.africa");
assert.equal(linkAddress("info@credence.africa"), "mailto:info@credence.africa");
for (const address of ["", "/events", "events page", "javascript:alert(1)"]) assert.equal(linkAddress(address), null, address);

const email = (size: string) => briefingHtml({ subject: "Test", body: `<figure><img src="a.png" ${size}></figure>`, unsubscribeUrl: "https://example.com" });
assert.match(email('width="1600" height="900"'), /<img src="a\.png" width="536" height="302">/);
assert.match(email('width="320" height="180"'), /<img src="a\.png" width="320" height="180">/);

console.log("article checks passed");
