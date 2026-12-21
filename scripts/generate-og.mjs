// Renders the static Open Graph image to public/og.png (1200×630).
// Run manually when branding changes:  node scripts/generate-og.mjs
// Committed as a static asset because GitHub Pages would serve a
// code-generated opengraph-image route without a .png extension / MIME type.
//
// Charte : aplat vert profond (pas de dégradé), le symbole Pamoio et le nom,
// centrés et en grand, sans autre texte. WhatsApp ne garde de l'image qu'un carré découpé
// au milieu : tout ce qui sort du carré central (630 × 630) est perdu, et un
// texte y devient illisible. Le titre et la description de la page
// s'affichent déjà en texte à côté de l'image.
// Le logo remplit ce carré : WhatsApp le réduit à une centaine de pixels et le
// compresse, un logo petit dans le carré y devient flou.
import { ImageResponse } from "next/og.js";
import { readFile, writeFile } from "node:fs/promises";

const box = (style, children) => ({ type: "div", props: { style, children } });

const symbol = await readFile(new URL("../public/brand/pamoio-symbole-nav.svg", import.meta.url));
const symbolSrc = `data:image/svg+xml;base64,${symbol.toString("base64")}`;

const res = new ImageResponse(
  box(
    {
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: "#123f3a",
      color: "#fdfefe",
      fontFamily: "sans-serif",
    },
    [
      { type: "img", props: { src: symbolSrc, width: 420, height: 420 } },
      box({ fontSize: 128, letterSpacing: -3, marginTop: -40 }, "Pamoio"),
    ],
  ),
  { width: 1200, height: 630 },
);

const buf = Buffer.from(await res.arrayBuffer());
await writeFile(new URL("../public/og.png", import.meta.url), buf);
console.log("wrote public/og.png", buf.length, "bytes");
