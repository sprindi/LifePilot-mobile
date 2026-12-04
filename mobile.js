import {validateBackup} from './backup.js';
import content from './content.js';
import {storage,seedFiles,exclusive} from './browser-files.js';
import {createTrackerStore} from './tracker-store.js';
import {createCompetitionStore,competitionsCalendar} from './competition-store.js';
import {createAILibrary} from './ai-library.js';

const nativeFetch=window.fetch.bind(window);
seedFiles({'competitions.json':content.competitions,'competition-sources.json':content.competitionSources,'ai-channels.json':content.channels.ai,'stack-channels.json':content.channels.stack});
const tracker=createTrackerStore('phone/data/tracker-state.json',{chineseCatalog:content.chinese});
const competitions=createCompetitionStore('phone');
const ai=createAILibrary('phone'),stack=createAILibrary('phone',{sourcesFile:'stack-channels.json',stateFile:'stack-library-state.json'});
const json=(value,status=200)=>new Response(JSON.stringify(value),{status,headers:{'Content-Type':'application/json'}});
async function feed(){
 const aiRss=await ai.snapshot(content.rss.ai),stackRss=await stack.snapshot(content.rss.stack);
 return {aiRss,stack:stackRss,agents:{videos:[]},systems:{videos:[]},papers:{papers:[],items:[]},research:{configured:false},systemsLibrary:content.library,daily:{ai:aiRss.videos,stack:stackRss.videos,discover:[],agents:[],systems:[],papers:[],linux:[],chinese:[]},local:[],chineseWeek:content.chinese,sprindi:{groups:[]}};
}
window.fetch=async(input,options={})=>{
 const url=new URL(typeof input==='string'||input instanceof URL?input:input.url,location.href);
 if(url.origin!==location.origin||!url.pathname.includes('/api/'))return nativeFetch(input,options);
 const path=url.pathname.slice(url.pathname.indexOf('/api/'));const method=(options.method||input.method||'GET').toUpperCase();
 return exclusive(async()=>{
 try{
  const body=options.body?JSON.parse(options.body):{};
  if(path==='/api/tasks')return json(method==='POST'?await tracker.mutate(body):await tracker.ensureChineseMonth());
  if(path==='/api/feed')return json(await feed());
  if(path==='/api/competitions'){if(method==='POST')await competitions.mutate(body);return json(await competitions.snapshot());}
  if(path==='/api/competitions/calendar.ics'){const s=await competitions.snapshot();return new Response(competitionsCalendar(s.items,s.decisions),{headers:{'Content-Type':'text/calendar'}});}
  if(['/api/ai-library','/api/stack-library'].includes(path)){const isStack=path.includes('stack'),library=isStack?stack:ai,rss=content.rss[isStack?'stack':'ai'];await library.snapshot(rss);return json(await library.mutate(body,rss));}
  if(path==='/api/ai-limit'){if(!Number.isInteger(body.limit)||body.limit<1||body.limit>5)throw Error('Choose 1–5 videos');storage.setItem('ai-limit',JSON.stringify(body.limit));content.rss.ai.todayLimit=body.limit;return json(await ai.snapshot(content.rss.ai));}
  if(path==='/api/youtube/status')return json({configured:false,personal:false});
  if(path.startsWith('/api/youtube/'))return json({error:{code:'LOCAL_LIBRARY',message:'Use the included library or paste a YouTube video link. This version does not use a server API key.'}},501);
  if(path==='/api/health')return json({ok:true,app:'LifePilot',storage:'this-phone'});
  return new Response('This PC feature is unavailable in the phone edition.',{status:501});
 }catch(error){return new Response(error.message||'Could not save on this phone.',{status:error.status||400});}
 });
};
try{const limit=JSON.parse(storage.getItem('ai-limit'));if(Number.isInteger(limit)&&limit>=1&&limit<=5)content.rss.ai.todayLimit=limit;}catch{}

function download(name,value,type='application/json'){
 const blob=new Blob([value],{type}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
}
function entries(){return Object.fromEntries(storage.keys().filter(key=>key!=='restore-journal').map(key=>[key,storage.getItem(key)]));}
function applyEntries(data){for(const key of storage.keys())if(key!=='restore-journal')storage.removeItem(key);for(const [key,value] of Object.entries(data))storage.setItem(key,value);}
// Recover an interrupted multi-key restore before opening the planner.
try{const journal=storage.getItem('restore-journal');if(journal){applyEntries(JSON.parse(journal));storage.removeItem('restore-journal');}}catch{document.getElementById('connection').textContent='Storage recovery needs attention. Export your data before editing.';}

function openStorage(){
 const d=document.createElement('dialog');d.className='phone-plan';d.setAttribute('aria-label','Storage and backup');
 const node=(tag,text)=>{const n=document.createElement(tag);if(text)n.textContent=text;d.append(n);return n;};
 node('h2','Your phone. Your planner.');node('p','Everything you enter stays in this browser on this phone. There is no account or automatic device sync. Clearing website data can remove your planner. Export a backup regularly.');
 const status=node('p','');status.setAttribute('role','status');
 const exportButton=node('button','Export backup');exportButton.type='button';exportButton.onclick=async()=>{
  try{await window.lifePilot.sync?.();await exclusive(async()=>{await tracker.ensureChineseMonth();const data=entries();if(window.lifePilot.plannerSnapshot){const snapshot=window.lifePilot.plannerSnapshot();data['file:tracker-state.json']=JSON.stringify(snapshot);data['studio-planner-state']=JSON.stringify(snapshot);data['studio-planner-pending']='[]';}download('LifePilot-backup-'+new Date().toISOString().slice(0,10)+'.json',JSON.stringify({format:'lifepilot-phone-backup',version:1,createdAt:new Date().toISOString(),entries:data},null,2));});status.textContent='Backup prepared. On iPhone, save the downloaded file in Files.';}catch(error){status.textContent='Backup failed: '+error.message;}
 };
 const label=node('label','Restore from backup');const file=document.createElement('input');file.type='file';file.accept='.json,application/json';label.append(file);
 file.onchange=async()=>{
  try{
   const selected=file.files[0];if(!selected)return;if(selected.size>20*1024*1024)throw Error('Choose a backup smaller than 20 MB.');
   const data=JSON.parse(await selected.text()),summary=validateBackup(data);
   status.textContent='Backup contains '+summary.tasks+' tasks. Restoring replaces the LifePilot data currently saved on this phone. Export your current backup first if you need it.';
   const restore=node('button','Replace phone data with this backup');restore.type='button';file.disabled=true;
   restore.onclick=async()=>{
    restore.disabled=true;file.disabled=true;
    try{await window.lifePilot.sync?.();await exclusive(async()=>{
     const before=entries();storage.setItem('restore-journal',JSON.stringify(before));
     try{applyEntries(data.entries);storage.removeItem('restore-journal');}
     catch(error){applyEntries(before);storage.removeItem('restore-journal');throw error;}
    });location.reload();}catch(error){status.textContent='Restore failed. Your previous data was retained. '+error.message;restore.disabled=false;file.disabled=false;}
   };
  }catch(error){status.textContent=error.message;file.value='';}
 };
 const persist=node('button','Request persistent storage');persist.type='button';persist.onclick=async()=>{try{const granted=await navigator.storage?.persist?.();status.textContent=granted?'Persistent storage granted. Keep exporting backups too.':'This browser controls storage retention. Keep an exported backup in Files.';}catch{status.textContent='Keep an exported backup in Files.';}};
 node('h3','Install on iPhone');node('p','Open this address in Safari. Tap Share, choose Add to Home Screen, then Add. Open the new LifePilot icon and enter your data there. Safari and the installed app may use separate storage; transfer a backup if needed.');
 node('p','The planner works offline after the first complete online load. YouTube and external links need internet. Reminders appear while LifePilot is open; background alarms are not included. Learning and competition catalogs are published snapshots, not live feeds.');
 const close=node('button','Close');close.type='button';close.onclick=()=>d.close();d.addEventListener('close',()=>d.remove());document.body.append(d);d.showModal();
}
const allVideos=[...content.chinese.days.flatMap(day=>day.videos),...content.library.videos,...content.rss.ai.queue,...content.rss.stack.queue];
window.lifePilot={storage,openStorage,videos:()=>[...new Map(allVideos.map(v=>[v.id,v])).values()],downloadCalendar:async()=>{const state=await exclusive(()=>competitions.snapshot());download('LifePilot-competitions.ics',competitionsCalendar(state.items,state.decisions),'text/calendar');}};
// Probe storage before app startup so private mode/storage failures are visible.
try{storage.setItem('probe','1');storage.removeItem('probe');await import('./app.js');}
catch(error){const main=document.getElementById('view');main.replaceChildren();const h=document.createElement('h1');h.textContent='LifePilot needs phone storage';const p=document.createElement('p');p.textContent='Open in a regular Safari window and allow website storage. Your existing data has not been reset. '+error.message;main.append(h,p);}
