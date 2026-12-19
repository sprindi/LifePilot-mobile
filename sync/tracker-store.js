import {readFile,writeFile,rename,mkdir} from '../browser-files.js';
import {join,dirname} from '../browser-files.js';
import {syncChineseMonth} from './chinese-month.js';
import {taskChange,validPlannedVideo,reminderTimestamp,deadlineState,chineseDayLimit,taskPart,scheduledTasks,timeRangeMinutes,canPlanTask,courseTasks} from './planner.js';
const validDate=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
export function allowedWrite(req,extra=process.env.DAILY_FEED_ALLOWED_ORIGINS||''){
 const origin=req.headers.origin,host=req.headers.host;
 if(!origin||!host)return false;
 const allowed=new Set(['http://'+host].filter(s=>/^http:\/\/(?:127\.0\.0\.1|localhost):\d+$/.test(s)));
 for(const item of extra.split(',').map(s=>s.trim()).filter(Boolean)){
  try{const u=new URL(item);if(u.protocol==='https:'&&u.origin===item&&u.host===host)allowed.add(item)}catch{}
 }
 return allowed.has(origin);
}

const text=(v,max=1200)=>typeof v==='string'&&v.length<=max;
function validateTraining(t){
 if(!t||!text(t.focus,160)||!text(t.location,160)||!text(t.notes,4000)||!Array.isArray(t.exercises)||t.exercises.length>30)throw Error('Invalid training plan');
 for(const e of t.exercises){if(!e||!text(e.id,100)||!text(e.name,240)||!e.name.trim()||!text(e.notes)||!text(e.rest,100)||!Array.isArray(e.sets)||e.sets.length>20)throw Error('Invalid exercise');for(const s of e.sets)if(!s||!text(s.id,100)||!text(s.reps,100)||!text(s.load,100)||!text(s.actual,200)||typeof s.done!=='boolean')throw Error('Invalid exercise set');}
}
function validateMeal(m){
 if(!m||!text(m.slot,80)||!text(m.time,5)||(m.time&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(m.time))||!text(m.prep,160)||!text(m.notes,4000)||!Array.isArray(m.items)||m.items.length>40)throw Error('Invalid meal plan');
 for(const i of m.items){if(!i||!text(i.id,100)||!text(i.name,240)||!i.name.trim()||!text(i.portion,200)||!text(i.actual,200)||typeof i.done!=='boolean')throw Error('Invalid meal item');for(const key of ['energy','protein'])if(i[key]!==''&&(!Number.isFinite(i[key])||i[key]<0||i[key]>20000))throw Error('Invalid entered nutrition value');}
}

export function createTrackerStore(file,{chineseCatalog}={}){
 let tail=Promise.resolve();
 async function read(){try{const s=JSON.parse(await readFile(file,'utf8'));if(!Array.isArray(s.tasks)||!s.settings)throw Error('Invalid tracker state');return {...s,schemaVersion:4}}catch(e){if(e.code==='ENOENT')return {version:1,schemaVersion:4,tasks:[],settings:{budget:120},settingsRevision:0};throw e}}
 async function apply(input){
  const s=await read();const before=input?.op==='chinese-rollover'?JSON.stringify(s):null;if(!input||typeof input!=='object')throw Error('Invalid task change');
  if(input.op==='delete'){
   const t=s.tasks.find(t=>t.id===input.id);if(!t){if(Object.hasOwn(s.deletedTasks||{},input.id))return s;throw Error('Task not found');}
   if(input.revision!==t.revision){const e=Error('This task changed elsewhere. Refresh before deleting.');e.status=409;throw e;}
   if(t.chineseDay){s.chineseSessions||={};s.chineseSessions[t.id]={id:t.id,date:t.chineseMonth+'-'+String(t.chineseDay).padStart(2,'0'),chineseDay:t.chineseDay,chineseMonth:t.chineseMonth,chineseVideoIds:t.chineseVideoIds,chineseWatched:t.chineseWatched,done:t.done,playlistOnly:true,revision:t.revision+1};}
   s.deletedTasks||={};s.deletedTasks[t.id]=new Date().toISOString();s.tasks=s.tasks.filter(x=>x.id!==t.id);
  }else if(input.op==='upsert'&&input.task?.playlistOnly){
   const t=input.task,old=s.chineseSessions?.[t.id];if(!old||input.revision!==old.revision||!Array.isArray(t.chineseWatched)||t.chineseWatched.some(id=>!old.chineseVideoIds.includes(id))||typeof t.done!=='boolean')throw Error('Invalid listening progress');
   if(chineseDayLimit(courseTasks(s),old.chineseMonth)<old.chineseDay&&t.chineseWatched.some(id=>!old.chineseWatched.includes(id)))throw Error('Complete the previous Chinese day first.');
   s.chineseSessions[t.id]={...old,chineseWatched:[...new Set(t.chineseWatched)],done:t.done,revision:old.revision+1};
  }else if(input.op==='chinese-rollover'||input.op==='chinese-schedule'){
   if(!chineseCatalog)throw Error('Chinese catalog unavailable');
   syncChineseMonth(s,chineseCatalog,{schedule:input.op==='chinese-schedule'?input.schedule:undefined});
   }else if(input.op==='reorder'){
   if(!validDate(input.date)||!['morning','afternoon','evening'].includes(input.part)||!Array.isArray(input.ids)||input.ids.length>10000||new Set(input.ids).size!==input.ids.length||!input.revisions)throw Error('Invalid task order');
   const group=scheduledTasks(s.tasks,input.date).filter(t=>!t.done&&taskPart(t)===input.part);
   if(group.length!==input.ids.length||group.some(t=>!input.ids.includes(t.id)||input.revisions[t.id]!==t.revision)){const e=Error('These tasks changed elsewhere. Refresh and try reordering again.');e.status=409;throw e;}
   const updatedAt=new Date().toISOString();for(const t of group){t.sortOrder=input.ids.indexOf(t.id);t.revision++;t.updatedAt=updatedAt;}
  }else if(input.op==='settings'){
   if(input.operationId&&s.settingsOperationId===input.operationId)return s;
   if(!Number.isInteger(input.budget)||input.budget<15||input.budget>720)throw Error('Choose 15–720 minutes');
   if(input.revision!==s.settingsRevision){const e=Error('The plan changed on another device. Please retry.');e.status=409;throw e}
   s.settings={budget:input.budget};s.settingsRevision++;s.settingsOperationId=typeof input.operationId==='string'?input.operationId.slice(0,100):'';
  }else if(input.op==='upsert'){
   const t=input.task;
   if(Object.hasOwn(s.deletedTasks||{},t?.id)){const e=Error('This task was deleted.');e.status=410;throw e;}
   if(!t||typeof t.id!=='string'||!/^[a-zA-Z0-9_-]{1,100}$/.test(t.id)||!validDate(t.date)||typeof t.title!=='string'||!t.title.trim()||t.title.length>240||typeof t.done!=='boolean'||typeof t.archived!=='boolean'||!Number.isFinite(t.minutes)||t.minutes<0||t.minutes>720)throw Error('Invalid task');
   if(t.template!==undefined&&typeof t.template!=='boolean')throw Error('Invalid saved task');
   if(t.sourceTemplate!==undefined&&(typeof t.sourceTemplate!=='string'||!/^[a-zA-Z0-9_-]{1,100}$/.test(t.sourceTemplate)))throw Error('Invalid saved task link');
   if(t.notes!==undefined&&(typeof t.notes!=='string'||t.notes.length>6000))throw Error('Notes must be 6000 characters or less');
   if(t.remindAt!==undefined&&t.remindAt!==''&&(t.template||typeof t.remindAt!=='string'||!/^\d{4}-\d{2}-\d{2}T([01]\d|2[0-3]):[0-5]\d$/.test(t.remindAt)||!validDate(t.remindAt.slice(0,10))||!Number.isFinite(reminderTimestamp(t))||(t.dueDate&&reminderTimestamp(t)>deadlineState(t).at)))throw Error('Choose a reminder at or before the deadline');
   for(const flag of ['idea','reminderOnly'])if(t[flag]!==undefined&&typeof t[flag]!=='boolean')throw Error('Invalid planner item');
   if(t.idea&&(!t.template||t.remindAt||t.routineSteps))throw Error('Ideas must stay unscheduled');
   if(t.routineSteps!==undefined&&(!t.template||!Array.isArray(t.routineSteps)||!t.routineSteps.length||t.routineSteps.length>50||t.routineSteps.some(step=>!step||!text(step.title,240)||!step.title.trim()||!Number.isFinite(step.minutes)||step.minutes<1||step.minutes>180)))throw Error('Choose 1–50 routine steps, each 1–180 minutes');
   if(t.repeatDays!==undefined&&(!t.reminderOnly||!t.remindAt||!Array.isArray(t.repeatDays)||!t.repeatDays.length||t.repeatDays.length>7||new Set(t.repeatDays).size!==t.repeatDays.length||t.repeatDays.some(d=>!Number.isInteger(d)||d<0||d>6)))throw Error('Choose valid repeat days');
   if(t.startTime!==undefined&&t.startTime!==''&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(t.startTime))throw Error('Choose a valid start time');
   if(t.endTime!==undefined&&t.endTime!==''&&timeRangeMinutes(t.startTime,t.endTime)===null)throw Error('Choose a valid From–To range on the same day (up to 12 hours).');
   if(t.notifyAtStart!==undefined&&(typeof t.notifyAtStart!=='boolean'||t.notifyAtStart&&!t.startTime))throw Error('Choose a start time for its reminder');
   if(t.sticker!==undefined&&!['','quran','chinese','engineering','ai','exams','personal','health','errands'].includes(t.sticker))throw Error('Choose a task design');
   if(t.stickerLabel!==undefined&&!text(t.stickerLabel,40))throw Error('Keep sticker labels within 40 characters');
   if(t.training!==undefined)validateTraining(t.training);
   if(t.meal!==undefined)validateMeal(t.meal);
   if(t.kind!==undefined&&!['task','training','meal','water'].includes(t.kind))throw Error('Invalid task category');
   if(t.group!==undefined&&!['discover','ai','agents','stack','film','cyber','systems','chinese','linux','sprindi'].includes(t.group))throw Error('Invalid learning area');
   if(t.savedPercent!==undefined&&(!Number.isFinite(t.savedPercent)||t.savedPercent<0||t.savedPercent>100))throw Error('Invalid video progress');
   if(t.kind==='water'&&(!Number.isInteger(t.count)||t.count<0||t.count>100||!Number.isInteger(t.target)||t.target<1||t.target>100||t.video||t.milestone))throw Error('Invalid water log');
   if(t.milestone!==undefined&&typeof t.milestone!=='boolean')throw Error('Invalid deadline type');
   if(t.milestone&&!t.dueDate)throw Error('A deadline needs a due date');
   if(t.part!==undefined&&!['morning','afternoon','evening'].includes(t.part))throw Error('Choose a valid day section');
   if(t.dueDate!==undefined&&t.dueDate!==''&&!validDate(t.dueDate))throw Error('Invalid deadline date');
   if(t.dueTime!==undefined&&t.dueTime!==''&&(!t.dueDate||!/^([01]\d|2[0-3]):[0-5]\d$/.test(t.dueTime)))throw Error('Invalid deadline time');
   if(t.video&&!validPlannedVideo(t.video,t.group))throw Error('Invalid linked video');
   const previous=s.tasks.find(x=>x.id===t.id);
   if(!canPlanTask(s.tasks,t)){const e=Error('Four tasks is the daily limit. Delete or move a task before adding another.');e.status=422;throw e;}
   if(t.chineseDay!==undefined&&(!previous?.chineseDay||t.chineseDay!==previous.chineseDay||t.chineseMonth!==previous.chineseMonth||!Array.isArray(t.chineseWatched)||t.chineseWatched.some(id=>!previous.chineseVideoIds.includes(id))))throw Error('Invalid Chinese session');
   if(t.kind==='water'&&!t.template&&!t.archived&&s.tasks.some(x=>x.id!==t.id&&x.kind==='water'&&!x.template&&!x.archived&&x.date===t.date)){const e=Error('Water is already planned for that day.');e.status=409;throw e;}
   if(previous&&input.operationId&&previous.operationId===input.operationId)return s;
   const duplicate=t.video&&!t.template&&!t.archived&&s.tasks.find(x=>x.id!==t.id&&!x.template&&!x.archived&&x.date===t.date&&x.video?.id===t.video.id);
   if(duplicate&&!previous)return s;
   if(duplicate){const e=Error('This video is already planned for that day. Keep the PC version or choose a different day.');e.status=409;throw e}
   if((previous?.revision||0)!==input.revision){const e=Error('This task changed on another device. Reload it before editing.');e.status=409;throw e}
   if(!previous&&s.tasks.length>=10000)throw Error('Task storage is full. Export or archive older plans.');
   const clean={id:t.id,date:t.date,title:t.title.trim(),minutes:t.minutes,done:t.done,archived:t.archived,revision:(previous?.revision||0)+1,updatedAt:new Date().toISOString(),operationId:typeof input.operationId==='string'?input.operationId.slice(0,100):''};
   if(t.template!==undefined)clean.template=t.template;
   if(t.sourceTemplate)clean.sourceTemplate=t.sourceTemplate;
   if(t.notes)clean.notes=t.notes;
   for(const key of ['idea','reminderOnly','routineSteps','repeatDays','startTime','endTime','notifyAtStart','sticker','stickerLabel'])if(t[key]!==undefined)clean[key]=structuredClone(t[key]);
   if(t.remindAt)clean.remindAt=t.remindAt;
   if(t.training)clean.training=structuredClone(t.training);
   if(t.meal)clean.meal=structuredClone(t.meal);
   if(t.kind!==undefined)clean.kind=t.kind;
   if(t.kind==='water'){clean.count=t.count;clean.target=t.target;clean.done=!t.template&&t.count>=t.target;}
   if(t.savedPercent!==undefined)clean.savedPercent=t.savedPercent;
   if(t.part!==undefined)clean.part=t.part;
   if(t.group)clean.group=t.group;
   if(t.milestone!==undefined)clean.milestone=t.milestone;
   if(t.dueDate){clean.dueDate=t.dueDate;if(t.dueTime)clean.dueTime=t.dueTime;}
   if(validDate(t.deferredFrom))clean.deferredFrom=t.deferredFrom;
   if(t.video){clean.group=t.group;clean.video={id:t.video.id,title:t.video.title,creator:String(t.video.creator||'').slice(0,200),duration:Number.isFinite(t.video.duration)&&t.video.duration>0?t.video.duration:0,...(t.video.url?{url:t.video.url}:{}),...(t.video.source==='youtube-search'?{source:'youtube-search',youtubeFetchedAt:typeof t.video.youtubeFetchedAt==='string'?t.video.youtubeFetchedAt.slice(0,40):''}:{})}}
   if(previous?.chineseDay){for(const key of ['chineseDay','chineseMonth','chineseVideoIds'])clean[key]=structuredClone(previous[key]);clean.chineseWatched=[...new Set(t.chineseWatched||previous.chineseWatched||[])];if(clean.chineseWatched.length===clean.chineseVideoIds.length&&t.done===previous.done)clean.done=true;}
   if(previous?.chineseDay&&chineseDayLimit(courseTasks(s),previous.chineseMonth)<previous.chineseDay&&((!previous.done&&clean.done)||clean.chineseWatched.some(id=>!previous.chineseWatched.includes(id)))){const e=Error('Complete the previous Chinese day before starting this one.');e.status=422;throw e;}
   if(previous?.sortOrder!==undefined&&previous.date===clean.date&&taskPart(previous)===taskPart(clean))clean.sortOrder=previous.sortOrder;
   if(clean.endTime)clean.minutes=timeRangeMinutes(clean.startTime,clean.endTime);
   const persisted=taskChange(clean,previous);
   const index=s.tasks.findIndex(x=>x.id===clean.id);if(index<0)s.tasks.push(persisted);else s.tasks[index]=persisted;
  }else throw Error('Unknown task change');
  if(before&&JSON.stringify(s)===before)return s;
  await mkdir(dirname(file),{recursive:true});const tmp=file+'.tmp';await writeFile(tmp,JSON.stringify(s,null,2)+'\n',{mode:0o600});await rename(tmp,file);return s;
 }
 async function replaceSnapshot(value){if(!value||!Array.isArray(value.tasks)||value.schemaVersion!==4||!value.settings)throw Error('Invalid synchronized plan');const job=tail.then(async()=>{await mkdir(dirname(file),{recursive:true});await writeFile(file+'.tmp',JSON.stringify(value,null,2)+'\n',{mode:0o600});await rename(file+'.tmp',file);return value});tail=job.catch(()=>{});return job}
 return {replaceSnapshot,snapshot:async()=>{await tail;return read()},ensureChineseMonth:()=>{const job=tail.then(()=>apply({op:'chinese-rollover'}));tail=job.catch(()=>{});return job},mutate:input=>{const job=tail.then(()=>apply(input));tail=job.catch(()=>{});return job}};
}
