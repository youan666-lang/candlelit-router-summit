// One funny sentence: the backup plan for when the Wi-Fi dies completely.
// No links, no account names, no personal details, no file references.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'When the Wi-Fi dies, I hold a candlelit family summit where we rank everyone by who can restart the router with the most confidence and the least knowledge.';

if (line.includes('\n')) throw new Error('the plan must be one sentence on one line');
if (line.length > 500) throw new Error(`the plan rambled: ${line.length} characters`);
if (line.length < 40) throw new Error('the plan was suspiciously brief');
if (!/Wi-Fi|router/i.test(line)) throw new Error('the plan forgot the outage');
if (/https?:|www\.|@/.test(line)) throw new Error('the plan smuggled in a link or account name');
if (line !== line.trim()) throw new Error('the plan left stray spaces at the edges');
if (line.includes('  ')) throw new Error('the plan stumbled over a double space');
if (!line.endsWith('.')) throw new Error('the plan never finished its sentence');

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`wifi backup plan handed in (${line.length} characters):`);
console.log(line);
