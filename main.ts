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
  "Concentrate (3.0 mL): ambroxan 0.30 g; vanilla absolute 0.30 mL (6 drops); lavender oil 0.50 mL (10 drops); star anise oil 0.20 mL (4 drops); Sichuan pepper oil 0.30 mL (6 drops); Calabrian bergamot oil 0.60 mL (12 drops).",
  "",
  "Method: 1) Dissolve ambroxan and vanilla in a 30 mL amber glass bottle. 2) Add lavender, star anise and Sichuan pepper; swirl. 3) Add bergamot last, cap and shake 30 seconds. 4) Macerate 14 days in a cool dark place, shaking daily. 5) Add 17 mL perfumer's alcohol (190 proof) for a 15% EDP; rest 48 hours, then chill 24 hours and filter through a coffee filter.",
  "",
  "Wear: bright bergamot opens, peppered lavender warms the heart, ambroxan and vanilla ground the drydown.",
  "",
  "Safety: patch-test one drop on the inner forearm and wait 24 hours. Alcohol is flammable \u2014 no flames, mix near an open window. Store cool, dark and upright, away from children. Do not ingest; keep off broken skin.",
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
