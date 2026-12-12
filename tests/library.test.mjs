import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {select,works,validate} from '../skills/bison-design/scripts/library.mjs';

test('the initial collection contains ten unapproved concepts',()=>{
  assert.equal(select().length,10);
  assert.deepEqual(select('all',true),[]);
  for(const id of ['climb','bell'])assert.equal(works.find(w=>w.id===id).status,'concept');
});

test('study routing respects the medium and keeps print and projection distinct',()=>{
  assert(select('social').some(w=>w.id==='social'));
  assert(select('pdf').some(w=>w.open==='layouts.html#page'));
  assert(select('deck').some(w=>w.open==='layouts.html#wide'));
  assert.deepEqual(select('support'),[]);
  assert.throws(()=>select('invalid'));
});

test('approval requires a recorded scope, date, decision and applicable route',()=>{
  const base=works.find(w=>w.id==='social');
  const sample={...base,status:'approved'};
  assert.throws(()=>validate([sample]));
  sample.approval={date:'2026-12-12',decision:'TEST-001',scope:'Story sequence only',routes:['social']};
  assert.deepEqual(select('social',true,[sample]),[sample]);
  assert.deepEqual(select('banner',true,[sample]),[]);
  for(const patch of [{date:'2026-02-31'},{decision:''},{scope:''},{routes:['pdf']}]){
    assert.throws(()=>validate([{...sample,approval:{...sample.approval,...patch}}]));
  }
  assert.deepEqual(select('social',true,[{...base,shortlist:true,note:'approved'}]),[]);
  assert.throws(()=>validate([{...base,approval:sample.approval}]));
});

test('unrecognized statuses, duplication and broken or remote sources are rejected',()=>{
  const w=works[0];
  assert.throws(()=>validate([w,w]));
  for(const patch of [{status:'favorite'},{sources:['../../test.html']},{open:'photo.html#missing'},{sources:['https://example.org/test.html']},{preview:'previews/missing.webp'}]){
    assert.throws(()=>validate([{...w,...patch}]));
  }
});

test('agent commands separate empty approvals from unknown requests',()=>{
  const run=(name,...args)=>spawnSync(process.execPath,['skills/bison-design/scripts/'+name+'.mjs',...args],{encoding:'utf8'});
  const result=run('library','social','--approved');
  assert.equal(result.status,0);
  assert.deepEqual(JSON.parse(result.stdout),{route:'social',approvedOnly:true,relativeTo:'library/',count:0,records:[]});
  assert.equal(run('library','--approve').status,2);
  assert.match(run('context','landing').stdout,/library\/works\.js/);
  assert.doesNotMatch(run('context','copy').stdout,/library\/works\.js/);
});
