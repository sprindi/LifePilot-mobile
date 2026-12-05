export const members=[
 {id:'soufiane',name:'Soufiane',initials:'SO',color:'#dee5ff',ink:'#314bd1',base:330,streak:1,history:[100,100,30,0,100]},
 {id:'lina',name:'Lina',initials:'LI',color:'#ffddd3',ink:'#a83d25',base:500,streak:5,history:[100,100,100,100,100]},
 {id:'yassine',name:'Yassine',initials:'YA',color:'#e0e9d2',ink:'#466331',base:430,streak:1,history:[100,100,100,30,100]},
 {id:'ines',name:'Inès',initials:'IN',color:'#eadffc',ink:'#77509c',base:350,streak:2,history:[100,30,20,100,100]},
 {id:'adam',name:'Adam',initials:'AD',color:'#d4eced',ink:'#327579',base:250,streak:0,history:[100,0,100,30,20]},
 {id:'nour',name:'Nour',initials:'NO',color:'#f7e9bc',ink:'#816519',base:250,streak:1,history:[0,100,20,30,100]}
];
export const videos=[
 {id:'0oLPmDgEqTI',title:'Que se passe-t-il quand on ouvre un site ?',author:'WhiteboardDoodles',duration:'10 min',kind:'browser',original:'What Happens When You Visit a Website?'},
 {id:'WvSVSbGo0wI',title:'HTTP et HTTPS : quelle différence ?',author:'ByteByteGo',duration:'7 min',kind:'secure',original:'HTTP vs HTTPS Explained'},
 {id:'kuliHlLk9wQ',title:'Observer les requêtes du navigateur',author:'Chrome for Developers',duration:'5 min',kind:'network',original:'Advanced Network Analysis with Chrome DevTools'}
];
export const emptyDay=()=>({watched:[],answer:'',submitted:false});
export function normalizeDay(input){return {watched:[...new Set((Array.isArray(input?.watched)?input.watched:[]).filter(id=>videos.some(v=>v.id===id)))],answer:typeof input?.answer==='string'?input.answer.slice(0,5000):'',submitted:input?.submitted===true};}
export function score(input){const day=normalizeDay(input);return day.watched.length*10+(day.submitted&&day.watched.length===3?70:0);}
export function complete(input){return score(input)===100;}
export function ranking(states,period='week'){
 return members.map(member=>({...member,points:(period==='week'?member.base:0)+score(states[member.id]),done:complete(states[member.id])})).sort((a,b)=>b.points-a.points||a.name.localeCompare(b.name,'fr'));
}
export function submit(input){const day=normalizeDay(input);if(day.watched.length!==3)throw Error('Regardez et validez les trois vidéos avant de rendre votre réponse.');if(day.answer.trim().length<80)throw Error('Développez un peu votre réponse : 80 caractères minimum.');return {...day,submitted:true};}
