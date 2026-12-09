import Script from "next/script";

const SRC = "https://link.msgsndr.com/js/form_embed.js";

/** Shared loader for the GoHighLevel form and booking embeds. next/script dedupes on this id, so the file is requested once. */
export function GhlEmbedScript() {
  return <Script id="ghl-form-embed" src={SRC} strategy="afterInteractive" />;
}
