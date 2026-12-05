import courses from './courses.js?v=a2-bonus-1';
export const SCHEDULE_ZONE='Asia/Shanghai';
export const seeds=[
 {id:'lina',displayName:'Lina',username:'Lina',uiLanguage:'fr',learningLanguage:'fr',level:'A1',nativeLanguage:'',bio:'',color:'#ffddd3',ink:'#a83d25'},
 {id:'leo',displayName:'Leo',username:'Leo',uiLanguage:'en',learningLanguage:'en',courseId:courses.en.id,level:'A1',nativeLanguage:'',bio:'',color:'#dee5ff',ink:'#314bd1'}
];
export const currentDate=(now=new Date())=>new Intl.DateTimeFormat('en-CA',{timeZone:SCHEDULE_ZONE,year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
export const shiftDate=(date,n)=>{const d=new Date(date+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);};
const distance=(a,b)=>Math.round((Date.parse(a+'T00:00:00Z')-Date.parse(b+'T00:00:00Z'))/86400000);
export function programFor(profile,date){
 const course=courses[profile.learningLanguage];
 if(!profile.startedOn)return {course,index:0,notStarted:true,finished:false,lesson:null};
 const index=distance(date,profile.startedOn);
 return {course,index,notStarted:index<0,finished:index>=course.days.length,lesson:index>=0&&index<course.days.length?course.days[index]:null};
}
export const emptyDay=()=>({watched:[],answer:'',submitted:false,bonusWatchedId:''});
export function normalizeDay(input,lesson){const allowed=lesson?.videos||[],watched=[...new Set((Array.isArray(input?.watched)?input.watched:[]).filter(id=>allowed.some(v=>v.id===id)))],answer=typeof input?.answer==='string'?input.answer.slice(0,5000):'';return {watched,answer,bonusWatchedId:lesson?.bonusVideo&&input?.bonusWatchedId===lesson.bonusVideo.id?input.bonusWatchedId:'',submitted:input?.submitted===true&&watched.length===3&&answer.trim().length>=(lesson?.minCharacters||40)};}
export function coreScore(input,lesson){const day=normalizeDay(input,lesson);return day.watched.length*10+(day.submitted&&day.watched.length===3?70:0);}
export const bonusScore=(input,lesson)=>normalizeDay(input,lesson).bonusWatchedId?20:0;
export const score=(input,lesson)=>coreScore(input,lesson)+bonusScore(input,lesson);
export const complete=(input,lesson)=>coreScore(input,lesson)===100;
export function validateBonusVideo(input,videoId,profile,date,nowDate){
 if(date!==nowDate)throw Error('DAY_CLOSED');const {lesson}=programFor(profile,date);
 if(!lesson?.bonusVideo||lesson.bonusVideo.id!==videoId)throw Error('VIDEO_NOT_TODAY');
 return {...normalizeDay(input,lesson),bonusWatchedId:videoId};
}
export function validateVideo(input,videoId,profile,date,nowDate){
 if(date!==nowDate)throw Error('DAY_CLOSED');const {lesson}=programFor(profile,date);
 if(!lesson||!lesson.videos.some(v=>v.id===videoId))throw Error('VIDEO_NOT_TODAY');
 const day=normalizeDay(input,lesson);return {...day,watched:[...new Set([...day.watched,videoId])]};
}
export function submit(input,profile,date,nowDate){
 if(date!==nowDate)throw Error('DAY_CLOSED');const {lesson}=programFor(profile,date);if(!lesson)throw Error('NO_LESSON');
 const day=normalizeDay(input,lesson);if(day.watched.length!==3)throw Error('WATCH_THREE');
 if(day.answer.trim().length<lesson.minCharacters)throw Error('ANSWER_LENGTH');
 return {...day,submitted:true};
}
export function historyFor(state,profile,date){
 if(!profile.startedOn||distance(date,profile.startedOn)<0)return [];
 const count=Math.min(distance(date,profile.startedOn)+1,courses[profile.learningLanguage].days.length);
 return Array.from({length:count},(_,i)=>{const on=shiftDate(profile.startedOn,i),lesson=programFor(profile,on).lesson,record=state.days[on]?.[profile.id];return {date:on,score:score(record,lesson),complete:complete(record,lesson),bonusPoints:bonusScore(record,lesson),record:normalizeDay(record,lesson),lesson,closed:on<date};});
}
export function weekStart(date){const d=new Date(date+'T12:00Z');return shiftDate(date,-((d.getUTCDay()+6)%7));}
export function ranking(state,date,period='week'){
 const start=weekStart(date);
 return Object.values(state.profiles).map(profile=>{
  const lesson=programFor(profile,date).lesson,record=normalizeDay(state.days[date]?.[profile.id],lesson);
  const points=period==='day'?score(record,lesson):historyFor(state,profile,date).filter(d=>d.date>=start).reduce((sum,d)=>sum+d.score,0);
  return {...profile,points,actions:record.watched.length+(record.submitted&&record.watched.length===3?1:0)};
 }).sort((a,b)=>b.points-a.points||a.displayName.localeCompare(b.displayName));
}
