'use strict';
// Run only on a trusted, self-contained local page. Writes a new directory.
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {createHash} = require('node:crypto');
const locks = require('../registry/assets.json').items.filter(a=>a.role==='lockup');
const views = [[320,720],[390,844],[768,1024],[1440,900]];

function documentChecks() {
  const visible = e => e.checkVisibility({opacityProperty:true,visibilityProperty:true}) &&
    e.getBoundingClientRect().width>0 && e.getBoundingClientRect().height>0;
  const errors=[], notes=[], sizes=new Set(), weights=new Set();
  const {scrollWidth,clientWidth}=document.documentElement;
  if(scrollWidth>clientWidth+1) errors.push('Horizontal overflow by '+(scrollWidth-clientWidth)+'px');
  const all = [...document.querySelectorAll('body *')].filter(visible);
  const fonts = [...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family);
  if(document.documentElement.lang.startsWith('en')&&!fonts.some(n=>n.replace(/['"]/g,'')==='Space Grotesk'))
    notes.push('Check English font. Space Grotesk was not observed in loaded faces.');
  const rects=[];
  for (const e of all) {
    if (e instanceof HTMLImageElement && (!e.complete||!e.naturalWidth)) errors.push('Broken image '+(e.alt||e.pathname||'without alt'));
    if (e.matches('a[href^="#"]')&&!document.getElementById(e.hash.slice(1)) && !document.getElementsByName(e.hash.slice(1)).length)
      errors.push('Unresolved local link '+e.getAttribute('href'));
    if (!(e instanceof HTMLElement)) continue;
    const st=getComputedStyle(e);
    if (st.clipPath!=='none'||st.clip!=='auto'||e.offsetWidth<2)continue;
    const children=[...e.childNodes].filter(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim());
    if(!children.length)continue;
    sizes.add(+parseFloat(st.fontSize).toFixed(2));weights.add(st.fontWeight);
    for(const axis of ['Width','Height']){
      if(e['client'+axis]>0 && e['scroll'+axis]>e['client'+axis]+2 && /hidden|clip/.test(st[axis==='Width'?'overflowX':'overflowY']))
        notes.push('Inspect possible text clipping in '+e.tagName+': '+e.innerText.slice(0,48));
    }
    for(const n of children){
      const range=new Range(); range.selectNodeContents(n);
      for(const b of range.getClientRects())if(b.width>1&&b.height>1)
        rects.push([b.left,b.top,b.right,b.bottom,n.textContent.trim().slice(0,40)]);
    }
  }
  if(sizes.size>3||weights.size>3)notes.push('Review type levels per composition, including paired-language adjustments.');
  const images=[...document.images].filter(visible).map(e=>{
    const s=getComputedStyle(e), b=e.getBoundingClientRect();
    const inset = side=>parseFloat(s['padding'+side])+parseFloat(s['border'+side+'Width']);
    const x=b.left+inset('Left'), y=b.top+inset('Top'), w=b.right-inset('Right')-x,h=b.bottom-inset('Bottom')-y;
    const near=(factor)=>rects.some(([l,t,r,d])=>r>x-w*.225*factor && l<x+w+w*.225*factor && d>y-w*.245*factor && t<y+h+w*.245*factor);
    const clearance = f=>x>=w*.225*f && x+w+w*.225*f<=clientWidth+0.5 && y>=w*.245*f && y+h+w*.245*f<=document.documentElement.scrollHeight+.5 && !near(f);
    return {src:e.currentSrc,rect:[x,y,w,h],zone:clearance(2)?2:clearance(1)?1:0,fit:s.objectFit,transform:s.transform};
  });
  return {errors,notes,sizes:[...sizes],weights:[...weights],fonts:[...new Set(fonts)],images};
}

function inspectLogos(record, hashes) {
  const logos=[];
  for(const m of record.images){
    const found=locks.find(a=>a.sha256===hashes.get(m.src));
    if(!found)continue;
    const [,,w,h]=m.rect;
    logos.push({file:found.id,bounds:m.rect,clearanceB:m.zone});
    if(m.fit==='fill' && Math.abs(h/w-212.9778/206.9908)>.01) record.errors.push('Distorted Bison image bounds');
    if(m.transform!=='none'||m.fit!=='fill')record.notes.push('Inspect transformed or fitted mark manually');
    if(m.zone===0)record.errors.push('Less than 1B to a page edge or text. Check actual clearance.');
    if(m.zone===1)record.notes.push('Tight 1B placement. Confirm space is constrained.');
  }
  if(!logos.length)record.notes.push('No visible original lockup matched by file hash. Inspect inline or modified artwork.');
  delete record.images;
  record.logos=logos;
  return record;
}

async function capture(browser, file, out, width, height) {
  const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce',serviceWorkers:'block'});
  const issues=[], hashes=new Map(), pending=[];
  await page.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
  page.on('pageerror',e=>issues.push('Page error '+e.message.slice(0,160)));
  page.on('requestfailed',r=>issues.push('Missing or blocked '+r.resourceType()));
  page.on('response',rsp=>{
    if(rsp.request().resourceType()==='image')pending.push(rsp.body().then(b=>hashes.set(rsp.url(),createHash('sha256').update(b).digest('hex'))).catch(()=>{}));
  });
  await page.goto(pathToFileURL(file).href,{waitUntil:'load'});
  await page.evaluate(async()=>{
    await Promise.all([...document.images].map(im=>{im.loading='eager';return im.decode().catch(()=>{});}));
    await document.fonts.ready;
  });
  await page.screenshot({path:path.join(out,width+'.png'),fullPage:true,animations:'disabled'});
  const record=await page.evaluate(documentChecks);
  await Promise.all(pending);
  for(const m of record.images)if(/^data:image\/[a-z+.-]+;base64,/i.test(m.src))
    hashes.set(m.src,createHash('sha256').update(Buffer.from(m.src.split(',')[1],'base64')).digest('hex'));
  record.errors.push(...issues);
  await page.close();
  return {width,height,...inspectLogos(record,hashes)};
}

async function main(){
  const [file,out]=process.argv.slice(2);
  if(!file || !out || !/\.html?$/i.test(file)|| !fs.statSync(file).isFile())throw Error('Provide a local HTML file and a new output folder.');
  const pw=require(require.resolve('playwright',{paths:[__dirname,process.cwd()]}));
  const browser=await pw.chromium.launch({headless:true,...(process.env.BISON_BROWSER==='chrome'?{channel:'chrome'}:{})});
  try{
    fs.mkdirSync(out);
    const records=[];
    for(const [width,height] of views){
      const row=await capture(browser,path.resolve(file),out,width,height);
      records.push(row);
      console.log(width+'px',row.errors.length+' errors, '+row.notes.length+' notes, '+row.logos.length+' matched marks');
    }
    fs.writeFileSync(path.join(out,'proof.json'),JSON.stringify(records,null,2)+'\n');
    if(records.some(r=>r.errors.length))process.exitCode=1;
  } finally {await browser.close();}
}
if(require.main===module)main().catch(e=>{console.error(e.message);process.exitCode=2;});
module.exports={inspectLogos,capture};
