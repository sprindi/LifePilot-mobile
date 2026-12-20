const themeKey='lifepilot:stories:night';
let night=false;
try{night=localStorage.getItem(themeKey)==='true'}catch{}
const themeButton=document.createElement('button');
themeButton.type='button';
themeButton.id='life-mode';
function applyMode(value){
  night=value;
  document.documentElement.classList.toggle('life-night',night);
  document.querySelector('meta[name=theme-color]')?.setAttribute('content',night?'#1b1922':'#f0ede8');
  themeButton.textContent=night?'☀ Day':'☾ Night';
  themeButton.setAttribute('aria-label',night?'Switch to day mode':'Switch to night mode');
  for(const reader of document.querySelectorAll('dialog.folio')){
    reader.classList.toggle('night',night);
    const mode=reader.querySelector('.reading-mode');
    if(mode){mode.textContent=night?'Day':'Night';mode.setAttribute('aria-label',themeButton.getAttribute('aria-label'))}
  }
}
themeButton.onclick=()=>{
  applyMode(!night);
  try{localStorage.setItem(themeKey,String(night))}catch{}
};
applyMode(night);
function placeMode(){
  const head=document.querySelector('.sidebar-head');
  if(!head)return;
  const mark=head.querySelector('.sidebar-mark');
  if(mark&&!mark.querySelector('.swift')){
    mark.innerHTML=`<svg class="swift" aria-hidden="true" viewBox="0 0 48 44">
      <circle class="sun" cx="34" cy="10" r="8"/>
      <path class="moon" d="M39 3a9 9 0 1 0 4 13A10 10 0 0 1 39 3Z"/>
      <path fill="currentColor" d="M1 11Q11 11 23 20L46 13 29 25Q21 38 5 41L17 28Z"/>
      <path class="wing" d="M2 3Q17 6 23 20L17 28Z"/>
      <path fill="var(--side)" d="m5 10 18 10-1 2Z M17 28l12-3-15 6Z"/>
    </svg>`;
  }
  if(document.querySelector('.phone-dock')){
    if(themeButton.parentNode!==head)head.querySelector('.brand').after(themeButton);
  }else if(themeButton.previousElementSibling!==head)head.after(themeButton);
}
const rail=document.querySelector('body>aside');
if(rail){new MutationObserver(placeMode).observe(rail,{childList:true,subtree:true});placeMode()}
// The PC and phone use the same progress records, separately laid out.
export function extras({model,read,write,plannerDialog,add,button,phone}){
 const panel=(title)=>{const d=plannerDialog(title,title);d.classList.add('lp-extra');d.dataset.device=phone?'phone':'pc';d.showModal();return d};
 const external=(parent,title,url)=>{if(!/^https:\/\//.test(url))return;const a=add(parent,'a',title+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a};
 const save=(id,value)=>write('paper-pages',{...read('paper-pages'),[id]:value});
 const get=id=>read('paper-pages')[id]||{};
 function news(){
 const d=panel('Briefings'),sources=Object.values(model.briefings||{}),filters=add(d,'div',undefined,'lp-switch'),list=add(d,'section');
 if(!sources.length){add(list,'p','No edition yet. Open LifePilot on your connected PC to refresh.');return}
 const draw=topic=>{
 for(const b of filters.children)b.setAttribute('aria-pressed',String(b.textContent===topic));
 list.replaceChildren();const seen=new Set();
 if(topic==='Brain')add(list,'p','Research coverage, not treatment advice. Check the study population, methods and limitations before drawing conclusions.');
 for(const s of sources.filter(s=>s.topic===topic)){
 add(list,'h3',s.source);add(list,'small',s.kind+' · '+(s.stale?'Last available':'Checked')+' '+(s.checked||'edition'));
 if(!s.items.length)add(list,'p','Feed unavailable. Retry after the next PC refresh.');
 for(const item of s.items){if(seen.has(item.url))continue;seen.add(item.url);
 const row=add(list,'article');add(row,'small',item.date);external(row,item.title,item.url)}
 }
 };
 for(const topic of new Set(sources.map(f=>f.topic)))button(filters,topic,()=>draw(topic));draw('Brain');
 }
 const drills=[
 ['Trace a save','Tapping Save changes the screen. A request then writes the task and returns its ID.','Which proves the server accepted it?','A successful response with the saved ID','A green animation','The UI can update before the request finishes. Confirm a successful response and reload by ID.'],
 ['Design for failure','An optimistic checkbox flips before the server replies. The network drops.','What should remain visible?','The edit with a pending indicator','An unconditional success badge','Keep the local intention and expose a retry so the user can recover.'],
 ['Prevent duplicates','A task reaches the server but its reply is lost.','How can the client retry safely?','Reuse an operation ID the server deduplicates','Create a new task ID on every retry','The server must recognize a repeated operation and return its previous result.'],
 ['Model ownership','Two people can give their tasks the same title.','Choose a stable record key.','Owner and task ID','Task title alone','Titles can change and collide. Enforce uniqueness separately from authorization.'],
 ['Separate responsibilities','Two screens calculate different daily limits.','Where should the rule live?','One shared rule enforced on write','Separate copies in screen labels','A consistent write boundary protects every client. A preview can reuse the rule.'],
 ['Protect private data','The browser sends a claimed owner ID with a note.','Which identity should authorize access?','The verified session identity','The ID supplied by the form','Check ownership on each read and write with server-enforced rules.'],
 ['Ship reversibly','An older cached phone build still reads the original field.','Which migration is safer?','Add the new field and keep compatibility first','Remove the old field immediately','Deploy compatible readers before retiring old data. Verify rollback.'],
 ['Test a boundary','A day accepts four new tasks.','Which cases reveal a limit error?','Try the fourth, fifth and an edit at four','Only test adding the first','Check allowed and rejected transitions plus edits that do not increase the count.'],
 ['Measure latency','Most saves take 100 ms. A small group takes ten seconds.','Which view exposes the slow group?','A distribution including high percentiles','Only the median','Measure the tail as well as the typical request. Segment by device and connection.'],
 ['Set a reliability target','A service targets 99.9% successful saves in 10,000 attempts.','How many failures fit that target?','10','100','0.1 percent of 10,000 is ten. Define what counts as a successful save.'],
 ['Scope caches','Two accounts request identical paths with different private results.','What protects their separation?','Avoid shared caching of private responses','Use the URL alone as a shared key','Private results need account isolation. Cache public resources independently.'],
 ['Evaluate a model','A prompt was improved using 20 known questions.','What provides stronger evidence of generalization?','A held-out set scored with the same rubric','Repeating the training questions','Separate tuning and evaluation. Inspect failures and report uncertainty.']
 ];
 function course(){
 const d=panel('Engineering workshop'),body=add(d,'section'),library=model.systemsLibrary;
 const tracks=['basics','frontend','apis','data','architecture','security','production','testing','performance','reliability','scaling','ai-systems'].map(id=>library.collections.find(c=>c.id===id));
 const state=i=>get('workshop:'+tracks[i].id);
 function index(){body.replaceChildren();add(body,'p','Generated practice · Original lessons and watch history stay separate. Try each case, then explain your reasoning from memory.');
 tracks.forEach((t,i)=>{const r=state(i);button(body,(i+1)+'. '+t.title+' · '+(!r.due?'Start':r.due<=Date.now()?'Review due':'Review '+new Date(r.due).toLocaleDateString()),()=>show(i)).className='lp-line'})}
 function show(i){body.replaceChildren();button(body,'‹ All topics',index);const t=tracks[i],[title,example,q,a,b,why]=drills[i];
 add(body,'h3',title);add(body,'small',i?'Suggested first · '+tracks[i-1].title:'Start here · No prerequisite');add(body,'p',example);
 button(body,'Open original lessons · '+t.videos.length,()=>{d.close();location.hash='systems/'+t.id});
 add(body,'h3',q);const answers=add(body,'div'),feedback=add(body,'p');feedback.setAttribute('role','status');
 for(const answer of (i%3===0||i%3===2?[b,a]:[a,b]))button(answers,answer,()=>{
 const ok=answer===a,old=state(i),stage=ok?Math.min(3,(old.stage||0)+(old.due>Date.now()?0:1)):0;
 const days=[0,1,3,7][stage];save('workshop:'+t.id,{stage,due:Date.now()+days*86400000});
 feedback.textContent=(ok?'Correct. ':'Try this again. ')+why+(ok?' Review in '+days+' day(s).':' Review due now.');
 answers.querySelectorAll('button').forEach(b=>{b.disabled=true;b.textContent=(b.textContent===a?'✓ ':'')+b.textContent});
 button(body,ok&&i<11?'Next case':'Back to topics',()=>ok&&i<11?show(i+1):index)
 }).className='lp-line';d.scrollTop=0}
 index()
 }
 async function stories(){
 const d=panel('Stories'),body=add(d,'section');let data=phone&&window.phoneAuth?.session?model.privateReader:null;
 if(!phone)try{const r=await fetch('/api/reading-room');if(r.ok)data=await r.json()}catch{}
 if(!data){add(body,'p','Connect the same LifePilot account as your PC. Open LifePilot there, then refresh here to receive the private reading shelf.');return}
 const art=(p,i)=>{
 const a=add(p,'div',undefined,'lp-art');a.innerHTML='<svg aria-hidden="true" viewBox="0 0 128 90"><rect width="128" height="90" fill="'+(i?'#184e4a':'#872f32')+'"/><circle cx="94" cy="24" r="16" fill="#ffdf82"/><path d="M0 73L25 55L43 68L57 49L93 69L128 52V90H0" fill="#091e3a"/>'+(i?'<path d="M8 0Q100 22 85 88M60 16L42 37" stroke="#ffe1a1" fill="none" stroke-width="3"/><path d="M42 36Q5 28 14 72Q50 63 42 36" fill="#ef9d41"/>':'<path d="M29 39h52v40H29z" fill="#efa854"/><path d="M55 79V39Q24 7 28 26T55 39Q77 8 80 26T55 39M23 43h64" stroke="#f9efdb" stroke-width="6" fill="none"/>')+'</svg>'
 };
 {
   d.classList.add('folio');
   const head=d.querySelector('header'), title=head.querySelector('h2');
   const mode=button(head,'Night',()=>themeButton.click());
   mode.className='reading-mode';
   head.insertBefore(mode,head.querySelector('button'));
   applyMode(night);
   let large=false, sound=false;
   d.addEventListener('keydown',e=>{
     if(e.target.closest('select,input,textarea')||e.altKey||e.ctrlKey||e.metaKey)return;
     const label={ArrowLeft:'Previous page',ArrowRight:'Next page'}[e.key];
     if(label){e.preventDefault();body.querySelector('[aria-label="'+label+'"]')?.click()}
   });
   function library(){
     body.replaceChildren();body.className='volumes';title.textContent='Stories';
     add(body,'div','中文短篇   /   SHORT FICTION','imprint');
     for(const [i,s] of data.stories.entries()){
       if(!s.lines.length)continue;
       const state=get('story:'+s.id);
       const cover=button(body,'',()=>readBook(s,state.at||0));
       cover.className='lp-cover';
       const jacket=add(cover,'span',undefined,'jacket');
       art(jacket,i);
       add(jacket,'span','卷 '+(i?'二':'一'));
       const info=add(cover,'span');
       add(info,'strong',s.title).lang='zh-Hans';add(info,'small',s.english);
       add(info,'span',state.at?'Continue →':state.finished?'Read again →':'Open book →','open-book');
     }
     const previews=add(body,'details');add(previews,'summary','Publisher previews');
     for(const s of data.stories)if(!s.lines.length)external(previews,s.title,s.source);
     d.scrollTop=0;
   }
   function readBook(s,at){
     const key='story:'+s.id, pages=[];
     let count=0;
     s.lines.forEach((line,i)=>{
       const size=line.reduce((a,[w])=>a+w.length,0);
       if(!i||s.chapters.some(c=>c.paragraph===i)||count+size>196){
         pages.push(i);count=0;
       }
       count+=size+10;
     });
     title.textContent=s.title;
     function turn(n){
       const index=pages.findLastIndex(x=>x<=n),start=pages[index],end=pages[index+1]??s.lines.length;
       const state={...get(key),at:n};save(key,state);
       body.replaceChildren();body.className='leaf';
       const tools=add(body,'div',undefined,'binding');
       button(tools,'‹ Shelf',library);
       const contents=add(tools,'select');contents.setAttribute('aria-label','Contents and bookmark');
       const chapter=s.chapters.filter(c=>c.paragraph<=start).at(-1);
       for(const c of s.chapters){
         const o=add(contents,'option',c.title);o.value=c.paragraph;o.selected=c===chapter;
       }
       if(state.mark!=null)add(contents,'option','Return to bookmark').value=state.mark;
       contents.onchange=()=>turn(+contents.value);
       const marked=state.mark>=start&&state.mark<end&&state.mark!=null;
       const mark=button(tools,marked?'◆':'◇',()=>{
         save(key,{...get(key),mark:marked?null:start});turn(n);
       });
       mark.setAttribute('aria-label',marked?'Remove bookmark':'Bookmark page');mark.setAttribute('aria-pressed',marked);
       const paper=add(body,'article',undefined,'lp-text');paper.lang='zh-Hans';
       paper.tabIndex=0;paper.setAttribute('aria-label',s.title+' · '+(index+1));
       if(start===chapter?.paragraph){
         const heading=add(paper,'div',chapter.title,'chapter-name');
         heading.lang='zh-Hans';
       }
       const gloss=add(body,'div',undefined,'word-note');gloss.hidden=true;
       const output=add(gloss,'output');output.setAttribute('aria-live','polite');
       let active;
       function dismiss(){gloss.hidden=true;active?.removeAttribute('data-active')}
       button(gloss,'×',dismiss).setAttribute('aria-label','Close definition');
       for(const line of s.lines.slice(start,end)){
         const para=add(paper,'p');
         for(const [word,py] of line){
           if(!py){para.append(word);continue}
           const w=add(para,'span',word,'token');
           w.setAttribute('role','button');w.tabIndex=0;
           w.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();w.click()}};
           w.onclick=()=>{
             if(w===active&&!gloss.hidden){dismiss();return}
             dismiss();active=w;w.dataset.active='';
             output.textContent=[word,py,data.lex[word]].filter(Boolean).join('  ·  ');
             gloss.hidden=false;w.scrollIntoView({block:'nearest'});
           };
           w.dataset.py=py;
         }
       }
       const pick=s.lines.slice(start,end).flat().find(([word,py])=>py&&word.length>1);
       if(pick){
         const recall=add(paper,'details');
         add(recall,'summary','Recall one phrase');
         add(recall,'div',pick[0]+' · Can you say it and explain it?');
         button(recall,'Reveal',()=>{dismiss();output.textContent=pick[1]+' · '+data.lex[pick[0]];gloss.hidden=false});
       }
       const nav=add(body,'div',undefined,'binding');
       const prev=button(nav,'‹',()=>turn(pages[index-1]));prev.disabled=!index;prev.setAttribute('aria-label','Previous page');
       const size=button(nav,'Aa',()=>{large=!large;format()});size.setAttribute('aria-label','Larger text');
       add(nav,'span',(index+1)+' / '+pages.length).setAttribute('aria-live','polite');
       const py=button(nav,'Pinyin',()=>{sound=!sound;format()});
       function format(){
         paper.classList.toggle('reading',sound);paper.classList.toggle('large',large);
         size.setAttribute('aria-pressed',large);py.setAttribute('aria-pressed',sound);
       }
       format();
       function next(){
         if(end<s.lines.length)turn(end);
         else{save(key,{...get(key),finished:true,at:0});library()}
       }
       const forward=button(nav,end===s.lines.length?'Finish':'›',next);
       if(end<s.lines.length)forward.setAttribute('aria-label','Next page');
       let origin;
       paper.ontouchstart=e=>{origin=e.touches.length===1?e.touches[0]:null};
       paper.ontouchend=e=>{
         if(!origin||e.touches.length)return;
         const t=e.changedTouches[0],dx=t.clientX-origin.clientX;
         if(Math.abs(dx)<64||Math.abs(dx)<2*Math.abs(t.clientY-origin.clientY))return;
         if(dx<0&&end<s.lines.length)next();
         if(dx>0&&index)turn(pages[index-1]);
       };
       d.scrollTop=0;paper.focus({preventScroll:true});
     }
     turn(at);
   }
   library();return;
 }
 }
 return {news,course,stories}
}
