const {test}=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');const S=require('./solver');
const context=vm.createContext({});vm.runInContext(fs.readFileSync(__dirname+'/catalog.js','utf8')+'\nthis.catalog=sampleCatalog;',context);const catalog=JSON.parse(JSON.stringify(context.catalog));
const secured=(results)=>results.every(r=>{const x=r.sections.flatMap(S.blocks);return x.every((a,i)=>x.slice(i+1).every(b=>!S.overlap(a,b)))});
test('adjacent meetings do not conflict; overlapping meetings do',()=>{assert(!S.overlap({day:'Mon',start:540,end:600},{day:'Mon',start:600,end:660}));assert(S.overlap({day:'Mon',start:540,end:601},{day:'Mon',start:600,end:660}));});
test('default plan has a ranked, conflict-free result for every selected course',()=>{let r=S.solve(catalog.slice(0,4));assert(r.feasible>0);assert(r.results.every(x=>x.sections.length===4));assert(secured(r.results));assert(r.results.every((x,i)=>i===0||x.penalty>=r.results[i-1].penalty));});
test('backup plan uses only open sections',()=>{let r=S.solve(catalog.slice(0,4),{onlyOpen:true});assert(r.feasible>0);assert(r.results.every(x=>x.sections.every(s=>s.status==='open')));assert(secured(r.results));});
test('blocked Friday identifies unavailable required course',()=>{const r=S.solve(catalog.slice(0,4),{blockedDays:['Fri']});assert.equal(r.feasible,0);assert(r.unavailable.includes('CS 220'));});
test('closed sections and outside time bounds cannot appear',()=>{let r=S.solve(catalog.slice(0,4),{earliest:600,latest:960});for(const x of r.results)for(const sec of x.sections)for(const b of S.blocks(sec)){assert(b.start>=600);assert(b.end<=960);assert.notEqual(sec.status,'closed');}});
test('exact search matches brute-force feasibility count on sample catalog',()=>{const chosen=catalog.slice(0,4);let count=0;function enumerate(i,s){if(i===chosen.length){const all=s.flatMap(S.blocks);if(all.every((a,j)=>all.slice(j+1).every(b=>!S.overlap(a,b))))count++;return;}for(const v of chosen[i].sections)enumerate(i+1,[...s,v]);}enumerate(0,[]);assert.equal(S.solve(chosen).feasible,count);});
test('personal commitments exclude overlapping sections in both searches',()=>{
  const reserved={day:'Mon',start:600,end:675};
  for(const options of [{blockedIntervals:[reserved]},{blockedIntervals:[reserved],onlyOpen:true}]){
    const r=S.solve(catalog.slice(0,4),options);assert(r.feasible>0);
    assert(r.results.every(x=>x.sections.every(s=>S.blocks(s).every(b=>!S.overlap(b,reserved)))));
    assert(r.results.every(x=>!x.sections.some(s=>s.id==='CS201-A01')));
  }
});
test('a personal block touching class end does not conflict',()=>{
  const simple=[{id:'X',sections:[{id:'X1',status:'open',meetings:[{day:'Mon',start:'10:00',end:'11:00'}]}]}];
  assert.equal(S.solve(simple,{blockedIntervals:[{day:'Mon',start:660,end:720}]}).feasible,1);
  assert.equal(S.solve(simple,{blockedIntervals:[{day:'Mon',start:659,end:720}]}).feasible,0);
});
test('multiple commitments are simultaneously respected',()=>{
  const blocks=[{day:'Mon',start:600,end:675},{day:'Tue',start:780,end:855}];
  const r=S.solve(catalog.slice(0,4),{blockedIntervals:blocks});
  assert(r.feasible>0);
  assert(r.results.every(x=>x.sections.every(s=>S.blocks(s).every(b=>blocks.every(p=>!S.overlap(b,p))))));
});
test('invalid personal time ranges or weekdays are rejected',()=>{
  for(const b of [{day:'Mon',start:720,end:660},{day:'Sat',start:660,end:720},{day:'Tue',start:-1,end:720},{day:'Tue',start:660,end:660}]){
    assert.throws(()=>S.solve(catalog.slice(0,4),{blockedIntervals:[b]}),RangeError);
  }
});
test('removing all personal blocks restores baseline results',()=>{
  assert.deepEqual(S.solve(catalog.slice(0,4),{blockedIntervals:[]}),S.solve(catalog.slice(0,4)));
});

test('malformed or out-of-range clock inputs are rejected',()=>{
  for(const value of ['09:60','24:01','-1:30','9:5','10:00:00','',null]){
    assert.throws(()=>S.clock(value),RangeError);
  }
  assert.equal(S.clock('09:05'),545); assert.equal(S.clock('24:00'),1440);
});
test('invalid catalog meetings cannot be treated as feasible',()=>{
  for(const meeting of [{day:'Sat',start:'10:00',end:'11:00'},{day:'Mon',start:'12:00',end:'11:00'},{day:'Mon',start:'09:60',end:'11:00'}]){
    const malformed=[{id:'X',sections:[{id:'X1',status:'open',meetings:[meeting]}]}];
    assert.throws(()=>S.solve(malformed),RangeError);
  }
});
