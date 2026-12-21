// Renders the static wide share image public/og.png (1200×630), used by the
// structured data. The page preview image (og:image) is not rendered here:
// it is public/brand/pamoio-apercu-partage.jpg, the logo of the Pamoio
// LinkedIn page (200×200, fond vert en dégradé), committed as is.
// Run manually when branding changes:  node scripts/generate-og.mjs
// Committed as a static asset because GitHub Pages would serve a
// code-generated opengraph-image route without a .png extension / MIME type.
//
// Charte : aplat vert profond (pas de dégradé), le symbole Pamoio seul,
// centré et en grand, sans texte. WhatsApp ne garde de l'image qu'un carré découpé
// au milieu : tout ce qui sort du carré central (630 × 630) est perdu, et un
// texte y devient illisible. Le titre et la description de la page
// s'affichent déjà en texte à côté de l'image, nom de Pamoio compris.
// Le symbole remplit ce carré : WhatsApp le réduit à une centaine de pixels et le
// compresse, un logo petit ou un nom en lettres y devient flou.
//
// L'aperçu des pages est un carré de 200 pixels : WhatsApp réduit mal une
// grande image, les bords du symbole y sortent en escalier.
import { ImageResponse } from "next/og.js";
import { readFile, writeFile } from "node:fs/promises";

const box = (style, children) => ({ type: "div", props: { style, children } });

const symbol = await readFile(new URL("../public/brand/pamoio-symbole-nav.svg", import.meta.url));
const symbolSrc = `data:image/svg+xml;base64,${symbol.toString("base64")}`;

const frame = (size) =>
  box(
    {
      width: "100%",
      height: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#123f3a",
    },
    [{ type: "img", props: { src: symbolSrc, width: size, height: size } }],
  );

const res = new ImageResponse(frame(540), { width: 1200, height: 630 });
const buf = Buffer.from(await res.arrayBuffer());
await writeFile(new URL("../public/og.png", import.meta.url), buf);
console.log("wrote public/og.png", buf.length, "bytes");
