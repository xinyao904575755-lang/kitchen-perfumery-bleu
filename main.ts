import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry text: 786 characters, inside the 1–800 gate; oils 6.0 g + alcohol 24.0 g = 30.0 g at 20%.
const RECIPE = `Bleu de Chanel at Home — a woody-aromatic eau de parfum, 30.0 g at 20%

6.0 g fragrance oils in 24.0 g perfumer's alcohol. Weigh on a 0.1 g scale; a dropper gives about 20 drops per gram.

Top — lemon 0.9 g, mint 0.4 g.
Heart — ginger 0.8 g, grapefruit 0.9 g.
Base — cedarwood 1.2 g, sandalwood 1.0 g, incense 0.8 g.

Method: 1. Weigh the oils into a glass bottle, base first, then heart, then top. 2. Add the alcohol, cap, and roll the bottle in your palms for 30 seconds; never shake hard. 3. Rest it in a cool, dark cupboard for 2 weeks, rolling it once a day. 4. If it turns cloudy, chill it overnight, strain it through a coffee filter, and decant into a spray bottle.

Patch test: dab one drop on your inner arm and wait 24 hours — if the skin turns red or itchy, do not wear it.
`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`Wrote ${[...RECIPE].length} characters to ${join(outDir, "entry.txt")}`);
