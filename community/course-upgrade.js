import courses from './courses.js?v=playback-tracking-1';
import previousDays,{previousEnglishId} from './previous-english.js';

// Preserve old work before assigning the replacement course. Credentials are untouched.
export function upgradeEnglishCourse(original,date){
 const existing=original.profiles?.leo;
 if(!existing||existing.courseId===courses.en.id)return {state:original,changed:false};
 const state=structuredClone(original),leo=state.profiles.leo;
 const archived=[];
 for(const [on,records] of Object.entries(state.days)){
  if(!records?.leo)continue;
  const index=leo.startedOn?Math.round((Date.parse(on+'T00:00Z')-Date.parse(leo.startedOn+'T00:00Z'))/86400000):-1;
  const lesson=previousDays[index],record=structuredClone(records.leo);
  const watched=[...new Set((record.watched||[]).filter(id=>lesson?.videoIds.includes(id)))];
  const points=watched.length*10+(record.submitted&&watched.length===3&&String(record.answer||'').trim().length>=(lesson?.minCharacters||40)?70:0);
  archived.push({date:on,title:lesson?.title||'Previous English lesson',record,points});
  delete records.leo;
 }
 if(archived.length){
  state.courseArchives||={};state.courseArchives.leo||=[];
  state.courseArchives.leo.push({courseId:previousEnglishId,startedOn:leo.startedOn,archivedOn:date,days:archived.sort((a,b)=>a.date.localeCompare(b.date))});
 }
 if(leo.startedOn){leo.startedOn=null;leo.courseNotice=true;}
 leo.courseId=courses.en.id;
 return {state,changed:true};
}
