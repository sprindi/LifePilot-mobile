import courses from './courses.js?v=playback-tracking-1';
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
export const emptyDay=()=>({watched:[],videoProgress:{},answer:'',submitted:false,bonusWatchedId:''});
const lessonVideos=lesson=>[...(lesson?.videos||[]),...(lesson?.bonusVideo?[lesson.bonusVideo]:[])];
function normalizedProgress(input,lesson){
 const result={};
 for(const video of lessonVideos(lesson)){
  const raw=input?.videoProgress?.[video.id];if(!raw)continue;
  const fallback=video.durationSeconds,duration=Number.isFinite(raw.duration)&&Math.abs(raw.duration-fallback)<=Math.max(10,fallback*0.1)?raw.duration:fallback;
  const pairs=Array.isArray(raw.intervals)?raw.intervals.slice(0,5000).filter(x=>Array.isArray(x)&&Number.isFinite(x[0])&&Number.isFinite(x[1])&&x[1]>x[0]).map(x=>[Math.max(0,Math.min(duration,x[0])),Math.max(0,Math.min(duration,x[1]))]).filter(x=>x[1]>x[0]).sort((a,b)=>a[0]-b[0]):[];
  const intervals=[];for(const pair of pairs){const last=intervals.at(-1);if(last&&pair[0]<=last[1]+0.04)last[1]=Math.max(last[1],pair[1]);else intervals.push(pair);}
  const seconds=intervals.reduce((sum,[start,end])=>sum+end-start,0);
  if(seconds>0)result[video.id]={duration,intervals,seconds};
 }
 return result;
}
export function normalizeDay(input,lesson){
 const allowed=lesson?.videos||[],videoProgress=normalizedProgress(input,lesson),watched=new Set((Array.isArray(input?.watched)?input.watched:[]).filter(id=>allowed.some(v=>v.id===id)));
 for(const video of allowed){const progress=videoProgress[video.id];if(progress&&progress.seconds/progress.duration>=0.9)watched.add(video.id);}
 const bonus=lesson?.bonusVideo,bonusProgress=bonus&&videoProgress[bonus.id],bonusWatchedId=bonus&&(input?.bonusWatchedId===bonus.id||bonusProgress&&bonusProgress.seconds/bonusProgress.duration>=0.9)?bonus.id:'';
 const answer=typeof input?.answer==='string'?input.answer.slice(0,5000):'';
 return {watched:[...watched],videoProgress,answer,submitted:false,bonusWatchedId};
}
export const videoProgressPercent=(input,videoId,lesson)=>{const day=normalizeDay(input,lesson),p=day.videoProgress[videoId];if(p)return Math.min(100,p.seconds/p.duration*100);return day.watched.includes(videoId)||day.bonusWatchedId===videoId?100:0;};
export function recordPlaybackInterval(input,videoId,start,end,duration,profile,date,nowDate){
 if(date!==nowDate)throw Error('DAY_CLOSED');const {lesson}=programFor(profile,date),video=lessonVideos(lesson).find(v=>v.id===videoId);
 if(!video)throw Error('VIDEO_NOT_TODAY');if(![start,end,duration].every(Number.isFinite)||start<0||end<=start||end-start>2.5||duration<5)throw Error('INVALID_PLAYBACK_INTERVAL');
 const day=normalizeDay(input,lesson),old=day.videoProgress[videoId];
 const intervals=[...(old?.intervals||[]),[start,end]],metadataDuration=video.durationSeconds,safeDuration=Math.abs(duration-metadataDuration)<=Math.max(10,metadataDuration*0.1)?duration:metadataDuration;
 return normalizeDay({...day,videoProgress:{...day.videoProgress,[videoId]:{duration:safeDuration,intervals}}},lesson);
}
export function coreScore(input,lesson){return normalizeDay(input,lesson).watched.length*10;}
export const bonusScore=(input,lesson)=>normalizeDay(input,lesson).bonusWatchedId?20:0;
export const score=(input,lesson)=>coreScore(input,lesson)+bonusScore(input,lesson);
export const complete=(input,lesson)=>coreScore(input,lesson)===30;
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
  return {...profile,points,actions:record.watched.length};
 }).sort((a,b)=>b.points-a.points||a.displayName.localeCompare(b.displayName));
}
