// Renders the static share images: public/og.png (1200×630) and
// public/og-carre.png (200×200).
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
// og-carre.png est l'image d'aperçu des pages (og:image) : WhatsApp réduit mal
// une grande image, les bords du symbole y sortent en escalier. Un carré de
// 200 pixels, comme l'aperçu de la page LinkedIn de Pamoio, reste net.
// og.png, large, sert aux données structurées (Google veut une grande image).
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

const images = [
  { file: "og.png", width: 1200, height: 630, symbol: 540 },
  { file: "og-carre.png", width: 200, height: 200, symbol: 160 },
];

for (const { file, width, height, symbol: size } of images) {
  const res = new ImageResponse(frame(size), { width, height });
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(new URL(`../public/${file}`, import.meta.url), buf);
  console.log(`wrote public/${file}`, buf.length, "bytes");
}
