import fs from 'node:fs/promises';import path from 'node:path';import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const {youtubeVideos,pendingYoutubeVideos}=await import('../src/youtubeVideos.js');const audit=process.argv.includes('--audit'),preview=process.argv.includes('--preview');
const missing=Object.entries(youtubeVideos).filter(([,id])=>!/^[\w-]{11}$/.test(id));
const unexpected=missing.filter(([p,id])=>id || !pendingYoutubeVideos.includes(p));
if(unexpected.length&&!audit&&!preview)throw Error('Publicación bloqueada: hay IDs inválidos o pendientes no autorizados.');
let source='';async function readSource(dir){for(const e of await fs.readdir(dir,{withFileTypes:true})){const f=path.join(dir,e.name);if(e.isDirectory())await readSource(f);else if(/\.(jsx?|css)$/.test(e.name))source+='\n'+await fs.readFile(f,'utf8');}}await readSource(path.join(root,'src'));
const refs=new Set([...source.matchAll(/["'`]\/((?:videos|portfolio|portfolio-docs|images|team|fonts|svg)\/[^"'`\n]+\.(?:mp4|webp|png|jpe?g|gif|pdf|glb|svg|ttf|woff2?))/g)].map(m=>m[1]));
const files=[];for(const ref of [...refs].sort()){
 if(Object.hasOwn(youtubeVideos,'/'+ref)&&(!preview||youtubeVideos['/'+ref]))continue;
 const from=path.resolve(root,'public',ref),publicRoot=path.resolve(root,'public')+path.sep;
 if(!from.startsWith(publicRoot))throw Error('Invalid resource path');const stat=await fs.stat(from);if(!stat.isFile())throw Error('Not a resource '+ref);if(!preview&&stat.size>=100*1048576)throw Error('GitHub file limit: '+ref);files.push({path:ref,bytes:stat.size});
}
const report={mode:audit?'audit':preview?'preview':'production',pending_youtube:missing.map(([p])=>p),allowed_pending_youtube:pendingYoutubeVideos,files,total_bytes:files.reduce((s,f)=>s+f.bytes,0)};
if(audit){console.log(JSON.stringify(report,null,2));process.exit(0)}
const staging=path.resolve(root,'.pages-public');if(path.dirname(staging)!==root||path.basename(staging)!=='.pages-public')throw Error('Unsafe staging path');await fs.rm(staging,{recursive:true,force:true});await fs.mkdir(staging,{recursive:true});for(const f of files){const to=path.join(staging,f.path);await fs.mkdir(path.dirname(to),{recursive:true});await fs.copyFile(path.join(root,'public',f.path),to);}await fs.writeFile(staging+'/.nojekyll','');await fs.writeFile(staging+'/publication-resources.json',JSON.stringify(report,null,2));console.log(files.length+' resources, '+(report.total_bytes/1048576).toFixed(2)+' MiB; YouTube pending: '+missing.length);
