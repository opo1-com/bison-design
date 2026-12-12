import '../skills/bison-design/scripts/verify.mjs';
import {readFileSync,existsSync,readdirSync,lstatSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname,resolve} from 'node:path';
import assert from 'node:assert/strict';
const root=fileURLToPath(new URL('../',import.meta.url));
const read=f=>readFileSync(resolve(root,f),'utf8');
const list=prefix=>readdirSync(resolve(root,prefix)).flatMap(n=>{
  const path=prefix+n;
  if(['.git','dist','.DS_Store'].includes(path))return [];
  const stat=lstatSync(resolve(root,path));
  assert(!stat.isSymbolicLink(),'Unexpected symlink');
  return stat.isDirectory()?list(path+'/'):[path];
});
const publicFiles=JSON.parse(read('distribution.json')).files;
const actual=list('').filter(p=>p!=='distribution.json');
assert.deepEqual(actual.sort(),publicFiles.slice().sort(),'Public file list mismatch');
const design=read('DESIGN.md');
const tokens=JSON.parse(read('skills/bison-design/assets/tokens.json'));
for(const entry of Object.values(tokens.colors.primary))assert(design.includes('"'+entry.hex+'"'));
for(const file of actual){
  assert(!/\.pdf$/i.test(file)||file==='docs/chart-study.pdf','Only the synthetic sample PDF belongs in this edition');
  assert(!/(?:^|\/)(?:\.env|restricted|private|brandbook|node_modules)(?:[./_-]|$)/i.test(file));
  if(!/\.(md|html|json|css|yaml|mjs|js|cjs|py|svg)$/.test(file))continue;
  const text=read(file);
  assert(!/(?:\/Users\/[^/]+\/|-----BEGIN [A-Z ]*PRIVATE KEY-----|gh[pousr]_[a-zA-Z0-9]{24,})/.test(text),file);
  if(!file.endsWith('.md'))continue;
  for(const [,link] of text.matchAll(/\]\(([^)]+)\)/g)){
    if(link.startsWith('#')) continue;
    if(link.startsWith('https://')){
      const self=link.match(/^https:\/\/(?:raw\.githubusercontent\.com\/opo1-com\/bison-design\/main\/|github\.com\/opo1-com\/bison-design\/(?:blob|tree)\/main\/)(.*)$/);
      if(self)assert(existsSync(resolve(root,self[1])),link);
      continue;
    }
    assert(existsSync(resolve(root,dirname(file),link.split('#')[0])),file+' -> '+link);
  }
}
console.log('Public inventory, guide colors and local links verified.');
