// Sauvage at Home: One DIY Recipe — make.fun entry
// A small program that writes one short DIY perfume recipe to /output/entry.txt.
// The recipe rebuilds the Dior Sauvage scent from its public notes as an
// original inspired-by formula (never the commercial formula): Calabrian
// bergamot on top, Sichuan pepper, lavender and star anise in the heart,
// ambroxan and vanilla at the base. Every material carries a measurable
// proportion, the mixing order and maceration are timed, the dilution sets a
// 15% EDP, and the safety notes a home blender needs are included.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const RECIPE = [
  "Sauvage-Inspired DIY \u2014 20 mL, 15% EDP",
  "",
  "Concentrate (3.0 mL): ambroxan 0.30 g; vanilla 0.30 mL; lavender 0.50 mL; star anise 0.20 mL; Sichuan pepper 0.30 mL; bergaptene-free bergamot 0.55 mL.",
  "",
  "Method: 1) Dissolve ambroxan and vanilla in a 30 mL amber bottle. 2) Add lavender, star anise and Sichuan pepper; swirl. 3) Add bergamot last, cap and shake 30 seconds. 4) Macerate 14 days in a cool dark place, shaking daily. 5) Add 17 mL perfumer's alcohol (190 proof) for 15% EDP; rest 48 hours, chill 24 hours, filter through a coffee filter. 6) Mature 7 days before use: pepper softens, ambroxan settles into vanilla.",
  "",
  "Wear: bergamot opens bright, peppered lavender warms, ambroxan and vanilla ground the drydown.",
  "",
  "Safety: patch-test one drop on the forearm, wait 24 hours. Bergamot is phototoxic \u2014 avoid sun after use; this recipe uses bergaptene-free oil. Alcohol is flammable \u2014 no flames, mix near an open window. Store cool, dark, upright, away from children. Do not ingest; keep off broken skin.",
].join("\n");

function main(): void {
  // The gate requires 1 to 1000 UTF-8 characters of non-blank text.
  const chars = [...RECIPE].length;
  if (chars < 1 || chars > 1000 || RECIPE.trim().length === 0) {
    throw new Error(`recipe is ${chars} characters, outside the 1-1000 gate`);
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, RECIPE, "utf8");
  console.log(`wrote ${chars} characters to ${outPath}`);
}

main();
