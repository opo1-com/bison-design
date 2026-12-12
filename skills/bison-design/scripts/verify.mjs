import {readFileSync,readdirSync,lstatSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve,dirname} from 'node:path';
import assert from 'node:assert/strict';
import {validate,works} from './library.mjs';
import {review} from './review.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const bytes=p=>readFileSync(resolve(root,p));
const read=p=>bytes(p).toString('utf8');
const json=p=>JSON.parse(read(p));
const release=json('release.json'),tokens=json('assets/tokens.json');
const registry=json('registry/assets.json').items;
const inventory=json('registry/files.json');
const list=(base='')=>readdirSync(resolve(root,base)).sort().flatMap(name=>{
  const file=base+name;
  const stat=lstatSync(resolve(root,file));
  assert(!stat.isSymbolicLink(),'Symlink in package');
  return stat.isDirectory()?list(file+'/'):[file];
});
assert.equal(release.edition,'public');
assert.equal(release.name,'bison-design');
assert.match(read('SKILL.md'),/^---\nname: bison-design\ndescription: .+\nmetadata:/);
assert(read('SKILL.md').includes('version: "'+release.version+'"'));
assert.deepEqual(list().filter(f=>f!=='registry/files.json').sort(),inventory.slice().sort(),'Unlisted or missing files');
for(const file of inventory){
  if(file.endsWith('.json'))json(file);
  if(!/\.(md|css|html)$/.test(file))continue;
  const links=file.endsWith('.md')?/\]\(([^)]+)\)/g:file.endsWith('.css')?/url\("([^"]+)"\)/g:/(?:href|src)="([^"]+)"/g;
  for (const [,rel] of read(file).matchAll(links)) {
    if(/^(https:|#)/.test(rel))continue;
    const target=resolve(root,dirname(file),rel.split('#')[0]);
    assert(target.startsWith(root)&&existsSync(target),'Unresolved path from '+file+' to '+rel);
  }
}
const pages=json('registry/coverage.json').sections.flatMap(s=>{
  if(s.file)assert(inventory.includes(s.file));
  return Array.from({length:s.pages[1]-s.pages[0]+1},(_,i)=>s.pages[0]+i);
});
assert.deepEqual(pages,Array.from({length:release.sourcePages},(_,i)=>i+1));
const routes=json('registry/routes.json');
for(const names of Object.values(routes))for(const n of names)assert(inventory.includes('references/'+n+'.md'));
let shapes;
for(const item of registry){
  assert(inventory.includes(item.path)&&item.path.endsWith('/'+item.id));
  const b=bytes(item.path);
  assert.equal(createHash('sha256').update(b).digest('hex'),item.sha256,item.path);
  assert.equal(b.length,item.bytes);
  if(item.id.endsWith('.svg')){
    const svg=b.toString('utf8');
    assert(!/<(?:script|image|text|foreignObject)\b|(?:href|onload)=/i.test(svg));
    assert(svg.includes('fill="'+item.fill+'"')&&svg.includes('viewBox="0 0 206.9908 212.9778"'));
    const ds=[...svg.matchAll(/<path d="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(ds.length,24);
    shapes??=ds;
    assert.deepEqual(ds,shapes);
  }
  if(item.id.endsWith('.png')){
    assert.equal(b.toString('hex',0,8),'89504e470d0a1a0a');
    assert.equal(b.readUInt32BE(16),1200);assert.equal(b.readUInt32BE(20),1235);
  }
  if(item.role==='font')assert(inventory.includes(item.license));
}
assert.deepEqual(registry.map(x=>x.path).sort(),inventory.filter(x=>/^assets\/(fonts|logos)\//.test(x)).sort());
assert.equal(registry.filter(x=>x.role==='lockup').length,10);
assert.equal(tokens.type.fa.bundled,false);
const css=read('assets/bison.css').toUpperCase();
const dtcg=json('assets/bison.tokens.json').color;
const fixed={canopy:'#154734',terracotta:'#DC6B2F',sprout:'#67C08B'};
for(const [k,v] of Object.entries(fixed)){
  const src=tokens.colors.primary[k];
  assert.equal(src.hex,v);
  assert.equal(dtcg[k].$value.hex,v);
  assert(css.includes('--'+k.toUpperCase()+': '+v));
  assert.deepEqual(src.rgb,Array.from(Buffer.from(v.slice(1),'hex')));
  assert.equal(tokens.colors.rampsDarkToLight[k][3],v);
}
for(const val of Object.values(dtcg)){
  for(const d of val.$type?[val]:Object.values(val)){
    assert.equal(d.$value.colorSpace,'srgb');
    assert.equal('#'+Buffer.from(d.$value.components.map(n=>Math.round(n*255))).toString('hex').toUpperCase(),d.$value.hex);
  }
}
validate(works);
assert.deepEqual(works.map(w=>'library/'+w.preview).sort(),inventory.filter(p=>p.startsWith('library/previews/')).sort());
assert.deepEqual(review(json('evals/chart-layout.json')).errors,[]);
console.log('Bison '+release.version+' · '+registry.length+' registered assets · '+works.length+' creative studies · '+Object.keys(routes).length+' routes · '+pages.length+' source pages accounted for, including withheld sections.');
