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
 function shelf(){body.replaceChildren();data.stories.forEach((s,i)=>{
 if(!s.lines.length){external(body,s.title+' · Publisher preview',s.source);return}
 const state=get('story:'+s.id),b=button(body,'',()=>page(s,state.at||0));b.className='lp-cover';art(b,i);
 const span=add(b,'span');add(span,'strong',s.title);add(span,'small',s.english);add(span,'small',state.finished?'Finished · Revisit':state.at?'Resume · '+(state.at+1)+' / '+s.lines.length:s.lines.length+' paragraphs')
 });add(body,'p','Tap a word for pinyin and possible meanings. Automated readings and CC-CEDICT glosses can vary by context.')}
 function page(s,n){
 const key='story:'+s.id,state=get(key);state.at=n;save(key,state);body.replaceChildren();
 const top=add(body,'div',undefined,'lp-switch');button(top,'‹ Shelf',shelf);
 const choices=add(top,'select');choices.setAttribute('aria-label','Chapter');for(const c of s.chapters){const o=add(choices,'option',c.title);o.value=c.paragraph;if(c.paragraph<=n)o.selected=true}choices.onchange=()=>page(s,Number(choices.value));
 const mark=button(top,state.mark===n?'★ Saved':'☆ Mark',()=>{state.mark=state.mark===n?null:n;save(key,state);mark.textContent=state.mark===n?'★ Saved':'☆ Mark'});
 if(state.mark!=null&&state.mark!==n)button(top,'Go to '+(state.mark+1),()=>page(s,state.mark));
 const article=add(body,'article',undefined,'lp-text');article.lang='zh-Hans';
 const gloss=add(body,'output','Tap a word to see its reading.','lp-gloss');gloss.setAttribute('aria-live','polite');
 for(const [word,py] of s.lines[n]){
 if(!py){article.append(word);continue}
 const w=button(article,word,()=>{gloss.textContent=word+'  '+py+'  ·  '+data.lex[word]});w.dataset.py=py;
 }
 const nav=add(body,'div',undefined,'lp-switch');button(nav,'‹ Back',()=>page(s,n-1)).disabled=n===0;
 add(nav,'span',(n+1)+' / '+s.lines.length);
 button(nav,'Pinyin',()=>article.classList.toggle('reading'));
 button(nav,n+1===s.lines.length?'Finish':'Next ›',()=>{if(n+1<s.lines.length)page(s,n+1);else{state.finished=true;state.at=0;save(key,state);shelf()}});
 const practice=add(body,'details');add(practice,'summary','Recall one phrase');const pick=s.lines[n].find(([w,py])=>py&&w.length>1);if(pick){add(practice,'p','Say '+pick[0]+' aloud. What did it mean here?');button(practice,'Reveal',()=>{gloss.textContent=pick[1]+' · '+data.lex[pick[0]]})}
 d.scrollTop=0
 }
 shelf()
 }
 return {news,course,stories}
}
