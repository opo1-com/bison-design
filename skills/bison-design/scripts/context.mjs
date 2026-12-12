import {readFileSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const root = new URL('../',import.meta.url);
const routes = JSON.parse(readFileSync(new URL('registry/routes.json',root)));
const [route,lang='en'] = process.argv.slice(2);
if (!Object.hasOwn(routes,route) || !['en','fa','both'].includes(lang)) {
  console.error('Choose '+Object.keys(routes).join(', ')+' followed by en, fa or both.');
  process.exit(2);
}
const notes = ['identity',...routes[route],...(lang==='en'?[]:['persian']),'review'];
const paths = ['SKILL.md', ...new Set(notes.map(n=>'references/'+n+'.md')), 'registry/assets.json','assets/tokens.json'];
if (['landing','product','document','pdf','deck'].includes(route)) paths.push('assets/example.html','assets/bison.css');
if (!['email','support','copy'].includes(route)) paths.push('references/library.md','library/works.js','catalogue/index.html');
if (route==='landing') paths.push('catalogue/climb.html','catalogue/ridge.js');
for(const rel of paths){
  const file=fileURLToPath(new URL(rel,root));
  if (!existsSync(file)) throw Error('Missing '+rel);
  console.log(file);
}
