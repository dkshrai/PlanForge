'use strict';
const S=window.PlanForge, $=id=>document.getElementById(id);
const courses=$('courses');
const el=(name,cls,txt)=>{const e=document.createElement(name);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;};
sampleCatalog.forEach((c,i)=>{const label=el('label','course');const checkbox=el('input');checkbox.type='checkbox';checkbox.checked=i<4;checkbox.value=c.id;label.append(checkbox);const info=el('span');info.append(el('strong','',c.id),el('small','',c.name));label.append(info);courses.append(label);});
let best, backup, mode='best', selectedIndex=0, activeBlocks=[];
const personalBlocks=$('personalBlocks');
function addBlock(){
  const row=el('fieldset','block-row'), legend=el('legend','','Personal commitment');
  const day=el('select','block-day');S.DAY.forEach((d,i)=>{const o=el('option','',['Monday','Tuesday','Wednesday','Thursday','Friday'][i]);o.value=d;day.append(o);});
  const start=el('input','block-start');start.type='time';start.value='12:00';
  const end=el('input','block-end');end.type='time';end.value='13:00';
  function label(text,control){const l=el('label','',text);l.append(control);return l;}
  const times=el('div','block-times');times.append(label('Start',start),label('End',end));
  const remove=el('button','remove-block','Remove block');remove.type='button';remove.addEventListener('click',()=>{row.remove();run();});
  row.append(legend,label('Day',day),times,remove);personalBlocks.append(row);day.focus();
}
function readBlocks(){
  return [...personalBlocks.querySelectorAll('.block-row')].map((r,i)=>{
    const day=r.querySelector('.block-day').value, from=r.querySelector('.block-start').value, to=r.querySelector('.block-end').value;
    if(!from||!to||S.clock(from)>=S.clock(to)) throw new RangeError('Personal block '+(i+1)+': enter a start time earlier than its end.');
    return {day,start:S.clock(from),end:S.clock(to)};
  });
}
function preferences(){const m=$('priority').value, weights={balanced:[14,3,1,2],compact:[4,8,3,1],late:[5,1,1,7],risk:[35,3,1,2]}[m];return {earliest:S.clock($('earliest').value),latest:S.clock($('latest').value),riskWeight:weights[0],dayWeight:weights[1],gapWeight:weights[2],earlyWeight:weights[3],blockedDays:$('noFriday').checked?['Fri']:[],blockedIntervals:readBlocks()};}
function showInvalid(message){
  best=backup=null;activeBlocks=[];$('status').textContent='Fix preferences';$('message').textContent=message;
  $('stats').replaceChildren();$('schedule').replaceChildren();$('options').replaceChildren();
}
function run(){
  const ids=new Set([...courses.querySelectorAll('input:checked')].map(x=>x.value)), chosen=sampleCatalog.filter(c=>ids.has(c.id));
  const error=$('blockError');error.hidden=true;error.textContent='';
  let prefs;try{prefs=preferences();}catch(e){error.textContent=e.message;error.hidden=false;showInvalid(e.message);return;}
  if(!chosen.length||!Number.isFinite(prefs.earliest)||!Number.isFinite(prefs.latest)||prefs.earliest>=prefs.latest){showInvalid('Select at least one course and choose a valid time range.');return;}
  activeBlocks=prefs.blockedIntervals;best=S.solve(chosen,prefs);backup=S.solve(chosen,{...prefs,onlyOpen:true});selectedIndex=0;render();
}
function render(){$('bestTab').classList.toggle('active',mode==='best');$('backupTab').classList.toggle('active',mode==='backup');const data=mode==='best'?best:backup;if(!data)return;const result=data.results[selectedIndex]||data.results[0];$('status').textContent=result?'Conflict-free':'No valid combination';$('bestTab').classList.toggle('active',mode==='best');$('backupTab').classList.toggle('active',mode==='backup');$('stats').replaceChildren();[[data.feasible,'Feasible combinations'],[data.rejected,'Conflicts pruned'],[backup.feasible,'All-open combinations']].forEach(([n,label])=>{const card=el('div','stat');card.append(el('strong','',n),el('small','',label));$('stats').append(card);});$('options').replaceChildren();$('schedule').replaceChildren();if(!result){$('message').textContent=data.unavailable.length?'No available section for '+data.unavailable.join(', ')+'. Try relaxing your preferences.':'No conflict-free schedule found. Try removing a course or relaxing the time preferences.';$('schedule').append(el('div','note','No schedule matches your current constraints.'));return;}
$('message').textContent=`${result.days} days on campus • ${Math.round(result.gaps)} minutes between classes per week • ${result.waitlisted} waitlisted sections. Lower penalty indicates a better match to your preferences.${activeBlocks.length?' '+activeBlocks.length+' personal time block(s) protected.':''}`;
const calendar=el('div','calendar'), inner=el('div','cal-inner');inner.append(el('div','cal-head','TIME'));S.DAY.forEach(d=>inner.append(el('div','cal-head',d)));const axis=el('div','axis');for(let h=8;h<18;h++) {const tick=el('span','hour',String(h).padStart(2,'0')+':00');tick.style.top=`${(h-8)*10}%`;axis.append(tick)}inner.append(axis);for(const day of S.DAY){const col=el('div','day-col');for(const b of activeBlocks.filter(x=>x.day===day&&x.end>480&&x.start<1080)){
const block=el('div','personal-event');const start=Math.max(480,b.start),end=Math.min(1080,b.end);block.style.top=`${(start-480)/6}%`;block.style.height=`${(end-start)/6}%`;block.title=`Personal time ${S.fmt(b.start)}–${S.fmt(b.end)}`;block.append(el('strong','','Personal time'),el('span','',`${S.fmt(b.start)}–${S.fmt(b.end)}`));col.append(block);
}for(const sec of result.sections){for(const m of S.blocks(sec).filter(m=>m.day===day)){const event=el('div','event'+(sec.status==='waitlisted'?' wait':''));event.style.top=`${(m.start-480)/6}%`;event.style.height=`${(m.end-m.start)/6}%`;event.append(el('strong','',sec.id),el('span','',`${S.fmt(m.start)}–${S.fmt(m.end)}`));event.title=`${sec.id} (${sec.status}) ${S.fmt(m.start)}–${S.fmt(m.end)}`;col.append(event)}}inner.append(col)}calendar.append(inner);$('schedule').append(calendar);
 data.results.forEach((r,i)=>{const b=el('button','alt');b.type='button';b.append(el('span','',`#${i+1} · ${r.sections.map(s=>s.id).join(' / ')}`),el('strong','',`${r.penalty.toFixed(1)} pts${i===selectedIndex?' ✓':''}`));b.addEventListener('click',()=>{selectedIndex=i;render()});$('options').append(b)});}
$('addBlock').addEventListener('click',addBlock);$('run').addEventListener('click',run);$('bestTab').addEventListener('click',()=>{mode='best';selectedIndex=0;render()});$('backupTab').addEventListener('click',()=>{mode='backup';selectedIndex=0;render()});run();
