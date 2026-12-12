// Read the offline data file as JSON. Do not execute client scripts or load review notes.
import {readFileSync,realpathSync,statSync} from 'node:fs';
import {resolve,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';

const root=realpathSync(fileURLToPath(new URL('../',import.meta.url)));
const read=path=>readFileSync(resolve(root,path),'utf8');
const routes=Object.keys(JSON.parse(read('registry/routes.json')));
const raw=read('library/works.js').match(/^\/\/[^\n]+\nglobalThis\.BISON_WORKS = (\[[\s\S]*\]);\s*$/);
assert(raw,'The study index must contain a single JSON array');
export const works=JSON.parse(raw[1]);

function file(ref){
  assert.match(ref,/^(?:\.\.\/(?:assets|catalogue)\/|previews\/)?[a-z0-9.-]+\.(?:webp|jpg|svg|js|md|html)$/);
  const path=realpathSync(resolve(root,'library',ref));
  assert(path.startsWith(root+sep)&&statSync(path).isFile(),'Invalid study file');
}

export function validate(items){
  assert(Array.isArray(items)&&items.length);
  const ids=new Set();
  for(const w of items){
    assert.match(w.id,/^[a-z][a-z0-9-]+$/);
    assert(!ids.has(w.id),'Duplicate study');ids.add(w.id);
    for(const k of ['title','medium','group','format','summary','why','limit','brief'])
      assert(typeof w[k]==='string'&&w[k].trim(),w.id+' is missing '+k);
    assert(Array.isArray(w.routes)&&w.routes.length&&w.routes.every(r=>routes.includes(r)),'Unknown route');
    assert(Array.isArray(w.sources)&&w.sources.length);
    for(const ref of w.sources)file(ref);
    const [open,hash,...extra]=w.open.split('#');
    assert(w.sources.includes(open)&&!extra.length&&(!hash||/^[a-z]+$/.test(hash)),'Missing source or invalid fragment');
    if(hash)assert(read('library/'+open).includes('id="'+hash+'"'),'Missing fragment');
    assert.equal(w.preview,'previews/'+w.id+'.webp');file(w.preview);
    assert(['concept','approved'].includes(w.status),'Unknown status');
    if(w.status==='concept')assert(!Object.hasOwn(w,'approval'),'Concept has approval metadata');
    else{
      const a=w.approval;
      assert(a&&typeof a.scope==='string'&&a.scope.trim(),'An approved record needs a scope');
      assert.match(a.date,/^\d{4}-\d{2}-\d{2}$/);
      assert.equal(new Date(a.date).toISOString().slice(0,10),a.date);
      assert.match(a.decision,/^[A-Z][A-Z0-9-]{3,39}$/);
      assert(Array.isArray(a.routes)&&a.routes.length&&a.routes.every(r=>w.routes.includes(r)),'Invalid scope routes');
    }
  }
}

export function select(route='all',approvedOnly=false,items=works){
  validate(items);
  assert(route==='all'||routes.includes(route),'Unknown route. Choose all or '+routes.join(', '));
  return items.filter(w=>(route==='all'||w.routes.includes(route))&&
    (!approvedOnly||(w.status==='approved'&&(route==='all'||w.approval.routes.includes(route)))));
}

if(process.argv[1]&&realpathSync(process.argv[1])===fileURLToPath(import.meta.url)){
  const args=process.argv.slice(2);
  const terms=args.filter(a=>a!=='--approved');
  try{
    assert(terms.length<=1&&args.length===terms.length+Number(args.includes('--approved')),'Usage: library.mjs [route] [--approved]');
    const route=terms[0]||'all', approvedOnly=args.includes('--approved');
    const records=select(route,approvedOnly);
    console.log(JSON.stringify({route,approvedOnly,relativeTo:'library/',count:records.length,records},null,2));
  }catch(e){console.error(e.message);process.exitCode=2}
}
