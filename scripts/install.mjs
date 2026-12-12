import './verify.mjs';
import {cpSync,existsSync,lstatSync,mkdirSync,readdirSync,realpathSync,statSync} from 'node:fs';
import {join} from 'node:path';
const [tool,project]=process.argv.slice(2);
const dirs={codex:'.agents',claude:'.claude',copilot:'.github'};
if(!Object.hasOwn(dirs,tool)||!project||!statSync(project).isDirectory())throw Error('Use node scripts/install.mjs codex|claude|copilot EXISTING_PROJECT');
let dir=realpathSync(project);
for(const name of [dirs[tool],'skills']){
  dir=join(dir,name);
  if(!existsSync(dir))mkdirSync(dir);
  if(!lstatSync(dir).isDirectory()) throw Error('Expected a regular directory at '+dir);
}
const dest=join(dir,'bison-design');
if(lstatSync(dest,{throwIfNoEntry:false}))throw Error('Destination exists. Keep or move the previous installation before installing.');
mkdirSync(dest);
const source=new URL('../skills/bison-design/',import.meta.url);
for(const file of readdirSync(source)){
  cpSync(new URL(file,source),join(dest,file),{recursive:true,force:false,errorOnExist:true});
}
console.log('Bison Design installed in '+dest);
