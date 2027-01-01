"use client";

import Script from "next/script";

declare global {
  interface Window {
    twttr?: { widgets?: { load: () => void } };
  }
}

/** Turns the page's links to X posts into the posts themselves. Render it only where there is one: the script is X's own. */
export function XPosts() {
  return <Script src="https://platform.twitter.com/widgets.js" onReady={() => window.twttr?.widgets?.load()} />;
}
