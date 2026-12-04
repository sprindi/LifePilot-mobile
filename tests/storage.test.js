import {test} from 'node:test';
import assert from 'node:assert/strict';
import content from '../content.js';
import {createTrackerStore} from '../tracker-store.js';
import {storage,seedFiles,exclusive} from '../browser-files.js';
import {validateBackup} from '../backup.js';
class MemoryStorage {
 getItem(k){return Object.hasOwn(this,k)?this[k]:null;}
 setItem(k,v){this[k]=String(v);}
 removeItem(k){delete this[k];}
 clear(){for(const k of Object.keys(this))delete this[k];}
}
globalThis.localStorage=new MemoryStorage();
let tail=Promise.resolve();
Object.defineProperty(globalThis,'navigator',{value:{locks:{request:(_name,fn)=>{const result=tail.then(fn);tail=result.catch(()=>{});return result;}}},configurable:true});
const task={id:'test-task',title:'Private phone task',date:'2026-12-04',minutes:30,done:false,archived:false,startTime:'10:00',endTime:'10:30'};

test('phone saves persist across store instances and stale tab changes cannot overwrite them',async()=>{
 localStorage.clear();const a=createTrackerStore('phone/data/tracker-state.json'),b=createTrackerStore('phone/data/tracker-state.json');
 await exclusive(()=>a.mutate({op:'upsert',task,revision:0,operationId:'create'}));
 assert.equal((await b.snapshot()).tasks[0].title,task.title);
 const results=await Promise.allSettled([
  exclusive(()=>a.mutate({op:'upsert',task:{...task,title:'First tab'},revision:1,operationId:'a'})),
  exclusive(()=>b.mutate({op:'upsert',task:{...task,title:'Second tab'},revision:1,operationId:'b'}))
 ]);
 assert.equal(results.filter(x=>x.status==='fulfilled').length,1);
 assert.equal(results.find(x=>x.status==='rejected').reason.status,409);
 assert.equal((await createTrackerStore('phone/data/tracker-state.json').snapshot()).tasks[0].title,'First tab');
});
test('storage quota failure retains the last successfully saved planner',async()=>{
 localStorage.clear();const store=createTrackerStore('phone/data/tracker-state.json');
 await store.mutate({op:'upsert',task,revision:0,operationId:'initial'});
 const before=storage.getItem('file:tracker-state.json'),original=localStorage.setItem;
 localStorage.setItem=()=>{throw Error('QuotaExceededError');};
 try{await assert.rejects(()=>store.mutate({op:'upsert',task:{...task,title:'Not saved'},revision:1}),/storage is full/);}finally{delete localStorage.setItem;}
 assert.equal(storage.getItem('file:tracker-state.json'),before);assert.equal((await store.snapshot()).tasks[0].title,task.title);
});
test('backups round-trip phone data, validate format and exclude unrelated site storage',async()=>{
 localStorage.clear();const store=createTrackerStore('phone/data/tracker-state.json');await store.mutate({op:'upsert',task,revision:0});
 storage.setItem('studio-notes',JSON.stringify({'test-video':'My private note'}));localStorage.setItem('another-site','leave alone');
 const entries=Object.fromEntries(storage.keys().map(k=>[k,storage.getItem(k)]));
 const backup=JSON.parse(JSON.stringify({format:'lifepilot-phone-backup',version:1,entries}));assert.equal(validateBackup(backup).tasks,1);
 for(const key of storage.keys())storage.removeItem(key);for(const [k,v] of Object.entries(backup.entries))storage.setItem(k,v);
 assert.equal((await store.snapshot()).tasks[0].title,task.title);assert.equal(JSON.parse(storage.getItem('studio-notes'))['test-video'],'My private note');assert.equal(localStorage.getItem('another-site'),'leave alone');
 assert.throws(()=>validateBackup({...backup,version:999}));assert.throws(()=>validateBackup({...backup,entries:{...entries,'arbitrary-key':'{}'}}));
 assert.throws(()=>validateBackup({...backup,entries:{...entries,'file:tracker-state.json':'{"tasks":[],"settings":{"budget":0}}'}}));
});
test('first run contains course metadata and no copied personal tasks',async()=>{
 localStorage.clear();const store=createTrackerStore('phone/data/tracker-state.json',{chineseCatalog:content.chinese});
 assert.equal((await store.snapshot()).tasks.length,0);const state=await store.ensureChineseMonth();assert.ok(state.tasks.length>0);assert.ok(state.tasks.every(t=>t.chineseDay));
 assert.equal(state.tasks.some(t=>t.title===task.title),false);assert.equal(storage.keys().some(k=>k.includes('youtube-connections')),false);
});
test('phone storage is isolated from other GitHub Pages apps on the same origin',()=>{
 localStorage.clear();localStorage.setItem('studio-notes','{"other":"app"}');assert.equal(storage.getItem('studio-notes'),null);storage.setItem('studio-notes','{}');assert.equal(localStorage.getItem('studio-notes'),'{"other":"app"}');
});
