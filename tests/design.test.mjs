import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {review,contrast} from '../skills/bison-design/scripts/review.mjs';
const record=()=>JSON.parse(readFileSync(new URL('../skills/bison-design/evals/chart-layout.json',import.meta.url)));
const run=(...args)=>spawnSync(process.execPath,['skills/bison-design/scripts/context.mjs',...args],{encoding:'utf8'});
test('original gallery placement has standard space',()=>assert.deepEqual(review(record()).errors,[]));
test('logo cannot be stretched or replaced by an isolated icon',()=>{
  const r=record();r.logo.rect[3]=50;r.logo.id='symbol.svg';assert.equal(review(r).errors.length,2);
});
test('an intrusion is detected even on a valid canvas',()=>{
  const r=record();r.occupied[0]=[133,70,24,16];assert.match(review(r).errors[0],/zone/);
});
test('crop and negative sizes fail',()=>{
  const r=record();r.occupied[0]=[475,0,20,20];assert.throws(()=>review(r));
  r.occupied[0]=[0,0,-1,5];assert.throws(()=>review(r));
});
test('white text on terracotta is acceptable only for sufficiently large text',()=>{
  const r=record();r.text[0].background='#DC6B2F';assert.match(review(r).errors[0],/contrast/);
  r.text[0].sizePx=54.72;assert.deepEqual(review(r).errors,[]);
  assert(contrast('#0F1419','#DC6B2F')>4.5);
});
test('a repeated visual idea raises a note for human review',()=>{
  const r=record();r.directions[2]={...r.directions[0],action:'try a different period'};
  const res=review(r);assert.deepEqual(res.errors,[]);assert.equal(res.notes.length,1);
});
test('four sizes trigger a hierarchy review',()=>{
  const r=record();r.typeSizes.push(12,14);assert.match(review(r).errors[0],/type/);
});
test('PDF and Persian load the right resources and reject unknown routes',()=>{
  const res=run('pdf','fa');assert.equal(res.status,0);assert.match(res.stdout,/persian\.md/);assert.match(res.stdout,/documents\.md/);
  assert.doesNotMatch(run('landing','en').stdout,/persian\.md/);assert.equal(run('unknown','fa').status,2);
});
import {mkdtempSync,rmSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
test('all project installers copy a valid skill and protect local changes',()=>{
  const project=mkdtempSync(join(tmpdir(),'bison-install-'));
  try {
    for (const [tool,parent] of [['codex','.agents'],['claude','.claude'],['copilot','.github']]){
      const dest=join(project,parent,'skills','bison-design');
      const install=()=>spawnSync(process.execPath,['scripts/install.mjs',tool,project],{encoding:'utf8'});
      const first=install();
      assert.equal(first.status,0,first.stderr);
      const check=spawnSync(process.execPath,[join(dest,'scripts/verify.mjs')],{encoding:'utf8'});
      assert.equal(check.status,0,check.stderr);
      const proof=join(dest,'SKILL.md');
      writeFileSync(proof,'local edit');
      assert.notEqual(install().status,0);
      assert.equal(readFileSync(proof,'utf8'),'local edit');
    }
  } finally {rmSync(project,{recursive:true,force:true});}
});
