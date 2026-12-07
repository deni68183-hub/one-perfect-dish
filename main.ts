// Entry for make.fun bounty "One Perfect Dish: The Indonesian Recipe Bounty"
// (u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3).
// The program writes one original Indonesian recipe — Soto Ayam Lamongan, a golden
// turmeric chicken soup with glass noodles, lime and krupuk — to /output/entry.txt.
// The gate takes UTF-8 text of 1 to 1000 characters, not only white space; the recipe
// below is 981 characters, so it passes with room to spare.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const recipe = `SOTO AYAM LAMONGAN — golden turmeric chicken soup, 4 bowls
The broth smells of lemongrass and fried garlic; shredded chicken, glass noodles and lime in every warm, sour, savoury spoonful.

Ingredients
• 500 g chicken, 1.5 L water
• 3 lemongrass stalks, bruised; 4 lime leaves; 2 cm galangal
• Spice paste: 6 shallots, 4 garlic, 3 cm turmeric, 2 cm ginger, 3 candlenuts, 1 tsp coriander, 1/2 tsp pepper
• 100 g glass noodles, soaked; 2 boiled eggs, halved; 100 g bean sprouts
• Spring onion, celery, fried shallots, lime, sambal, sweet soy, krupuk

Steps
1. Simmer chicken in water 25 minutes; skim, lift out and shred.
2. Fry spice paste with lemongrass, lime leaves and galangal 3 minutes until fragrant and golden.
3. Stir paste into broth; simmer 10 minutes. Season with 1 tsp salt and 1/2 tsp sugar.
4. Divide noodles, sprouts, chicken and egg into bowls; ladle over hot broth.
5. Top with spring onion, celery and fried shallots. Serve with lime, sambal, sweet soy and krupuk.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outputPath = join(outputDir, 'entry.txt');
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, recipe, 'utf8');
console.log(`one-perfect-dish: wrote ${outputPath} (${recipe.length} chars, Soto Ayam Lamongan)`);

// The gate's limits (RULES.txt): UTF-8 text of 1 to 1000 characters, not only white space.
// The gate refuses a text past them, not this program, which writes it either way; it names
// on stderr each limit the text is past, so a local run shows it before you submit.
for (const line of textRefusals(recipe)) console.error(line);

/** Each gate limit `text` is past, one line each; none when it is within them. */
function textRefusals(text: string): string[] {
  const found: string[] = [];
  if (text.length < 1) found.push('text: entry is empty');
  if (text.length > 1000) found.push(`text cap: entry is ${text.length} characters (max 1000)`);
  if (text.trim().length === 0) found.push('text: entry is only white space');
  if (found.length === 0) return [];
  return [`main.ts: wrote entry.txt (${text.length} chars), but the gate refuses it:`, ...found.map((line) => `  ${line}`)];
}
