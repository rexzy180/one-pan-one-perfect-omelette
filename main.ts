// One Pan, One Perfect Omelette — a make.fun bounty entry.
// Writes one complete omelette recipe (1-1000 chars) to /output/entry.txt.
// Deterministic: no randomness, no network, no clock. The recipe is fixed text.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";

const RECIPE = `THE GOLDEN 3-EGG OMELETTE (serves 1)

You need: 3 large eggs, 1 tbsp cold water, 15 g butter, 30 g grated Gruyere, 1 tbsp chives, salt and pepper.

1. Whisk the eggs, water and salt for 30 seconds until no streaks remain.
2. Melt the butter in a 20 cm pan over medium-high heat for 1 minute, until foaming, not brown.
3. Pour in the eggs, stir with a fork for 20 seconds, then let it set over medium-low heat for 40 seconds.
4. Scatter the Gruyere and chives over one half, fold, slide it out and rest 30 seconds.

Variations: (1) French: swap the cheese for 1 tbsp creme fraiche and herbs, and take it off the heat while the centre still wobbles. (2) Diner: crisp 2 rashers of bacon first, cook the eggs in the fat, and finish with hot sauce.

Tips: (1) Water in the eggs turns to steam and puffs them up. (2) Take it off the heat just before the eggs look done; they finish on the plate. (3) Keep the heat gentle once the eggs are in, so the outside stays golden, not rubbery.`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters.
const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
const text = RECIPE;
if (text.length < 1 || text.length > 1000) {
  console.error(`recipe is ${text.length} characters, outside the 1-1000 gate`);
  process.exit(1);
}
mkdirSync(dirname(resolve(outPath)), { recursive: true });
writeFileSync(outPath, text, "utf8");
console.log(`wrote ${text.length} characters to ${outPath}`);
