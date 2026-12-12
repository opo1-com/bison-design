import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const assets=JSON.parse(readFileSync(new URL('../registry/assets.json',import.meta.url))).items;
const hex=/^#[0-9a-f]{6}$/i;
function lum(color){
  const [r,g,b]=color.slice(1).match(/../g).map(s=>parseInt(s,16)/255)
    .map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);
  return .2126*r+.7152*g+.0722*b;
}
export function contrast(a,b){
  const x=lum(a)+.05,y=lum(b)+.05;
  return Math.max(x,y)/Math.min(x,y);
}
export function review(record){
  const errors=[],notes=[];
  const {canvas,logo,occupied,text,typeSizes,weights,directions=[]}=record;
  const pos=n=>Number.isFinite(n)&&n>0;
  if (!Array.isArray(canvas)||canvas.length!==2||!canvas.every(pos)) throw Error('Invalid canvas');
  const [width,height]=canvas;
  const valid=r=>Array.isArray(r)&&r.length===4&&r.every(Number.isFinite)&&r[0]>=0&&r[1]>=0&&pos(r[2])&&pos(r[3])&&r[0]+r[2]<=width&&r[1]+r[3]<=height;
  if(!valid(logo?.rect)||!Array.isArray(occupied)||!occupied.every(valid)) throw Error('Invalid bounds or crop');
  const [x,y,w,h]=logo.rect;
  const artwork=assets.find(a=>a.id===logo.id&&a.role==='lockup');
  if(!artwork||!artwork.backgrounds.includes(String(logo.background).toUpperCase()))errors.push('Unsupported lockup or background');
  if(Math.abs(h/w-212.9778/206.9908)>.005) errors.push('Lockup aspect ratio changed');
  if(![1,2].includes(logo.clearanceB))errors.push('Choose standard 2B or constrained 1B clearance');
  if(logo.clearanceB===1)notes.push('Confirm that space is constrained and the descriptor is readable');
  const dx=w*.225*logo.clearanceB,dy=w*.245*logo.clearanceB;
  if(x<dx||y<dy||x+w+dx>width||y+h+dy>height||occupied.some(([a,b,c,d])=>a<x+w+dx&&a+c>x-dx&&b<y+h+dy&&b+d>y-dy))errors.push('Logo exclusion zone violated');
  for (const list of [typeSizes,weights]) {
    if(!Array.isArray(list)||!list.length||!list.every(pos)||new Set(list).size>3)errors.push('Check type sizes and weights');
  }
  if(!Array.isArray(text)||!text.length)throw Error('Provide text measurements');
  for(const t of text){
    if(!hex.test(t.foreground)||!hex.test(t.background)||!pos(t.sizePx)||!pos(t.weight))throw Error('Invalid text sample');
    const ratio=contrast(t.foreground,t.background);
    const threshold=t.sizePx>=24||(t.sizePx>=56/3&&t.weight>=700)?3:4.5;
    if(ratio<threshold)errors.push('Insufficient contrast for '+t.foreground+' on '+t.background);
    if(!typeSizes.includes(t.sizePx)||!weights.includes(t.weight)) errors.push('Text sample missing from declared hierarchy');
  }
  const axes=['focus','composition','action'];
  for(let i=0;i<directions.length;i++){
    const a=directions[i];
    if(!axes.every(k=>typeof a[k]==='string'&&a[k].trim()))throw Error('Incomplete concept');
    for(const b of directions.slice(0,i)){
      if(axes.filter(k=>a[k].trim().toLowerCase()===b[k].trim().toLowerCase()).length>=2)notes.push('Compare similar concepts visually');
    }
  }
  return {errors,notes,scope:'Declared measurements only. Check the actual render and copy separately.'};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const result=review(JSON.parse(readFileSync(process.argv[2],'utf8')));
  console.log(JSON.stringify(result,null,2));
  if(result.errors.length) process.exitCode=1;
}
