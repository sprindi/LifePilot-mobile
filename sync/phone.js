import {storage,seedFiles,exclusive} from '../browser-files.js';
import {createTrackerStore} from './tracker-store.js';
import {createAILibrary} from './ai-library.js';
import snapshot from './feed-snapshot.js';
import config from './sync-config.js';
window.LifePilotPhone=true;
const nativeFetch=window.fetch.bind(window);
seedFiles({'ai-channels.json':snapshot.aiRss.sources||[],'stack-channels.json':snapshot.stack.sources||[],'film-channels.json':snapshot.film.sources||[],'cyber-channels.json':snapshot.cyber?.sources||[]});
const tracker=createTrackerStore('phone/data/tracker-state.json',{chineseCatalog:snapshot.chineseWeek});
const libraries={cyber:createAILibrary('phone',{sourcesFile:'cyber-channels.json',stateFile:'cyber-library-state.json'}),ai:createAILibrary('phone'),stack:createAILibrary('phone',{sourcesFile:'stack-channels.json',stateFile:'stack-library-state.json'}),film:createAILibrary('phone',{sourcesFile:'film-channels.json',stateFile:'film-library-state.json'})};
const json=(value,status=200)=>new Response(JSON.stringify(value),{status,headers:{'Content-Type':'application/json'}});
let controller;
window.lifePilot={storage,openStorage:()=>controller?.open()};
const {startDatabaseApp}=await import('./database-boot.js');
controller=await startDatabaseApp({storage,config,phone:true,nativeFetch,beforeApp:({auth,open})=>{
 window.lifePilot.openStorage=open;
 window.fetch=async(input,init={})=>{
  const url=new URL(typeof input==='string'||input instanceof URL?input:input.url,location.href);if(url.origin!==location.origin||!url.pathname.includes('/api/'))return nativeFetch(input,init);
  const path=url.pathname.slice(url.pathname.indexOf('/api/')),method=(init.method||'GET').toUpperCase();
  try{
   if(path==='/api/tasks')return auth.session?await auth.request('/tasks',init):await exclusive(async()=>json(method==='POST'?await tracker.mutate(JSON.parse(init.body)):await tracker.ensureChineseMonth()));
   if(path==='/api/feed'){if(auth.session)try{const r=await auth.request('/feed');if(r.ok)return r}catch{}return json(snapshot)}
   if(/^\/api\/(ai|stack|film|cyber)-library$/.test(path)){const group=path.split('/')[2].split('-')[0],rss=snapshot[group==='ai'?'aiRss':group],library=libraries[group];await library.snapshot(rss);return json(await library.mutate(JSON.parse(init.body),rss))}
   if(path==='/api/youtube/status')return json({configured:false,personal:false});
   if(path.startsWith('/api/youtube/'))return json({error:{message:'Search the included library, or use YouTube directly.'}},501);
   return new Response('This desktop feature stays in the PC app.',{status:501});
  }catch(error){return new Response(error.message||'Saved on this device; waiting for the database.',{status:error.status||503})}
 };
}});
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});

// Keep navigation within thumb reach on small phones.
const dock=document.createElement('div');
dock.className='phone-dock';
dock.setAttribute('role','navigation');
dock.setAttribute('aria-label','Quick links');
for(const [route,title] of [['home','My day'],['playlists','Playlists'],['chinese','Chinese'],['saved','Saved']]){
 const link=document.createElement('a');
 link.href='#'+route;
 const icon=document.querySelector('.sidebar-link[href="#'+route+'"] svg');
 if(icon)link.append(icon.cloneNode(true));
 link.append(title);
 dock.append(link);
}
document.body.append(dock);
document.querySelector(".sidebar-toggle")?.before(document.querySelector(".database-sync-status"));
function refreshPhoneLayout(){
 for(const a of dock.children){
  if(a.hash===(location.hash||'#home'))a.setAttribute('aria-current','page');
  else a.removeAttribute('aria-current');
 }
 const reminder=document.getElementById('deadline-task-alert');
 const header=document.querySelector('.app-sidebar');
 if(reminder&&header&&header.nextElementSibling!==reminder)header.after(reminder);
}
refreshPhoneLayout();
window.addEventListener('hashchange',()=>window.scrollTo(0,0));
new MutationObserver(refreshPhoneLayout).observe(document.body,{childList:true,subtree:true});
