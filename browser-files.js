// Adapter for the existing planner rules. Only this browser's namespaced storage is used.
const PREFIX='lifepilot-mobile:v1:';
export const storage={
 getItem:key=>localStorage.getItem(PREFIX+key),
 setItem:(key,value)=>localStorage.setItem(PREFIX+key,String(value)),
 removeItem:key=>localStorage.removeItem(PREFIX+key),
 keys:()=>Object.keys(localStorage).filter(key=>key.startsWith(PREFIX)).map(key=>key.slice(PREFIX.length))
};
let seeds={};const temporary=new Map();
export function seedFiles(files){seeds=files;}
export const join=(...parts)=>parts.join('/').replace(/\/+/g,'/');
export const dirname=path=>path.slice(0,path.lastIndexOf('/'));
const key=path=>'file:'+path.split('/').pop();
export async function readFile(path){
 if(temporary.has(path))return temporary.get(path);
 const saved=storage.getItem(key(path));if(saved!==null)return saved;
 const name=path.split('/').pop();if(Object.hasOwn(seeds,name))return JSON.stringify(seeds[name]);
 const error=Error('No stored file');error.code='ENOENT';throw error;
}
export async function writeFile(path,value){temporary.set(path,String(value));}
export async function rename(from,to){
 if(!temporary.has(from))throw Error('Save is incomplete');
 try{storage.setItem(key(to),temporary.get(from));temporary.delete(from);}
 catch{temporary.delete(from);throw Error('Phone storage is full or unavailable. Export a backup before closing.');}
}
export async function mkdir(){}
let queue=Promise.resolve();
export function exclusive(fn){
 const run=()=>navigator.locks?navigator.locks.request('lifepilot-mobile-data',fn):fn();
 const result=queue.then(run);queue=result.catch(()=>{});return result;
}
