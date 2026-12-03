// One Pan, One Perfect Omelette — make.fun bounty entry
// u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93
// Deterministic: no clock, no randomness, no network, no input files.
// Writes one complete omelette recipe as plain text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `One Pan, One Perfect Omelette

For one: 3 large eggs, 1 tbsp water, 15 g butter, 40 g grated Gruyere, 30 g ham, 2 tbsp chives, salt, pepper.

1. Whisk eggs, water and salt 20 seconds, until one pale gold.
2. Melt butter in a 20 cm pan over medium heat, 60 seconds, until foaming.
3. Pour in the eggs; stir gently 20 seconds, edges to the centre.
4. Low heat now. Scatter Gruyere and ham over one half; cook 40 seconds, untouched, until set.
5. Fold, slide onto a warm plate, scatter chives and pepper. Serve at once to Mara, who eats it at the stove at 7:40.

Variations: Kimchi fold - swap ham for 40 g chopped kimchi and 1 tsp gochujang in the eggs; sesame on top. Brown-butter sage - brown the butter 30 seconds more, add 6 torn sage leaves and 2 tbsp crispy shallots; lemon zest.

Tips: 1) Pull the pan off the heat at 20 seconds - leftover heat finishes them, so they never go rubbery. 2) Medium heat, never high - golden takes patience. 3) Salt before whisking - it keeps the eggs tender.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${[...ENTRY].length} chars)`);
