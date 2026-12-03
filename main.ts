import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Operation 2 A.M. — The Silent Honey-Butter Toast.
// One slice of sourdough + four ordinary pantry staples, toasted in a cold
// pan on the lowest heat so the 2 a.m. mission wakes nobody in the house.
// Stealth protocol: no toaster pop, no spatula clatter, no plate, no light.
const TITLE = "OPERATION 2 A.M. — THE SILENT HONEY-BUTTER TOAST";
const RECIPE = [
  TITLE,
  "One slice of sourdough. No toaster: it pops like a gunshot at 2 a.m. Slide the bread into a cold pan on the lowest heat with one tablespoon of salted butter melting underneath while you stand in the dark. Flip it once with a folded tea towel when the edges turn gold — never a spatula. Drizzle one tablespoon of honey in a slow spiral, dust with a pinch of cinnamon and flaky sea salt, then eat it standing at the counter. No plate, no light, no sound. Mission complete before the house wakes.",
].join("\n");

const MIN_CHARS = 1;
const MAX_CHARS = 600;

if (RECIPE.length < MIN_CHARS || RECIPE.length > MAX_CHARS) {
  throw new Error(`recipe must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${RECIPE.length}`);
}
if (!RECIPE.trim()) {
  throw new Error("recipe must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE + "\n", "utf8");
console.log(`wrote ${RECIPE.length} chars to ${join(outDir, "entry.txt")}`);
