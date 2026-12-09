import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The 72-Hour Zero-Capital $500 Playbook (v1).
// Mechanism: cold-email Shopify speed fixes, sold on a verifiable
// before/after number — paid only when PageSpeed shows under 2.5s.
// 4 clients x $125 = $500, all inside 72 hours, $0 upfront.
const PLAYBOOK = [
  "SELL SHOPIFY SPEED FIXES \u2014 $0 to $500 in 72h.",
  "H0-4: Google 'site:myshopify.com', run 60 stores through PageSpeed Insights (free), keep the 50 with LCP over 4s — each one is a $125 fix waiting to happen. Buyer: store owners losing mobile sales to slow loads.",
  "H4-8: Email all 50: 'Hi Ana, your store loads in 6.1s \u2014 each extra second costs ~7% of sales. I fix Shopify speed in 24h for $125, paid only when PageSpeed shows under 2.5s. Reply YES and I'll send a before/after today.'",
  "H8-48: For each YES: build the fix with your AI assistant (compress images, remove unused apps), deliver via Shopify collaborator access, invoice by PayPal link, paid on delivery.",
  "H48-72: Send before/after proof to the next 20 slowest stores; close the 4th fix. 4 x $125 = $500.",
].join("\n");

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, PLAYBOOK, "utf8");
console.log(`wrote ${PLAYBOOK.length} chars to ${outFile}`);
