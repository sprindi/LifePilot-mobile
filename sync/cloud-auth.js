// Public project key + user sessions only. Never use a service-role key here.
export function createCloudTransport({config,storage,fetcher=fetch,onSession=()=>{}}){
 const sessionKey='lifepilot-database-session';let session;
 try{session=JSON.parse(storage.getItem(sessionKey)||'null')}catch{session=null}
 let refreshing;
 const configured=()=>/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(config.url||'')&&typeof config.publishableKey==='string'&&!!config.publishableKey;
 function persist(value){session=value;try{if(value)storage.setItem(sessionKey,JSON.stringify(value));else storage.removeItem(sessionKey)}catch{throw Error('Browser storage is unavailable. Your login could not be saved.')}onSession(session)}
 async function auth(path,body){if(!configured())throw Error('The shared database still needs to be connected.');const r=await fetcher(config.url+'/auth/v1/'+path,{method:'POST',headers:{apikey:config.publishableKey,'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(12000)});const d=await r.json();if(!r.ok)throw Error(d.msg||d.error_description||d.message||'Sign-in failed.');return d}
 async function token(){
  if(!session?.access_token)throw Object.assign(Error('Sign in to LifePilot to sync your devices.'),{status:401});
  if(Number(session.expires_at||0)*1000>Date.now()+60000)return session.access_token;
  if(!refreshing)refreshing=auth('token?grant_type=refresh_token',{refresh_token:session.refresh_token}).then(d=>{const owner=storage.getItem('lifepilot-database-owner');if(owner&&owner!==d.user?.id)throw Error('Use the same LifePilot account already linked to this device.');persist({...d,expires_at:d.expires_at||Math.floor(Date.now()/1000)+d.expires_in});return session.access_token}).finally(()=>refreshing=null);
  return refreshing;
 }
 async function request(path,init={}){
  if(!configured())throw Error('The shared database still needs to be connected.');
  const access=await token();return fetcher(config.url+'/functions/v1/lifepilot-sync'+path,{...init,headers:{...init.headers,apikey:config.publishableKey,Authorization:'Bearer '+access},signal:init.signal||AbortSignal.timeout(15000)});
 }
 return {configured,get session(){return session},token,request,async signIn(email,password){const d=await auth('token?grant_type=password',{email,password});const owner=storage.getItem('lifepilot-database-owner');if(owner&&owner!==d.user?.id)throw Error('Use the same LifePilot account already linked to this device.');persist({...d,expires_at:d.expires_at||Math.floor(Date.now()/1000)+d.expires_in});return session},async signUp(email,password){const d=await auth('signup',{email,password});if(d.access_token)persist({...d,expires_at:d.expires_at||Math.floor(Date.now()/1000)+d.expires_in});return !!d.access_token},async signOut(){const access=session?.access_token;try{if(access)await fetcher(config.url+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:config.publishableKey,Authorization:'Bearer '+access},signal:AbortSignal.timeout(8000)})}finally{persist(null)}},async sessionForPC(){await token();return {...session}}};
}
