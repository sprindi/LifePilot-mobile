// A browser-local profile lock, not server authentication.
const ITERATIONS=210000;
const encoder=new TextEncoder();
const hex=bytes=>[...new Uint8Array(bytes)].map(b=>b.toString(16).padStart(2,'0')).join('');
const unhex=text=>Uint8Array.from(text.match(/.{2}/g)||[],x=>parseInt(x,16));
export const loginKey=value=>String(value||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
export function validUsername(value){return /^[\p{L}\p{N}_.-]{2,30}$/u.test(value);}
async function derive(password,salt,iterations){const key=await crypto.subtle.importKey('raw',encoder.encode(password),'PBKDF2',false,['deriveBits']);return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:unhex(salt),iterations,hash:'SHA-256'},key,256));}
export async function makeCredential(password,revision=1){
 if(typeof password!=='string'||password.length<6||password.length>128)throw Error('PASSWORD_LENGTH');
 const salt=hex(crypto.getRandomValues(new Uint8Array(16)));
 return {algorithm:'PBKDF2-SHA256',iterations:ITERATIONS,salt,hash:await derive(password,salt,ITERATIONS),revision};
}
export async function verifyPassword(password,credential){
 if(typeof password!=='string'||password.length>128||credential?.algorithm!=='PBKDF2-SHA256'||credential.iterations!==ITERATIONS||!/^[\da-f]{32}$/.test(credential.salt)||!/^[\da-f]{64}$/.test(credential.hash))return false;
 const value=await derive(password,credential.salt,credential.iterations);let difference=0;for(let i=0;i<value.length;i++)difference|=value.charCodeAt(i)^credential.hash.charCodeAt(i);return difference===0;
}
export async function changeCredential(current,next,confirmation,credential){
 if(!await verifyPassword(current,credential))throw Error('CURRENT_PASSWORD');
 if(next!==confirmation)throw Error('PASSWORD_CONFIRMATION');
 return makeCredential(next,credential.revision+1);
}
