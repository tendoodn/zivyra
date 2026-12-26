import { readFile } from 'node:fs/promises';
import { validateCatalog, verifyCatalog } from './catalog.mjs';
const catalog = JSON.parse(await readFile(new URL('../evidence/release-assets.json', import.meta.url),'utf8'));
try {
  const meta = validateCatalog(catalog);
  if (process.argv.length === 2) {
    console.log(JSON.stringify({...meta,mode:'METADATA_ONLY',interpretationEnabled:false,licenseStatus:'HOLD'},null,2));
  } else if (process.argv.length === 3) {
    const report = await verifyCatalog(process.argv[2],catalog);
    console.log(JSON.stringify(report,null,2));
    if (report.verified !== report.count) process.exitCode=2;
  } else { throw new Error('Usage: node src/check-dataset.mjs [local-dataset-directory]'); }
} catch (e) { console.error(e.message); process.exitCode=1; }
