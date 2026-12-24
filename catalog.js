// Fictional, illustrative course catalog. Not live enrollment data.
const sampleCatalog=[
 {id:'CS 201',name:'Algorithms and Data Structures',sections:[
  {id:'CS201-A01',status:'waitlisted',meetings:[{day:'Mon',start:'10:00',end:'11:15'},{day:'Wed',start:'10:00',end:'11:15'}]},
  {id:'CS201-A02',status:'open',meetings:[{day:'Tue',start:'13:00',end:'14:15'},{day:'Thu',start:'13:00',end:'14:15'}]},
  {id:'CS201-A03',status:'open',meetings:[{day:'Mon',start:'08:30',end:'09:45'},{day:'Wed',start:'08:30',end:'09:45'}]}]},
 {id:'CS 220',name:'Systems Programming',sections:[
  {id:'CS220-A01',status:'open',meetings:[{day:'Mon',start:'11:30',end:'12:45'},{day:'Wed',start:'11:30',end:'12:45'},{day:'Fri',start:'11:30',end:'12:20'}]},
  {id:'CS220-A02',status:'open',meetings:[{day:'Tue',start:'14:30',end:'15:45'},{day:'Thu',start:'14:30',end:'15:45'},{day:'Fri',start:'13:00',end:'13:50'}]}]},
 {id:'STAT 230',name:'Probability and Inference',sections:[
  {id:'STAT230-A01',status:'open',meetings:[{day:'Mon',start:'13:00',end:'14:15'},{day:'Wed',start:'13:00',end:'14:15'}]},
  {id:'STAT230-A02',status:'waitlisted',meetings:[{day:'Tue',start:'10:00',end:'11:15'},{day:'Thu',start:'10:00',end:'11:15'}]},
  {id:'STAT230-A03',status:'open',meetings:[{day:'Tue',start:'11:30',end:'12:45'},{day:'Thu',start:'11:30',end:'12:45'}]}]},
 {id:'MATH 210',name:'Linear Algebra II',sections:[
  {id:'MATH210-A01',status:'open',meetings:[{day:'Mon',start:'14:30',end:'15:45'},{day:'Wed',start:'14:30',end:'15:45'}]},
  {id:'MATH210-A02',status:'open',meetings:[{day:'Tue',start:'10:00',end:'11:15'},{day:'Thu',start:'10:00',end:'11:15'}]}]},
 {id:'ECON 210',name:'Intermediate Economics',sections:[
  {id:'ECON210-A01',status:'open',meetings:[{day:'Mon',start:'10:00',end:'11:15'},{day:'Wed',start:'10:00',end:'11:15'}]},
  {id:'ECON210-A02',status:'open',meetings:[{day:'Tue',start:'15:00',end:'16:15'},{day:'Thu',start:'15:00',end:'16:15'}]}]},
 {id:'DATA 200',name:'Applied Data Science',sections:[
  {id:'DATA200-A01',status:'open',meetings:[{day:'Tue',start:'08:30',end:'09:45'},{day:'Thu',start:'08:30',end:'09:45'}]},
  {id:'DATA200-A02',status:'waitlisted',meetings:[{day:'Mon',start:'15:00',end:'16:15'},{day:'Wed',start:'15:00',end:'16:15'}]}]}
];
