// Read-only. Give the actual folder on the target volume, even if still empty.
import { readFile, statfs } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { verifyCatalog } from '../src/catalog.mjs';
import { desktopPlan } from '../src/desktop-plan.mjs';
const root = process.argv[2];
if (!root || process.argv.length !== 3) throw Error('Usage: node scripts/desktop-check.mjs DIRECTORY');
const input = await readFile(new URL('../evidence/release-assets.json', import.meta.url));
if (
  createHash('sha256').update(input).digest('hex') !==
  '32ae9a68c8dfc8fad3d3d3bfeb6695b6b9cc5dcc4b05f2f9b461d6dfa7d785c0'
)
  throw Error('Catalog differs from R28');
const catalog = JSON.parse(input);
const raw = JSON.parse(await readFile(new URL('../evidence/r28/shards.json', import.meta.url)));
const { results } = await verifyCatalog(root, catalog);
const { bsize, bavail } = await statfs(root, { bigint: true });
const plan = desktopPlan(catalog, results, Number(bsize * bavail), raw);
console.log(JSON.stringify(plan, null, 2));
if (!plan.integrityComplete) process.exitCode = plan.files.conflicts ? 3 : 2;
