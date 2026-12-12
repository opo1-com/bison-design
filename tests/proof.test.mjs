import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import proof from '../skills/bison-design/scripts/proof.cjs';
const svg=readFileSync(new URL('../skills/bison-design/assets/logos/bison-canopy.svg',import.meta.url));
const digest=buf=>createHash('sha256').update(buf).digest('hex');
function example(changes={},bytes=svg){
  const logo={src:'mark',rect:[50,50,100,102.89],fit:'fill',zone:2,transform:'none',...changes};
  return proof.inspectLogos({errors:[],notes:[],images:[logo]},new Map([['mark',digest(bytes)]]));
}
test('identifies original artwork by bytes and strips image sources from the report',()=>{
  const record=example();
  assert.equal(record.logos[0].file,'bison-canopy.svg');
  assert(!('images' in record));assert.deepEqual(record.notes,[]);assert.deepEqual(record.errors,[]);
});
test('a changed logo loses its match and needs manual review',()=>{
  const report=example({},Buffer.concat([svg,Buffer.from(' ')]));
  assert.equal(report.logos.length,0);assert(report.notes.length);
});
test('distorted artwork and unsafe clearance fail separately',()=>{
  assert.equal(example({rect:[50,50,80,150],zone:0}).errors.length,2);
  assert.equal(example({zone:1}).errors.length,0);assert.equal(example({zone:1}).notes.length,1);
  assert.equal(example({transform:'matrix(-1,0,0,1,0,0)'}).notes.length,1);
});
