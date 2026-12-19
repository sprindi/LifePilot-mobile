import {createCloudTransport} from './cloud-auth.js';
import {createPersonalSync} from './personal-sync.js';
export async function startDatabaseApp({storage=localStorage,config,phone=false,app='./app.js',nativeFetch=window.fetch.bind(window),beforeApp=()=>{}}={}){
 if(!config){try{const r=await nativeFetch('/api/sync/config',{cache:'no-store',signal:AbortSignal.timeout(5000)});config=await r.json()}catch{config={configured:false}}}
 const auth=createCloudTransport({config,storage,fetcher:nativeFetch});
 const badge=document.createElement('button');badge.className='database-sync-status';badge.type='button';badge.textContent='Connect devices';badge.setAttribute('aria-live','polite');document.body.append(badge);
 let state={online:false,pending:0,conflicts:0};
 const personal=createPersonalSync({storage,fetcher:(path,init)=>auth.request('/personal',init),changed:()=>window.dispatchEvent(new Event('lifepilot-synced')),status:next=>{state=next;window.phoneSync={...next,signed:!!auth.session};window.refreshPhoneStatus?.();if(window.refreshPhoneStatus)return;badge.textContent=!auth.session?'Connect devices':next.conflicts?'Sync · review edits':next.online?(next.pending?'Saving changes…':'PC + phone synced'):'Saved here · waiting to sync'}});
 window.lifePilotSync=personal;window.phoneAuth=auth;
 async function connect(){window.planChecked=0;window.refreshPhoneStatus?.();
  const id=auth.session?.user?.id,owner=storage.getItem('lifepilot-database-owner');if(!id)throw Error('Sign in to LifePilot first.');if(owner&&owner!==id)throw Error('Use the same LifePilot account already linked to this device.');
  if(phone){
   const pending=JSON.parse(storage.getItem('studio-planner-pending')||'[]');if(pending.length)throw Error('This phone has unfinished task saves. Open the previous phone app and let it save before connecting.');
   const saved=storage.getItem('file:tracker-state.json')||storage.getItem('studio-planner-state');if(saved){const tracker=JSON.parse(saved);if(Array.isArray(tracker.tasks)){const r=await auth.request('/seed',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({tracker})});if(!r.ok)throw Error((await r.json()).error||'Could not transfer the phone plan.') }}
  }else{
   await window.lifePilotPrepareSync?.();
   const r=await nativeFetch('/api/sync/session',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({session:await auth.sessionForPC()})});if(!r.ok)throw Error((await r.json()).error||'Could not connect the PC.');
  }
  storage.setItem('lifepilot-database-owner',id);await personal.start();await personal.sync();window.dispatchEvent(new Event('lifepilot-database-connected'));return true;
 }
 function open(){const d=document.createElement('dialog');d.className='database-login';d.setAttribute('aria-label','Connect LifePilot devices');const h=document.createElement('h2');h.textContent='One LifePilot. Your devices.';d.append(h);const p=document.createElement('p');p.textContent='Use the same LifePilot email and password on your PC and phone. Your tasks, notes and watch progress sync automatically. No ChatGPT account is needed.';d.append(p);const message=document.createElement('p');message.setAttribute('role','status');d.append(message);
  function button(label,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;d.append(b);return b}
  if(!auth.configured()){message.textContent='The shared database is not connected yet. Your existing LifePilot data stays saved on this device.'}
  else if(!auth.session){const form=document.createElement('form');const email=document.createElement('input');email.type='email';email.required=true;email.autocomplete='username';email.placeholder='Your email';email.setAttribute('aria-label','LifePilot email');const password=document.createElement('input');password.type='password';password.required=true;password.minLength=8;password.autocomplete='current-password';password.placeholder='LifePilot password';password.setAttribute('aria-label','LifePilot password');const submit=document.createElement('button');submit.type='submit';submit.textContent='Sign in and sync';form.append(email,password,submit);d.append(form);
   form.onsubmit=async e=>{e.preventDefault();submit.disabled=true;message.textContent='Connecting your devices…';try{await auth.signIn(email.value.trim(),password.value);await connect();password.value='';d.close();window.dispatchEvent(new Event('lifepilot-synced'))}catch(e){message.textContent=e.message}finally{submit.disabled=false}};
   button('Create LifePilot account',async()=>{if(!form.reportValidity())return;message.textContent='Creating your LifePilot login…';try{const signed=await auth.signUp(email.value.trim(),password.value);password.value='';if(signed){await connect();d.close()}else message.textContent='Check your email to confirm your LifePilot account, then sign in here and on your other device.'}catch(e){message.textContent=e.message}});
  }else{
   message.textContent=state.conflicts?'The same note or saved item changed on both devices. Your edits are kept here until you choose.':auth.session.user?.email||'Signed into LifePilot';
   if(state.conflicts){button('Keep this device’s edits',async()=>{await personal.resolve('mine');d.close()});button('Use synced edits',async()=>{await personal.resolve('remote');d.close()})}
   button('Sync now',async()=>{try{await connect();await window.retryPhonePlan?.();message.textContent=badge.textContent}catch(e){message.textContent=e.message}});
   button('Sign out on this device',async()=>{try{if(!phone){const r=await nativeFetch('/api/sync/session',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({disconnect:true})});if(!r.ok)throw Error('Could not disconnect the PC.')}await auth.signOut();window.planChecked=0;window.refreshPhoneStatus?.();d.close();location.reload()}catch(e){message.textContent=e.message}});
  }
  window.phoneDetails?.(d);button('Close',()=>d.close());d.addEventListener('close',()=>d.remove());document.body.append(d);d.showModal();
 }
 badge.onclick=open;
 await personal.start();
 await beforeApp({auth,nativeFetch,personal,open});
 await import(app);
 if(auth.session)try{await connect()}catch{badge.textContent='Saved here · reconnect devices'}
 let debounce;window.addEventListener('lifepilot-local-change',()=>{clearTimeout(debounce);debounce=setTimeout(()=>{if(auth.session)void personal.sync()},1200)});
 setInterval(()=>{if(auth.session&&!document.hidden)void personal.sync()},5000);
 for(const event of ['focus','online'])window.addEventListener(event,()=>{if(auth.session)void personal.sync()});
 document.addEventListener('visibilitychange',()=>{if(auth.session)void personal.sync()});
 return {auth,personal,open,connect};
}
if(!window.LifePilotPhone)await startDatabaseApp();
