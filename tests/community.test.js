import {test} from 'node:test';
import assert from 'node:assert/strict';
import courses from '../community/courses.js';
import {seeds,programFor,emptyDay,score,complete,recordPlaybackInterval,historyFor,ranking,shiftDate,currentDate} from '../community/learning-model.js';
import {makeCredential,verifyPassword,changeCredential,loginKey,validUsername} from '../community/auth.js';
const today='2026-12-05';
const profile=(id='lina',startedOn=today)=>({...seeds.find(p=>p.id===id),startedOn});
const answer='Je m’appelle Lina. J’habite en ville. Je parle un peu français et je pratique chaque jour.';
function addInterval(day,video,p,start,end,duration=video.durationSeconds,date=today,nowDate=today){return recordPlaybackInterval(day,video.id,start,end,duration,p,date,nowDate);}
function watch90(day,video,p,date=today,nowDate=today){const target=video.durationSeconds*.9;for(let start=0;start<target;start+=2.5)day=addInterval(day,video,p,start,Math.min(start+2.5,target),video.durationSeconds,date,nowDate);return day;}

test('both adult A1 courses contain 30 distinct, attributed videos in ten daily sets',()=>{
 for(const [lang,course] of Object.entries(courses)){
  assert.equal(course.level,'A1');assert.equal(course.days.length,10);const videos=course.days.flatMap(d=>d.videos);assert.equal(videos.length,30);assert.equal(new Set(videos.map(v=>v.id)).size,30);
  for(const day of course.days){assert.equal(day.videos.length,3);assert.equal(day.prompt,undefined);assert.equal(day.taskTitle,undefined);for(const video of day.videos){assert.equal(video.language,lang);assert.ok(video.author);assert.ok(video.durationSeconds>0);assert.ok(video.source.startsWith('https://'));}}
 }
});
test('exactly three videos release per calendar day, independently from first sign-in',()=>{
 const lina=profile(),leo=profile('leo','2026-12-07');const first=programFor(lina,today);assert.equal(first.index,0);assert.equal(first.lesson.videos.length,3);
 const next=programFor(lina,'2026-12-06');assert.equal(next.index,1);assert.equal(next.lesson.videos.some(v=>first.lesson.videos.some(x=>x.id===v.id)),false);
 assert.equal(programFor(leo,today).lesson,null);assert.equal(programFor(leo,'2026-12-07').index,0);
 assert.equal(programFor(lina,'2026-12-15').finished,true);assert.equal(programFor(lina,'2026-12-15').lesson,null);assert.equal(programFor({...lina,startedOn:null},today).lesson,null);
});
test('future videos, another learner’s course and yesterday’s confirmations cannot earn points',()=>{
 const lina=profile(),lesson=programFor(lina,today).lesson,future=programFor(lina,'2026-12-06').lesson;
 assert.throws(()=>recordPlaybackInterval(emptyDay(),future.videos[0].id,0,1,100,lina,today,today),/VIDEO_NOT_TODAY/);
 assert.throws(()=>recordPlaybackInterval(emptyDay(),courses.en.days[0].videos[0].id,0,1,100,lina,today,today),/VIDEO_NOT_TODAY/);
 assert.throws(()=>recordPlaybackInterval(emptyDay(),lesson.videos[0].id,0,1,100,lina,today,'2026-12-06'),/DAY_CLOSED/);
});
test('three core videos earn points only after 90 percent of distinct playback time',()=>{
 const lina=profile(),lesson=programFor(lina,today).lesson;let day=emptyDay();
 day=addInterval(day,lesson.videos[0],lina,0,2.5);day=addInterval(day,lesson.videos[0],lina,0,2.5);assert.equal(score(day,lesson),0);
 day=watch90(day,lesson.videos[0],lina);assert.equal(score(day,lesson),10);assert.equal(complete(day,lesson),false);
 for(const video of lesson.videos.slice(1))day=watch90(day,video,lina);
 assert.equal(score(day,lesson),30);assert.equal(complete(day,lesson),true);
 assert.equal(score({...day,answer,submitted:true},lesson),30);
 assert.equal(score({watched:[],answer,submitted:true},lesson),0);
});
test('history begins at enrollment, records missed days and creates no fictional scores',()=>{
 const lina=profile(),leo=profile('leo',null),state={profiles:{lina,leo},days:{}};
 assert.equal(historyFor(state,lina,today).length,1);assert.equal(historyFor(state,leo,today).length,0);assert.ok(ranking(state,today).every(p=>p.points===0));
 const lesson=programFor(lina,today).lesson;state.days[today]={lina:{watched:lesson.videos.map(v=>v.id)}};
 assert.equal(ranking(state,today)[0].id,'lina');assert.equal(ranking(state,today)[0].points,30);assert.equal(ranking(state,today)[1].points,0);
 const history=historyFor(state,lina,'2026-12-07');assert.equal(history.length,3);assert.equal(history[1].closed,true);assert.equal(history[1].score,0);
 assert.equal(historyFor(state,lina,'2027-01-01').length,10);assert.equal(ranking(state,'2026-12-07','week')[0].points,0);
});
test('schedule follows Shanghai midnight and crosses month boundaries',()=>{
 assert.equal(currentDate(new Date('2026-12-05T15:59:00Z')),'2026-12-05');assert.equal(currentDate(new Date('2026-12-05T16:00:00Z')),'2026-12-06');assert.equal(shiftDate('2026-12-31',1),'2027-01-01');
});
test('passwords are salted hashes; a change requires the correct current password',async()=>{
 const a=await makeCredential('123456'),b=await makeCredential('123456');assert.notEqual(a.salt,b.salt);assert.notEqual(a.hash,b.hash);assert.equal(JSON.stringify(a).includes('123456'),false);
 assert.equal(await verifyPassword('123456',a),true);assert.equal(await verifyPassword('wrong-password',a),false);
 await assert.rejects(()=>changeCredential('wrong-password','new-password','new-password',a),/CURRENT_PASSWORD/);
 await assert.rejects(()=>changeCredential('123456','new-password','different',a),/PASSWORD_CONFIRMATION/);
 await assert.rejects(()=>changeCredential('123456','short','short',a),/PASSWORD_LENGTH/);
 const changed=await changeCredential('123456','new-password','new-password',a);assert.equal(changed.revision,2);assert.equal(await verifyPassword('123456',changed),false);assert.equal(await verifyPassword('new-password',changed),true);
});
test('login names ignore case and accents; profile usernames are constrained',()=>{
 assert.equal(loginKey(' Léo '),loginKey('leo'));assert.equal(loginKey('LINA'),loginKey('Lina'));assert.equal(validUsername('Lina_2026'),true);assert.equal(validUsername('<script>'),false);assert.equal(validUsername('a'),false);
});

test('English uses only the two approved channels, with no VOA videos',()=>{
 const videos=courses.en.days.flatMap(day=>day.videos),counts={};
 for(const video of videos){assert.equal(video.type,'youtube');assert.ok(['Comprehensible English','EnglishSponge'].includes(video.channel));assert.ok(!video.id.startsWith('voa-'));counts[video.channel]=(counts[video.channel]||0)+1;}
 assert.deepEqual(counts,{'EnglishSponge':10,'Comprehensible English':20});
});

test('course replacement archives previous work and preserves credentials and French progress',async()=>{
 const {upgradeEnglishCourse}=await import('../community/course-upgrade.js');const {default:previousDays}=await import('../community/previous-english.js');
 const original={version:2,profiles:{lina:profile(),leo:{...profile('leo','2026-12-01'),courseId:undefined,username:'Leo_custom',bio:'My profile',credential:{revision:4,hash:'local-test-hash'}}},days:{'2026-12-01':{leo:{watched:previousDays[0].videoIds,submitted:true,answer:'Hello, my name is Leo. I live in a city and I am learning English.'}},'2026-12-05':{lina:{watched:[courses.fr.days[0].videos[0].id],submitted:false,answer:'Mon brouillon'}}}};
 const snapshot=structuredClone(original),result=upgradeEnglishCourse(original,today),updated=result.state;
 assert.equal(result.changed,true);assert.deepEqual(original,snapshot);assert.deepEqual(updated.profiles.lina,original.profiles.lina);assert.deepEqual(updated.profiles.leo.credential,original.profiles.leo.credential);assert.equal(updated.profiles.leo.username,'Leo_custom');assert.equal(updated.profiles.leo.bio,'My profile');assert.equal(updated.profiles.leo.startedOn,null);assert.equal(updated.profiles.leo.courseId,courses.en.id);
 assert.deepEqual(updated.days[today].lina,original.days[today].lina);assert.equal(updated.days['2026-12-01'].leo,undefined);assert.equal(updated.courseArchives.leo[0].days[0].points,100);assert.deepEqual(updated.courseArchives.leo[0].days[0].record,original.days['2026-12-01'].leo);
 assert.equal(upgradeEnglishCourse(updated,today).changed,false);assert.equal(ranking(updated,today).find(p=>p.id==='leo').points,0);
});

test('fresh learner profiles do not restart or create an archive',async()=>{
 const {upgradeEnglishCourse}=await import('../community/course-upgrade.js');const state={profiles:{leo:profile('leo',null),lina:profile('lina',null)},days:{}};const result=upgradeEnglishCourse(state,today);assert.equal(result.changed,false);assert.equal(result.state.profiles.leo.startedOn,null);assert.equal(result.state.courseArchives,undefined);
});

test('each day adds one distinct long A2 bonus without replacing the three core videos',()=>{
 const all=Object.values(courses).flatMap(c=>c.days.flatMap(d=>[...d.videos,d.bonusVideo]));
 assert.equal(all.length,80);assert.equal(new Set(all.map(v=>v.id)).size,80);
 for(const c of Object.values(courses))for(const d of c.days){assert.equal(d.videos.length,3);assert.equal(d.bonusVideo.level,'A2');assert.equal(d.bonusVideo.optional,true);assert.equal(d.bonusVideo.points,20);assert.ok(d.bonusVideo.durationSeconds>=600);assert.ok(d.bonusVideo.levelBasis);}
});
test('bonus awards 20 once and core completion is independent',()=>{
 const p=profile(),lesson=programFor(p,today).lesson,id=lesson.bonusVideo.id;
 let record=watch90(emptyDay(),lesson.bonusVideo,p);
 assert.equal(score(record,lesson),20);assert.equal(complete(record,lesson),false);assert.equal(record.watched.length,0);
 record=watch90(record,lesson.bonusVideo,p);assert.equal(score(record,lesson),20);
 for(const video of lesson.videos)record=watch90(record,video,p);
 assert.equal(score(record,lesson),50);assert.equal(complete(record,lesson),true);
 const progressWithoutBonus={...record,videoProgress:{...record.videoProgress}};delete progressWithoutBonus.videoProgress[id];const noBonus={...progressWithoutBonus,bonusWatchedId:''};assert.equal(score(noBonus,lesson),30);assert.equal(complete(noBonus,lesson),true);
 const state={profiles:{lina:p},days:{[today]:{lina:record}}};assert.equal(historyFor(state,p,today)[0].complete,true);assert.equal(historyFor(state,p,today)[0].bonusPoints,20);assert.equal(ranking(state,today)[0].points,50);
});
test('bonus accepts only today’s selected video and preserves existing core records',()=>{
 const p=profile(),lesson=programFor(p,today).lesson,old={watched:lesson.videos.map(v=>v.id),answer,submitted:true};
 assert.equal(score(old,lesson),30);assert.equal(complete(old,lesson),true);
 assert.throws(()=>recordPlaybackInterval(old,courses.fr.days[1].bonusVideo.id,0,1,100,p,today,today),/VIDEO_NOT_TODAY/);
 assert.throws(()=>recordPlaybackInterval(old,lesson.bonusVideo.id,0,1,100,p,today,'2026-12-06'),/DAY_CLOSED/);
 assert.throws(()=>recordPlaybackInterval(old,lesson.bonusVideo.id,0,3,100,p,today,today),/INVALID_PLAYBACK_INTERVAL/);
 assert.equal(score({...old,bonusWatchedId:'invented'},lesson),30);
 const updated=recordPlaybackInterval(old,lesson.bonusVideo.id,0,2,lesson.bonusVideo.durationSeconds,p,today,today);assert.deepEqual(updated.watched,old.watched);assert.equal(updated.answer,answer);assert.equal(updated.bonusWatchedId,'');
});
