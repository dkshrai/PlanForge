/* AI-assisted starter implementation. Exact search over section combinations. */
(function(root){
  'use strict';
  const DAY = ['Mon','Tue','Wed','Thu','Fri'];
  const clock = s => {
    if(typeof s!=='string'||!/^\d{1,2}:\d{2}$/.test(s)) throw new RangeError('Time must be in HH:MM format.');
    const [h,m]=s.split(':').map(Number);
    if(h>24||m>59||(h===24&&m!==0)) throw new RangeError('Time must be between 00:00 and 24:00.');
    return 60*h+m;
  };
  const fmt = n => `${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`;
  const overlap = (a,b) => a.day===b.day && a.start<b.end && b.start<a.end;
  const blocks = (section) => section.meetings.map(m=>{
    const start=clock(m.start),end=clock(m.end);
    if(!DAY.includes(m.day)||start>=end) throw new RangeError('Section meeting must have a valid weekday and start before end.');
    return {...m,start,end};
  });
  function score(sections, preferences){
    const times=sections.flatMap(blocks), byDay=DAY.map(day=>times.filter(x=>x.day===day).sort((a,b)=>a.start-b.start));
    const days=byDay.filter(a=>a.length).length;
    const gaps=byDay.reduce((sum,a)=>sum+a.reduce((g,x,i)=>g+(i?x.start-a[i-1].end:0),0),0);
    const early=times.reduce((total,x)=>total+Math.max(0,preferences.preferredStart-x.start),0);
    const waitlisted=sections.filter(x=>x.status==='waitlisted').length;
    const penalty=waitlisted*preferences.riskWeight+days*preferences.dayWeight+gaps/60*preferences.gapWeight+early/60*preferences.earlyWeight;
    return {penalty,waitlisted,days,gaps,early};
  }
  function solve(courses,preferences={},limit=5){
    const prefs={earliest:8*60,latest:18*60,preferredStart:10*60,riskWeight:14,dayWeight:3,gapWeight:1,earlyWeight:2,onlyOpen:false,blockedDays:[],blockedIntervals:[],...preferences};
    if(!Array.isArray(prefs.blockedIntervals)||prefs.blockedIntervals.some(b=>!b||!DAY.includes(b.day)||!Number.isInteger(b.start)||!Number.isInteger(b.end)||b.start<0||b.end>1440||b.start>=b.end)) throw new RangeError('Each personal time block must have a valid weekday and start before end.');
    const choices=courses.map(c=>({course:c,options:c.sections.filter(s=>s.status!=='closed'&&(!prefs.onlyOpen||s.status==='open')&&blocks(s).every(b=>b.start>=prefs.earliest&&b.end<=prefs.latest&&!prefs.blockedDays.includes(b.day)&&!prefs.blockedIntervals.some(personal=>overlap(b,personal))))})).sort((a,b)=>a.options.length-b.options.length||a.course.id.localeCompare(b.course.id));
    const results=[]; let visited=0, rejected=0, feasible=0;
    function search(i,chosen,occupied){
      if(i===choices.length){ feasible++; results.push({sections:[...chosen],...score(chosen,prefs)}); results.sort((a,b)=>a.penalty-b.penalty||a.waitlisted-b.waitlisted||a.sections.map(x=>x.id).join().localeCompare(b.sections.map(x=>x.id).join())); if(results.length>limit)results.pop(); return; }
      for(const section of choices[i].options){ visited++; const times=blocks(section); if(times.some((a,j)=>occupied.some(b=>overlap(a,b))||times.slice(0,j).some(b=>overlap(a,b)))){rejected++;continue;} search(i+1,[...chosen,section],[...occupied,...times]); }
    }
    if(choices.length)search(0,[],[]);
    return {results,visited,rejected,feasible,unavailable:choices.filter(c=>!c.options.length).map(x=>x.course.id)};
  }
  const api={DAY,clock,fmt,overlap,blocks,score,solve}; if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.PlanForge=api;
})(typeof globalThis==='object'?globalThis:this);
