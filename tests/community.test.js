import {test} from 'node:test';
import assert from 'node:assert/strict';
import {members,videos,emptyDay,normalizeDay,score,complete,submit,ranking} from '../community/model.js';
test('unfinished work earns no task points and video confirmations cannot award twice',()=>{
 assert.equal(score(emptyDay()),0);
 const watched=[videos[0].id,videos[0].id,'unknown-video'];assert.equal(score({watched,answer:'A draft is not a submission'}),10);
 assert.equal(score({watched:[videos[0].id],submitted:true}),10);
 assert.equal(score({watched:videos.map(v=>v.id),answer:'A long draft'.repeat(20)}),30);
});
test('the French response requires all videos and a developed answer; a completed day is capped at 100',()=>{
 assert.throws(()=>submit({watched:[videos[0].id],answer:'Une réponse détaillée. '.repeat(10)}),/trois vidéos/);
 assert.throws(()=>submit({watched:videos.map(v=>v.id),answer:'Trop court'}),/80 caractères/);
 const done=submit({watched:videos.map(v=>v.id),answer:'Le navigateur échange des informations avec un serveur. HTTPS chiffre les échanges afin de protéger les données.'});
 assert.equal(score(done),100);assert.equal(complete(done),true);assert.equal(score(submit(done)),100);
});
test('weekly scores equal the shown daily history and the leaderboard responds to completion',()=>{
 for(const m of members)assert.equal(m.base,m.history.reduce((a,b)=>a+b,0));
 const states=Object.fromEntries(members.map(m=>[m.id,emptyDay()]));const before=ranking(states).find(m=>m.id==='soufiane').points;
 states.soufiane=submit({watched:videos.map(v=>v.id),answer:'Un navigateur demande au serveur les fichiers de la page, puis les affiche. HTTPS protège cet échange grâce au chiffrement.'});
 assert.equal(ranking(states).find(m=>m.id==='soufiane').points,before+100);
 assert.equal(ranking(states,'day')[0].id,'soufiane');assert.equal(ranking(states,'day')[0].points,100);
 assert.equal(states.adam.submitted,false);
});
