import {readFile,writeFile,rename,mkdir} from '../browser-files.js';
import {join,dirname} from '../browser-files.js';
const day=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
export function createAILibrary(root,options={}){
 const path=join(root,'data',options.stateFile||'ai-library-state.json'),channels=join(root,'data',options.sourcesFile||'ai-channels.json');let chain=Promise.resolve();
 const serial=fn=>{const next=chain.then(fn);chain=next.catch(()=>{});return next};
 async function read(){try{return JSON.parse(await readFile(path,'utf8'))}catch(e){if(e.code!=='ENOENT')throw e;return {archive:{},banned:[],finished:[],today:[],day:day()}}}
 async function save(p,value){await writeFile(p+'.tmp',JSON.stringify(value,null,2));await rename(p+'.tmp',p)}
 function roll(s){if(s.day!==day()){s.day=day();s.today=[];s.manual=false}}
 async function build(rss){const s=await read();roll(s);const sources=JSON.parse(await readFile(channels,'utf8'));const allowed=new Set(sources.map(c=>c.handle.toLowerCase()));
 for(const v of [...(rss.queue||[]),...rss.videos])if(v?.id)s.archive[v.id]=v;
 await save(path,s);
 const valid=v=>v&&allowed.has((v.channel||'').toLowerCase())&&v.durationVerified&&v.duration>=240&&!/\bshorts?\b/i.test(v.title)&&!s.banned.includes(v.id);
 const fresh=v=>Date.now()-Date.parse(v.publishedAt)<=7*86400000&&Date.parse(v.publishedAt)<=Date.now();
 const available=Object.values(s.archive).filter(v=>valid(v)&&fresh(v)&&!s.finished.includes(v.id));
 const wanted=s.manual?s.today:rss.videos.map(v=>v.id);
 const videos=wanted.map(id=>available.find(v=>v.id===id)).filter(Boolean).slice(0,rss.todayLimit);
 return {...rss,sources,totalChannels:sources.length,videos,queue:available.filter(v=>!videos.some(p=>p.id===v.id)).sort((a,b)=>Date.parse(b.publishedAt)-Date.parse(a.publishedAt)),finished:s.finished.filter(id=>!s.banned.includes(id)).map(id=>s.archive[id]).filter(Boolean),banned:s.banned.map(id=>s.archive[id]).filter(Boolean),archive:Object.values(s.archive),managed:true};}
 return {snapshot:rss=>serial(()=>build(rss)),mutate:(body,rss)=>serial(async()=>{
 const s=await read();roll(s);const {action,id}=body;
 if(action==='addChannel'||action==='removeChannel'){
 let handle=String(body.handle||'').trim().replace(/^https:\/\/(www\.)?youtube\.com\/@/i,'').replace(/^@/,'').replace(/\/videos\/?$/,'').replace(/\/$/,'');
 if(!/^[A-Za-z0-9_.-]{3,60}$/.test(handle))throw Error('Enter a YouTube @handle or channel URL.');
 let list=JSON.parse(await readFile(channels,'utf8'));
 if(action==='addChannel'){if(list.length>=60)throw Error('Maximum 60 channels.');if(!list.some(c=>c.handle.toLowerCase()===handle.toLowerCase()))list.push({name:handle,handle})}
 else list=list.filter(c=>c.handle.toLowerCase()!==handle.toLowerCase());
 await save(channels,list);
 }else{
 if(!s.archive[id])throw Error('Video is no longer available. Refresh and retry.');
 if(action==='ban'){s.banned=[...new Set([...s.banned,id])];s.today=s.today.filter(x=>x!==id)}
 else if(action==='unban')s.banned=s.banned.filter(x=>x!==id);
 else if(action==='finish'){s.finished=[...new Set([...s.finished,id])];s.today=s.today.filter(x=>x!==id)}
 else if(action==='unfinish')s.finished=s.finished.filter(x=>x!==id);
 else if(action==='today'||action==='queue'){
 if(action==='today'){const video=s.archive[id];const sources=JSON.parse(await readFile(channels,'utf8'));if(s.banned.includes(id)||s.finished.includes(id)||!video.durationVerified||video.duration<240||/\bshorts?\b/i.test(video.title)||Date.now()-Date.parse(video.publishedAt)>7*86400000||!sources.some(c=>c.handle.toLowerCase()===(video.channel||'').toLowerCase()))throw Error('Choose an unfinished, unbanned video from the current queue.');}
 if(!s.manual)s.today=rss.videos.map(v=>v.id);s.manual=true;
 s.today=s.today.filter(x=>x!==id);
 if(action==='today')s.today=[id,...s.today].slice(0,rss.todayLimit);
 }else throw Error('Unknown action.');
 }
 await save(path,s);return build(rss);
 })};
}
