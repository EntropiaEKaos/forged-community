import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, extname, join } from "node:path";
import { createHash } from "node:crypto";
import sharp from "sharp";

const palette = [
  ["#101e36", "#0e7490", "#67e8f9"], ["#301d25", "#9a3412", "#fdba74"],
  ["#132720", "#166534", "#86efac"], ["#221b37", "#6b21a8", "#d8b4fe"],
];
function pattern(key, landscape = false) {
  const digest = createHash("sha256").update(key).digest();
  const [base, shade, accent] = palette[digest[0] % palette.length];
  const width = landscape ? 960 : 320, height = landscape ? 384 : 400;
  const shape = digest[1] % 2 === 0
    ? '<path d="M 0 -58 L 55 0 0 58 -55 0 Z" fill="none" stroke-width="4"/>'
    : '<rect x="-42" y="-42" width="84" height="84" rx="14" fill="none" stroke-width="4"/>';
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs><linearGradient id="a" x1="0" x2="1" y1="0" y2="1"><stop stop-color="${base}"/><stop offset="1" stop-color="${shade}"/></linearGradient><pattern id="p" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M 0 24 L 24 0" stroke="${accent}" opacity=".13"/></pattern></defs><rect width="100%" height="100%" fill="url(#a)"/><rect width="100%" height="100%" fill="url(#p)"/><g transform="translate(${width / 2} ${height / 2})" stroke="${accent}"><circle r="81" fill="none" opacity=".45"/>${shape}<circle r="13" fill="${accent}"/></g></svg>`);
}
async function materialize(list, root) {
  const paths = (await readFile(new URL(list, import.meta.url), "utf8")).trim().split("\n").filter(Boolean);
  for (const relative of paths) {
    if (!/^[a-z0-9_./-]+\.(?:svg|png|webp)$/.test(relative) || relative.split("/").includes("..")) {
      throw new Error("Invalid community placeholder path");
    }
    const dest = join(root, relative);
    const svg = pattern(relative, relative.includes("hero"));
    await mkdir(dirname(dest), { recursive: true });
    if (extname(dest) === ".svg") await writeFile(dest, svg);
    else if (extname(dest) === ".png") await sharp(svg).png().toFile(dest);
    else await sharp(svg).webp({ quality: 82 }).toFile(dest);
  }
  return paths.length;
}
const brands = await materialize("./community-neutral-brand-paths.txt", "public");
const cards = await materialize("./community-neutral-art-paths.txt", "public/art/cards");
console.log(`Community Edition: ${brands + cards} original geometric placeholders`);
