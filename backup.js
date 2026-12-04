export function validateBackup(data){
 if(data?.format!=='lifepilot-phone-backup'||data.version!==1||!data.entries||Array.isArray(data.entries)||typeof data.entries!=='object')throw Error('Choose a LifePilot phone backup file.');
 const fileNames=['tracker-state.json','competition-state.json','ai-library-state.json','stack-library-state.json','ai-channels.json','stack-channels.json'];
 for(const [key,value] of Object.entries(data.entries)){
  if(!(key.startsWith('studio-')||key==='ai-limit'||fileNames.some(name=>key==='file:'+name))||typeof value!=='string')throw Error('This backup contains unsupported data.');
  JSON.parse(value);
 }
 const raw=data.entries['file:tracker-state.json'];if(!raw)throw Error('The backup is missing its planner.');
 const plan=JSON.parse(raw);
 if(!Array.isArray(plan.tasks)||plan.tasks.length>50000||!plan.settings||!Number.isInteger(plan.settings.budget)||plan.settings.budget<15||plan.settings.budget>720)throw Error('This backup has an invalid planner.');
 for(const t of plan.tasks)if(!t||!/^[-\w]{1,100}$/.test(t.id)||typeof t.title!=='string'||t.title.length>240||!/^\d{4}-\d{2}-\d{2}$/.test(t.date)||typeof t.done!=='boolean'||typeof t.archived!=='boolean'||!Number.isFinite(t.minutes)||t.minutes<0||t.minutes>720)throw Error('This backup has an invalid task.');
 return {tasks:plan.tasks.length,date:data.createdAt};
}
