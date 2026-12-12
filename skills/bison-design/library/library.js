'use strict';
const works=globalThis.BISON_WORKS, find=id=>works.find(x=>x.id===id);
const $=id=>document.getElementById(id);
const make=(tag,text,cls)=>{const el=document.createElement(tag); if(text)el.textContent=text;if(cls)el.className=cls;return el};
const key='bison-creative-notes-1',version='1.3.0';
let active='All', shortlist=false, current=null, retained=true;
const notes=new Map();
const feedback=t=>$('feedback').textContent=t;
const isSaved=w=>notes.get(w.id)?.shortlist===true;
const selected=()=>works.filter(w=>isSaved(w)).length;
const conceptCount=works.filter(w=>w.status==='concept').length;
const approvedCount=works.filter(w=>w.status==='approved'&&w.approval?.scope).length;
document.querySelector('.edition').textContent=conceptCount+' concepts · '+approvedCount+' approved';
$('totals').textContent=conceptCount+' concepts for review · '+approvedCount+' approved';
function records(){
 return {kind:key,version,items:works.filter(w=>notes.has(w.id)).map(w=>({id:w.id,shortlist:isSaved(w),note:notes.get(w.id).note}))};
}
function merge(value){
 if(value?.kind!==key||!Array.isArray(value.items)||value.items.length>works.length)throw Error('Unrecognized notes');
 const copy=new Map();
 for(const row of value.items){
  if(!find(row?.id)||copy.has(row.id)||typeof row.shortlist!=='boolean'||typeof row.note!=='string'||row.note.length>1400)throw Error('Invalid entry');
  if(row.shortlist||row.note)copy.set(row.id,{shortlist:row.shortlist,note:row.note});
 }
 let preserved=0;
 for(const [id,n] of copy){
  const prior=notes.get(id);
  if(prior?.note&&n.note&&prior.note!==n.note)preserved++;
  notes.set(id,{note:prior?.note||n.note,shortlist:n.shortlist||!!prior?.shortlist});
 }
 return preserved;
}
try{const raw=localStorage.getItem(key);if(raw)merge(JSON.parse(raw))}catch{retained=false}
function persist(){
 try{localStorage.setItem(key,JSON.stringify(records()));retained=true}catch{retained=false}
 $('count').textContent=selected();
}
function update(w,change){
 const item={shortlist:false,note:'',...notes.get(w.id),...change};
 if(!item.shortlist&&!item.note)notes.delete(w.id);else notes.set(w.id,item);persist();
}
function star(w){
 const b=make('button',null,'mark');
 b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 3h14v18l-7-5-7 5Z"/></svg>';
 b.setAttribute('aria-label','Shortlist '+w.title);b.setAttribute('aria-pressed',isSaved(w));
 b.id='mark-'+w.id;
 b.onclick=()=>{
  update(w,{shortlist:!isSaved(w)});
  if(shortlist){render();$('saved').focus()}else b.setAttribute('aria-pressed',isSaved(w));
  $('live').textContent=w.title+(isSaved(w)?' shortlisted.':' removed from shortlist.');
 };
 return b;
}
function render(){
 const visible=works.filter(w=>(!shortlist||isSaved(w))&&(active==='All'||active===w.group));
 $('grid').replaceChildren();
 $('count').textContent=selected();$('saved').setAttribute('aria-pressed',shortlist);
 $('empty').hidden=visible.length>0;
 for(const b of $('filters').children)b.setAttribute('aria-pressed',!shortlist&&b.dataset.group===active);
 for(const w of visible){
  const item=make('article',null,'card'),a=make('button',null,'image'),shot=make('img');
  shot.alt='';shot.src=w.preview;shot.width=760;shot.height=475;
  a.id='view-'+w.id;a.setAttribute('aria-label','Review '+w.title);a.onclick=()=>openWork(w);a.append(shot);
  const cap=make('div',null,'caption'),txt=make('div'),title=make('h2'),link=make('a',w.title);
  link.href='#'+w.id;link.onclick=e=>{e.preventDefault();openWork(w)};
  title.append(link);txt.append(title,make('p',w.medium+' · '+w.format));cap.append(txt,star(w));
  item.append(a,cap);$('grid').append(item);
 }
 $('live').textContent=visible.length+' studies shown.';
}
function select(group,onlySaved=false){active=group;shortlist=onlySaved;render()}
for(const group of ['All',...new Set(works.map(w=>w.group))]){
 const btn=make('button',group==='All'?'All work':group);
 btn.dataset.group=group;btn.onclick=()=>select(group);$('filters').append(btn)
}
function sync(){
 $('add').textContent=isSaved(current)?'Remove from shortlist':'Shortlist';
 $('add').setAttribute('aria-pressed',isSaved(current));
}
function openWork(w){
 if(!w)return;
 current=w;$('type').textContent=w.medium+' / '+(w.status==='approved'&&w.approval?.scope?'Approved for '+w.approval.scope:'Concept for review');
 for(const [id,t] of Object.entries({title:w.title,lead:w.summary,why:w.why,limit:w.limit}))$(id).textContent=t;
 $('full').alt=w.summary;$('full').src=w.preview;$('hero').href=w.open;$('launch').href=w.open;
 $('files').replaceChildren(make('strong','Source'));
 for(const path of w.sources){
  const a=make('a',path.split('/').at(-1));a.href=path;a.download=a.textContent;$('files').append(a)
 }
 $('manual').hidden=true;$('note').value=notes.get(w.id)?.note||'';sync();feedback('');
 if(!$('detail').open)$('detail').showModal();$('detail').scrollTop=0;
 try{history.replaceState(null,'','#'+w.id)}catch{}
}
$('feature').onclick=()=>openWork(find('tape'));
$('saved').onclick=()=>select('All',!shortlist);$('reset').onclick=()=>select('All');
$('note').oninput=()=>{
 update(current,{note:$('note').value});feedback(retained?'Saved in this browser.':'Session only. Export before closing.');
};
$('add').onclick=()=>{update(current,{shortlist:!isSaved(current)});sync();feedback(isSaved(current)?'Added to shortlist.':'Removed from shortlist.')};
$('copy').onclick=async()=>{
 const w=current;
 const copy=['Use https://github.com/opo1-com/bison-design and read DESIGN.md and skills/bison-design/SKILL.md.',
 'Reference for discussion: '+w.title+' ('+w.status+').',
 new URL(w.open,'https://github.com/opo1-com/bison-design/blob/main/skills/bison-design/library/').href,
 w.approval?.scope?'Use only within this scope: '+w.approval.scope:'Concept for review. Borrow the principle and change the composition.',
 w.brief,w.limit,'Use the actual brief and the full brand mark. Show a distinct direction and verify the rendered work.'].join('\n');
 try{await navigator.clipboard.writeText(copy);feedback('Design brief copied. Your private notes stay here.')}
 catch{$('manual').value=copy;$('manual').hidden=false;$('manual').select();feedback('Copy the selected brief.')}
};
document.querySelectorAll('dialog').forEach(d=>{
 d.querySelector('.dismiss').onclick=()=>d.close();
 d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
});
$('detail').onclose=()=>{
 const id=current.id;
 if(shortlist&&!isSaved(current))render();
 const star=$('mark-'+id);if(star)star.setAttribute('aria-pressed',isSaved(current));
 try{history.replaceState(null,'',location.href.split('#')[0])}catch{}
};
function drawNotes(){
 $('list').replaceChildren();
 $('local').textContent=(retained?'Notes stay in this browser. ':'Storage unavailable. Export before closing. ')+'Export a copy to move between devices. Import keeps your existing notes where they differ.';
 for(const w of works.filter(w=>notes.has(w.id))){
  const d=make('div',null,'notes-row'),b=make('button',w.title);
  b.onclick=()=>{$('book').close();openWork(w)};
  d.append(b,make('span',isSaved(w)?'Shortlisted':'Note'));
  if(notes.get(w.id).note)d.append(make('p',notes.get(w.id).note));$('list').append(d)
 }
 if(!notes.size)$('list').append(make('p','Open a study to add your first note.'));
 $('export').disabled=!notes.size;
}
$('review').onclick=()=>{drawNotes();$('notice').textContent='';$('book').showModal()};
$('export').onclick=()=>{
 const blob=new Blob([JSON.stringify(records(),null,2)],{type:'application/json'});
 const a=make('a');a.href=URL.createObjectURL(blob);a.download='bison-review-notes.json';a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),3000)
};
$('import').onclick=()=>$('file').click();
$('file').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 try{
  if(file.size>120000)throw Error('Too large');
  const preserved=merge(JSON.parse(await file.text()));persist();render();drawNotes();
  $('notice').textContent=preserved?'Loaded. Existing notes kept on '+preserved+' conflicting entries.':'Notes loaded.';
 }catch{$('notice').textContent='Unable to import. Choose an exported Bison notes file.'}
 e.target.value='';
};
render();if(location.hash)openWork(find(location.hash.slice(1)));
window.addEventListener('hashchange',()=>{const w=find(location.hash.slice(1));if(w)openWork(w)});
