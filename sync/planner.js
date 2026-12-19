export function localDay(now=new Date()){
 return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
}
export function nextDay(day){const date=new Date(day+'T12:00:00Z');date.setUTCDate(date.getUTCDate()+1);return date.toISOString().slice(0,10)}
export const DAY_PARTS=[
 {id:'morning',name:'Morning',start:'7 AM',end:'12 PM',minutes:300,color:'#e8c99c',number:'01'},
 {id:'afternoon',name:'Afternoon',start:'12 PM',end:'6 PM',minutes:360,color:'#99d5c8',number:'02'},
 {id:'evening',name:'Evening',start:'6 PM',end:'9 PM',minutes:180,color:'#bcb8ef',number:'03'}
];
export function currentPart(now=new Date()){const hour=Number(new Intl.DateTimeFormat('en',{timeZone:'Asia/Shanghai',hour:'numeric',hourCycle:'h23'}).format(now));return hour>=7&&hour<12?'morning':hour>=12&&hour<18?'afternoon':hour>=18&&hour<21?'evening':null}
export function taskPart(task){if(/^([01]\d|2[0-3]):[0-5]\d$/.test(task.startTime||'')){const h=Number(task.startTime.slice(0,2));return h<12?'morning':h<18?'afternoon':'evening'}return DAY_PARTS.some(p=>p.id===task.part)?task.part:task.group==='chinese'?'evening':task.group&&task.group!=='systems'?'afternoon':'morning'}
export function deadlineState(task,now=new Date()){
 if(!task.dueDate)return null;
 const at=Date.parse(task.dueDate+'T'+(task.dueTime?task.dueTime+':00':'23:59:59.999')+'+08:00');if(!Number.isFinite(at))return null;
 const day=localDay(now),overdue=now.getTime()>at;
 const dateLabel=task.dueDate===day?'Today':task.dueDate===nextDay(day)?'Tomorrow':new Intl.DateTimeFormat('en',{timeZone:'Asia/Shanghai',month:'short',day:'numeric',...(task.dueDate.slice(0,4)!==day.slice(0,4)?{year:'numeric'}:{})}).format(new Date(at));
 const time=task.dueTime?new Intl.DateTimeFormat('en',{timeZone:'Asia/Shanghai',hour:'numeric',minute:'2-digit',hour12:true}).format(new Date(at)):'';
 return {at,tone:overdue?'overdue':task.dueDate===day?'today':'upcoming',label:(overdue?'Overdue · ':'')+dateLabel+(time?' · '+time:'')};
}
// Day records never borrow a completion from another date or a global watched flag.
export function scheduledTasks(tasks,date){return tasks.filter(t=>t.date===date&&!t.archived&&!t.milestone&&!t.template&&!t.reminderOnly&&!t.playlistOnly)}
export function shiftDay(day,amount){const d=new Date(day+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+amount);return d.toISOString().slice(0,10)}
export function taskComplete(task){return task.kind==='water'?task.count>=task.target:!!task.done}
export function taskChange(task,previous,now=new Date()){
 const changed={...task,history:[...(previous?.history||[])]};
 if(previous&&!previous.template&&!task.template&&previous.date!==task.date)changed.history.push({date:previous.date,part:taskPart(previous),title:previous.title,done:taskComplete(previous),minutes:previous.minutes,kind:previous.kind||'task',percent:previous.savedPercent||0,outcome:'moved',to:task.date,at:now.toISOString()});
 if(task.done&&!previous?.done)changed.completedAt=now.toISOString();else if(task.done&&previous?.completedAt)changed.completedAt=previous.completedAt;else delete changed.completedAt;
 return changed;
}
export function dayReview(tasks,date){
 const scheduled=scheduledTasks(tasks,date),done=scheduled.filter(taskComplete).length;
 const departures=tasks.filter(t=>!t.template&&t.date!==date).flatMap(t=>(t.history||[]).filter(h=>h.date===date).slice(-1).map(h=>({...h,id:t.id})));
 const removed=tasks.filter(t=>t.date===date&&t.archived&&!t.milestone&&!t.template);
 return {tasks:scheduled,done,count:scheduled.length,percent:scheduled.length?Math.round(done/scheduled.length*100):null,departures,removed,water:scheduled.filter(t=>t.kind==='water').reduce((n,t)=>n+t.count,0),training:scheduled.filter(t=>t.kind==='training'&&taskComplete(t)).length,meals:scheduled.filter(t=>t.kind==='meal'&&taskComplete(t)).length};
}
export function remainingVideo(video,progress={},watched={}){
 const p=progress[video.id]||{},duration=Number(p.duration)||Number(video.duration)||0;
 const position=Math.max(0,Number(p.position)||0);
 return {done:!!watched[video.id],seconds:watched[video.id]?0:Math.max(0,duration-position),known:duration>0,percent:watched[video.id]?100:duration?Math.min(99,Math.floor(position/duration*100)):0};
}
export function planSummary(tasks,progress,watched){
 let remaining=0,unknown=0,done=0,total=0;
 for(const t of tasks){const r=t.video?remainingVideo(t.video,progress,t.done?{...watched,[t.video.id]:true}:watched):{done:t.done,seconds:t.done?0:t.minutes*60,known:true};total+=t.video?(Number(progress[t.video.id]?.duration)||Number(t.video.duration)||t.minutes*60):t.minutes*60;if(r.done)done++;else {remaining+=r.known?r.seconds:t.minutes*60;if(!r.known)unknown++}}
 return {remaining:Math.ceil(remaining/60),total:Math.ceil(total/60),unknown,done,count:tasks.length};
}
export function candidatePlan(model,chineseDay,watched,progress){
 const picks=[];const add=(group,videos)=>{for(const video of videos||[])if(video?.id&&/^[\w-]{11}$/.test(video.id)&&!picks.some(p=>p.video.id===video.id))picks.push({group,video})};
 add('ai',model.aiRss?.videos||model.daily?.ai);
 add('chinese',model.chineseWeek?.days.find(d=>d.day===chineseDay)?.videos?.slice(0,3));
 const c=model.systemsLibrary?.collections?.find(c=>c.id==='architecture');const core=c?.learningSequence?.filter(s=>!s.optional)||[];
 const next=core.find(s=>!watched[s.videoId]&&progress[s.videoId]?.position>0)||core.find(s=>!watched[s.videoId]);
 if(next)add('systems',model.systemsLibrary.videos.filter(v=>v.id===next.videoId));return picks;
}
export function validPlannedVideo(video,group){
 if(!video||typeof video.title!=='string'||video.title.length>300||!['discover','ai','agents','stack','film','cyber','systems','chinese','linux','sprindi'].includes(group))return false;
 if(!video.url)return /^[\w-]{11}$/.test(video.id||'');
 if(typeof video.id!=='string'||!video.id.startsWith(group+'/'))return false;
 const file=video.id.slice(group.length+1);return file.length>0&&file.length<=240&&!/[\\/\x00-\x1f]/.test(file)&&/\.(mp4|webm|m4v)$/i.test(file)&&video.url==='/media/'+group+'/'+encodeURIComponent(file);
}
export function playlistCatalog(model={}){
 const result=[],seen=new Set();const add=(group,videos)=>{for(const video of videos||[]){const key=group+':'+video?.id;if(['ai','stack','film','cyber','systems','chinese'].includes(group)&&!seen.has(key)&&validPlannedVideo(video,group)&&!(group==='ai'&&model.aiRss?.banned?.some(b=>b.id===video.id))){seen.add(key);result.push({group,video});}}};
 for(const group of ['discover','ai','agents','stack','film','cyber','systems','chinese','linux','sprindi'])add(group,Array.isArray(model.daily?.[group])?model.daily[group]:[]);
 add('ai',[...(model.aiRss?.videos||[]),...(model.aiRss?.queue||[]),...(model.aiRss?.finished||[])].filter(v=>!model.aiRss?.banned?.some(b=>b.id===v.id)));
 for(const [group,key] of [['agents','agents'],['stack','stack'],['film','film'],['cyber','cyber'],['systems','systems']])add(group,[...(model[key]?.videos||[]),...(model[key]?.queue||[])]);
 for(const day of model.chineseWeek?.days||[])add('chinese',day.videos);
 add('systems',model.systemsLibrary?.videos);for(const group of model.sprindi?.groups||[])add('sprindi',group.videos);
 for(const video of model.local||[])add(video.group,[video]);return result;
}
export function defaultTaskReminder(dueDate,dueTime,now=new Date()){
 if(!dueDate)return '';const due=deadlineState({dueDate,dueTime},now);if(!due)return '';
 let at=dueTime?due.at-15*60000:Date.parse(dueDate+'T09:00:00+08:00');if(at<now.getTime())at=due.at>=now.getTime()?Math.min(due.at,now.getTime()+15*60000):due.at;
 return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(at)).replace(' ','T');
}
export function learningVideoTasks(tasks,videos,{date,group,part,source=''},makeId=()=>crypto.randomUUID()){
 if(!['chinese','systems','stack','film','cyber','ai'].includes(group))return [];
 const planned=new Set(tasks.filter(t=>!t.template&&!t.archived&&t.date===date&&t.video).map(t=>t.video.id));
 return (videos||[]).flatMap(video=>{
  if(!validPlannedVideo(video,group)||planned.has(video.id))return [];
  planned.add(video.id);
  return [{id:makeId(),title:video.displayTitle||video.title,date,part:part|| (group==='chinese'?'evening':'morning'),kind:'task',group,sticker:group==='chinese'?'chinese':group==='ai'?'ai':'engineering',video:{...video,group},notes:source,minutes:Math.min(720,Math.max(1,Math.ceil(Number(video.duration)/60)||15)),done:false,archived:false}];
 });
}
export function reminderKey(task){return task.id+':'+task.remindAt}
export function reminderTimestamp(task){return task.remindAt?Date.parse(task.remindAt+':00+08:00'):NaN}
export function dueTaskReminders(tasks,now=new Date()){
 const day=localDay(now),weekday=new Date(day+'T12:00:00Z').getUTCDay();
 return tasks.filter(t=>!t.template&&!t.archived&&!taskComplete(t)).flatMap(t=>{
  const events=[];
  if(t.remindAt){if(!t.repeatDays?.length)events.push(t);else if(t.repeatDays.includes(weekday)&&day>=t.remindAt.slice(0,10))events.push({...t,remindAt:day+'T'+t.remindAt.slice(11)});}
  if(t.notifyAtStart&&t.startTime&&!t.reminderOnly)events.push({...t,remindAt:t.date+'T'+t.startTime});
  return events;
 }).filter(t=>Number.isFinite(reminderTimestamp(t))&&reminderTimestamp(t)<=now.getTime()&&now.getTime()-reminderTimestamp(t)<86400000).sort((a,b)=>reminderTimestamp(a)-reminderTimestamp(b));
}
export function taskTimeSummary(tasks,budget=120){
 const planned=tasks.reduce((n,t)=>n+t.minutes,0),timed=tasks.filter(t=>t.startTime).map(t=>{const [h,m]=t.startTime.split(':').map(Number);return {id:t.id,start:h*60+m,end:h*60+m+t.minutes};}).sort((a,b)=>a.start-b.start);
 const conflicts=new Set();for(let i=0;i<timed.length;i++)for(let j=i+1;j<timed.length&&timed[j].start<timed[i].end;j++){conflicts.add(timed[i].id);conflicts.add(timed[j].id);}
 return {planned,free:Math.max(0,budget-planned),over:Math.max(0,planned-budget),conflicts:[...conflicts],untimed:tasks.filter(t=>!t.startTime).length};
}

export function reusableTask(task,id=crypto.randomUUID()){
 const copy=structuredClone(task);for(const key of ['revision','operationId','updatedAt','completedAt','dueDate','dueTime','remindAt','history','savedPercent','deferredFrom','sourceTemplate'])delete copy[key];
 copy.id=id;copy.template=true;copy.done=false;copy.archived=false;copy.milestone=false;
 if(copy.kind==='water')copy.count=0;
 if(copy.training)for(const exercise of copy.training.exercises||[])for(const set of exercise.sets||[]){set.done=false;set.actual='';}
 if(copy.meal)for(const food of copy.meal.items||[]){food.done=false;food.actual='';}
 return copy;
}
export function instantiateTask(template,date,part=taskPart(template),id=crypto.randomUUID()){
 const copy=reusableTask(template,id);copy.template=false;copy.date=date;copy.part=part;copy.sourceTemplate=template.id;return copy;
}
export function trainingSummary(task){const exercises=task.training?.exercises||[],sets=exercises.flatMap(e=>e.sets||[]);return {exercises:exercises.length,sets:sets.length,done:sets.filter(s=>s.done).length}}
export function mealSummary(task){const items=task.meal?.items||[];return {items:items.length,eaten:items.filter(i=>i.done).length,energy:items.reduce((n,i)=>n+(Number(i.energy)||0),0),protein:items.reduce((n,i)=>n+(Number(i.protein)||0),0),energyKnown:items.filter(i=>i.energy!==''&&i.energy!==undefined).length,proteinKnown:items.filter(i=>i.protein!==''&&i.protein!==undefined).length}}
export function createTaskClient({read,write,onChange}){
 let state=read('planner-state');if(!Array.isArray(state.tasks))state={tasks:[],settings:{budget:120},settingsRevision:0};
 let pending=read('planner-pending');if(!Array.isArray(pending))pending=[];
 let running=false,status='Connecting plan…',conflict=false;
 const publish=()=>{write('planner-state',state);write('planner-pending',pending);onChange?.()};
 function merge(remote){const settings=state.settings,settingsRevision=state.settingsRevision;const localIds=new Set(pending.map(x=>x.task?.id));state={...remote,tasks:[...remote.tasks.filter(t=>!localIds.has(t.id)),...state.tasks.filter(t=>localIds.has(t.id))]};if(pending.some(op=>op.op==='settings')){state.settings=settings;state.settingsRevision=settingsRevision;}}
 async function sync(){
  if(running)return;running=true;let success=false;
  try{
   const preflight=await fetch('/api/tasks',{cache:'no-store',signal:AbortSignal.timeout(10000)});if(!preflight.ok)throw Error();const initial=await preflight.json();
   if((initial.schemaVersion||1)<4&&pending.some(op=>op.task)){status='Saved on this device · restart the server to sync your updated planner';publish();return;}
   merge(initial);
   const blocked=new Set();
   for(const op of [...pending]){
    const key=op.task?.id||'settings';if(blocked.has(key))continue;
    const response=await fetch('/api/tasks',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(op),signal:AbortSignal.timeout(10000)});
    if(!response.ok){if(response.status===410){pending=pending.filter(p=>p.task?.id!==op.task?.id);state.tasks=state.tasks.filter(t=>t.id!==op.task?.id);continue;}if(response.status===409){blocked.add(key);conflict=true;status='A task changed elsewhere. Your edit is kept on this device; review it before retrying.';publish();continue}throw Error(await response.text()||'Tasks could not sync')}
    const remote=await response.json();pending=pending.filter(p=>p.operationId!==op.operationId);merge(remote);
   }
   const response=await fetch('/api/tasks',{cache:'no-store',signal:AbortSignal.timeout(10000)});if(!response.ok)throw Error();merge(await response.json());conflict=blocked.size>0;status=conflict?'Other changes saved · a task has competing edits to review.':'Plan saved on your PC';success=!conflict;
  }catch(error){status='Saved on this device · waiting to sync with your PC'+(error.message&&error.message!=='Failed to fetch'?' · '+error.message:'');}finally{running=false;publish();if(success&&pending.length)queueMicrotask(sync)}
 }
 function save(task){if(!canPlanTask(state.tasks,task)){status='Four tasks is the daily limit. Delete or move a task first.';publish();return false;}const previous=state.tasks.find(t=>t.id===task.id)||state.chineseSessions?.[task.id],revision=previous?.revision||0;task=taskChange(task,previous);const op={op:'upsert',task:{...task,history:undefined,revision:undefined},revision,operationId:crypto.randomUUID()};const old=pending.findLast(p=>p.task?.id===task.id);if(old&&!running&&old.task.date===task.date&&old.task.done===task.done&&old.task.archived===task.archived){op.revision=old.revision;pending=pending.filter(p=>p.operationId!==old.operationId)}state.tasks=state.tasks.filter(t=>t.id!==task.id);state.tasks.push({...task,revision:op.revision+1});pending.push(op);status='Saving plan…';publish();void sync();}
 async function budget(value){if(!Number.isInteger(value)||value<15||value>720)throw Error('Choose 15–720 minutes');let revision=state.settingsRevision;const previous=pending.find(op=>op.op==='settings');if(previous&&!running){revision=previous.revision;pending=pending.filter(op=>op.op!=='settings')}pending.push({op:'settings',budget:value,revision,operationId:crypto.randomUUID()});state.settings={budget:value};state.settingsRevision=revision+1;status='Saving plan…';publish();void sync();}

 async function resolve(strategy){const r=await fetch('/api/tasks',{cache:'no-store'});if(!r.ok)throw Error('Could not reach the PC');const remote=await r.json();if(strategy==='pc'){pending=[];state=remote}else{const revisions=new Map();for(const op of pending){const key=op.task?.id||'settings';const revision=revisions.get(key)??(op.op==='settings'?remote.settingsRevision:(remote.tasks.find(t=>t.id===op.task.id)?.revision||0));op.revision=revision;revisions.set(key,revision+1);op.operationId=crypto.randomUUID();const local=state.tasks.find(t=>t.id===op.task?.id);if(local)local.revision=revision+1;}}conflict=false;publish();await sync();}
 return {resolve,get conflict(){return conflict},get state(){return state},get status(){return status},get pending(){return pending.length},save,sync,budget};
}

// Course days unlock in order; dates and archived tasks never count as completion.
export function chineseDayLimit(tasks,month,count=31){
 if(tasks.some(t=>t.chineseDay&&t.chineseMonth<month&&!t.done))return 0;
 for(let day=1;day<=count;day++)if(!tasks.some(t=>t.chineseMonth===month&&t.chineseDay===day&&t.done))return day;
 return count;
}

export function orderedTasks(tasks){return [...tasks].sort((a,b)=>(a.sortOrder??Number.MAX_SAFE_INTEGER)-(b.sortOrder??Number.MAX_SAFE_INTEGER)||(a.startTime||'99:99').localeCompare(b.startTime||'99:99'));}
export function taskReorder(tasks,id,targetId){
 const from=tasks.find(t=>t.id===id),target=tasks.find(t=>t.id===targetId);
 if(!from||!target||from.date!==target.date||taskPart(from)!==taskPart(target)||from.done||target.done)return null;
 const group=orderedTasks(scheduledTasks(tasks,from.date).filter(t=>!t.done&&taskPart(t)===taskPart(from)));
 const ids=group.map(t=>t.id),index=ids.indexOf(targetId);ids.splice(ids.indexOf(id),1);ids.splice(index,0,id);
 return {op:'reorder',date:from.date,part:taskPart(from),ids,revisions:Object.fromEntries(group.map(t=>[t.id,t.revision||0]))};
}

export function timeRangeMinutes(start,end){
 if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(start||'')||!/^([01]\d|2[0-3]):[0-5]\d$/.test(end||''))return null;
 const clock=t=>Number(t.slice(0,2))*60+Number(t.slice(3));const minutes=clock(end)-clock(start);return minutes>0&&minutes<=720?minutes:null;
}
export function canPlanTask(tasks,task){
 if(task.template||task.archived||task.milestone||task.reminderOnly||task.playlistOnly)return true;
 return scheduledTasks(tasks,task.date).some(t=>t.id===task.id)||scheduledTasks(tasks,task.date).length<4;
}
export function courseTasks(state){return [...state.tasks,...Object.values(state.chineseSessions||{}).filter(x=>!state.tasks.some(t=>t.id===x.id))];}
