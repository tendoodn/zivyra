import {build} from 'esbuild';
import {mkdir,copyFile,readFile,writeFile,readdir,rm,rename} from 'node:fs/promises';
const dir='dist', staging='.dist-staging';
const lock=JSON.parse(await readFile('package-lock.json','utf8'));
let notices='ZIVYRA — notices for bundled open source dependencies\n';
for(const [base,entry] of Object.entries(lock.packages)){
 if(!base||entry.dev||entry.optional)continue;
 const p=JSON.parse(await readFile(base+'/package.json','utf8'));
 const files=await readdir(base);const lic=files.find(x=>/^license(?:\.|$)/i.test(x));
 const content=lic?await readFile(base+'/'+lic,'utf8'):(p.name==='astronomy-engine'?(await readFile(base+'/astronomy.js','utf8')).split('*/')[0]+'*/':null);
 if(!content)throw new Error('Missing license: '+p.name);
 notices+='\n--- '+p.name+' '+p.version+' ('+p.license+') ---\n'+content+'\n';
}
notices+='\n--- Vietnamese profile adapted from doanguyen/lasotuvi ace8379 \n'+await readFile('docs/lasotuvi-MIT.txt','utf8');
await rm(staging,{recursive:true,force:true});
await mkdir(staging,{recursive:true});
await build({entryPoints:{app:'web/app.mjs',worker:'web/worker.mjs'},bundle:true,outdir:staging,format:'esm',platform:'browser',target:['es2022'],minify:true,legalComments:'eof',logLevel:'info'});
for(const file of ['index.html','styles.css','_headers'])await copyFile('web/'+file,staging+'/'+file);
await writeFile(staging+'/NOTICE.txt',notices);
await rm(dir,{recursive:true,force:true});
await rename(staging,dir);
