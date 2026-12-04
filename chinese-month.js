import {localDay,taskChange,taskPart,scheduledTasks} from './planner.js';
export function monthDays(month){
 if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(month))throw Error('Choose a valid month');
 const [year,m]=month.split('-').map(Number);return new Date(Date.UTC(year,m,0)).getUTCDate();
}
export function syncChineseMonth(state,catalog,{now=new Date(),schedule}={}){
 const today=localDay(now),month=today.slice(0,7);
 const previous=state.chineseSchedule||{start:'19:00',end:'20:30',dailyLimit:3,reminders:true,revision:0};
 const config={...previous,...schedule};
 if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(config.start)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(config.end)||config.end<=config.start||!Number.isInteger(config.dailyLimit)||config.dailyLimit<1||config.dailyLimit>3||typeof config.reminders!=='boolean')throw Error('Choose a same-day study window and 1–3 videos');
 if(schedule&&schedule.revision!==previous.revision){const e=Error('Study time changed elsewhere. Reopen settings and try again.');e.status=409;throw e;}
 if(schedule)config.revision=previous.revision+1;
 state.chineseSchedule=config;
 const minutes=(Number(config.end.slice(0,2))*60+Number(config.end.slice(3)))-(Number(config.start.slice(0,2))*60+Number(config.start.slice(3)));
 for(let day=1;day<=monthDays(month);day++){
  const date=month+'-'+String(day).padStart(2,'0'),id='chinese-'+date,old=state.tasks.find(t=>t.id===id),entry=catalog.days.find(d=>d.day===day);
  if(!entry)throw Error('Missing Chinese day '+day);
  if(state.deletedTasks?.[id])continue;
  if(!old&&scheduledTasks(state.tasks,date).length>=4){state.chineseSessions||={};state.chineseSessions[id]||={id,date,chineseDay:day,chineseMonth:month,chineseVideoIds:entry.videos.slice(0,config.dailyLimit).map(v=>v.id),chineseWatched:[],done:false,playlistOnly:true,revision:1};continue;}
  if(old&&(!schedule||old.done||old.archived||old.date<today))continue;
  const task={...old,id,date,title:'Chinese · Day '+day+' · '+entry.title,kind:'task',group:'chinese',sticker:old?.sticker||'chinese',minutes:Math.min(720,minutes),done:old?.done||false,archived:old?.archived||false,startTime:config.start,endTime:config.end,notifyAtStart:config.reminders,chineseDay:day,chineseMonth:month,chineseVideoIds:entry.videos.slice(0,config.dailyLimit).map(v=>v.id),chineseWatched:old?.chineseWatched||[],notes:entry.videos.slice(0,config.dailyLimit).map(v=>v.title).join('\n'),revision:(old?.revision||0)+1,updatedAt:now.toISOString()};
  task.chineseWatched=task.chineseWatched.filter(id=>task.chineseVideoIds.includes(id));task.done=task.chineseVideoIds.every(id=>task.chineseWatched.includes(id));task.part=taskPart(task);const updated=taskChange(task,old,now);if(old)state.tasks[state.tasks.indexOf(old)]=updated;else state.tasks.push(updated);
 }
 return state;
}
