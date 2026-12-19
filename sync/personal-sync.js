const buckets=['watched','progress','position','chinese-progress','saved','notes','lessons','paper-notes','paper-pages','saved-papers','research-notes','playlist-settings','video-shelves'];
export function createPersonalSync({storage=localStorage,fetcher=fetch,changed=()=>{},status=()=>{}}={}){
 const get=k=>{try{return JSON.parse(storage.getItem(k))||{}}catch{return {}}};
 const put=(k,v)=>storage.setItem(k,JSON.stringify(v));
 let remote=get('lifepilot-sync-remote'),pending=get('lifepilot-sync-pending');if(!Array.isArray(pending))pending=[];
 let running=null,online=false;
 const save=()=>{put('lifepilot-sync-remote',remote);put('lifepilot-sync-pending',pending);report()};
 function report(){status({online,pending:pending.length,conflicts:pending.filter(p=>p.conflict).length})}
 function capture(bucket,before,after){
  if(!buckets.includes(bucket))return;
  before=before&&typeof before==='object'?before:{};after=after&&typeof after==='object'?after:{};
  for(const id of new Set([...Object.keys(before),...Object.keys(after)])){
   if(JSON.stringify(before[id])===JSON.stringify(after[id]))continue;
   const old=pending.find(p=>p.bucket===bucket&&p.id===id);
   const op={bucket,id,revision:old?.revision??remote[bucket]?.[id]?.revision??0,operationId:crypto.randomUUID(),...(Object.hasOwn(after,id)?{value:after[id]}:{deleted:true})};
   pending=pending.filter(p=>p.bucket!==bucket||p.id!==id);pending.push(op);
  }
  save();
 }
 function apply(){let dirty=false;
  for(const bucket of buckets){const local=get('studio-'+bucket);let touched=false;
   for(const [id,entry]of Object.entries(remote[bucket]||{})){
    if(pending.some(p=>p.bucket===bucket&&p.id===id))continue;
    if(entry.deleted){if(Object.hasOwn(local,id)){delete local[id];touched=true}}
    else if(JSON.stringify(local[id])!==JSON.stringify(entry.value)){local[id]=entry.value;touched=true}
   }
   if(touched){put('studio-'+bucket,local);dirty=true}
  }
  if(dirty)changed();
 }
 async function run(){
  try{
   const batch=pending.filter(p=>!p.conflict).slice(0,200).map(p=>structuredClone(p));
   const response=await fetcher('/api/personal',{method:batch.length?'POST':'GET',cache:'no-store',headers:batch.length?{'Content-Type':'application/json'}:{},...(batch.length?{body:JSON.stringify({operations:batch})}:{}),signal:AbortSignal.timeout(8000)});
   if(!response.ok)throw Error('Sync unavailable');const data=await response.json();if(data.schemaVersion!==1)throw Error('Update required');remote=data.state;
   for(const result of data.results||[]){const sent=batch.find(p=>p.bucket===result.bucket&&p.id===result.id);const live=pending.find(p=>p.bucket===result.bucket&&p.id===result.id);if(!sent||!live)continue;
    if(result.status==='conflict'){live.conflict=true;continue}
    if(live.operationId===sent.operationId)pending=pending.filter(p=>p!==live);
    else live.revision=remote[live.bucket]?.[live.id]?.revision||0;
   }
   online=true;apply();save();
  }catch{online=false;report()}
 }
 async function sync(){if(running)return running;running=run();try{await running}finally{running=null}}
 async function start(){
  if(!storage.getItem('lifepilot-sync-initialized')){
   for(const bucket of buckets)for(const [id,value]of Object.entries(get('studio-'+bucket))){if(!pending.some(p=>p.bucket===bucket&&p.id===id))pending.push({bucket,id,value,revision:0,operationId:crypto.randomUUID(),import:true})}
   save();storage.setItem('lifepilot-sync-initialized','true');
  }
  await sync();
 }
 function resolve(strategy){pending=pending.filter(p=>{if(!p.conflict)return true;if(strategy==='remote')return false;p.revision=remote[p.bucket]?.[p.id]?.revision||0;p.operationId=crypto.randomUUID();delete p.conflict;return true});apply();save();return sync()}
 return {capture,sync,start,resolve,get pending(){return structuredClone(pending)},get remote(){return structuredClone(remote)}};
}
