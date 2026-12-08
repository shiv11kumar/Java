'use strict';
const course = JSON.parse(document.getElementById('materials').textContent);
const content = document.getElementById('content');
let language = 0;
try { language = localStorage.getItem('atlas-language') === 'hi' ? 1 : 0; } catch {}
const local = (en, hi) => language ? hi : en;
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paired = a => esc(a[language]);
const pad = n => String(n).padStart(2,'0');
const sections = {foundations:['Foundation notes','Detailed notes'],roadmap:['Roadmap','Roadmap'],start:['Prerequisites','Pehle kya aana chahiye'],sim:['Simulations','Animations'],cases:['Casebook','Design cases'],advanced:['Advanced studio','Advanced studio'],sources:['Sources','Sources']};
let frame = 0, variant = 0, timer = null;
function stop(){if(timer !== null) clearInterval(timer);timer=null;}
function phaseFor(n){return course.phases.find(p=>n>=p.first&&n<=p.last);}
function refs(keys){return '<div class="refs">'+keys.map(k=>{const s=course.refs[k];return '<a href="'+esc(s[1])+'" target="_blank" rel="noreferrer">'+esc(s[0])+' ↗</a>';}).join('')+'</div>';}
function back(){return '<a class="back" href="#roadmap">← '+local('Course roadmap','Course roadmap')+'</a>';}
function title(kicker,title,sub){return '<div class="lessonhead"><div class="kicker">'+kicker+'</div><h1>'+title+'</h1><p class="intro">'+sub+'</p></div>';}
function hero(){
 const labels=local(['Buyer A','Buyer B','Shared slot','1 owner'],['Buyer A','Buyer B','Shared slot','1 owner']);
 const nodes=[[10,9,89,37,labels[0]],[10,86,89,37,labels[1]],[147,45,95,40,labels[2]],[278,45,82,40,labels[3]]];
 return '<figure class="herofigure"><svg viewBox="0 0 373 136" role="img" aria-label="'+local('Both buyers compete for one shared slot. One owner wins.','Dono buyers ek shared slot maangte hain. Owner ek hi hoga.')+'"><defs><marker id="ar" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#abbff2"/></marker></defs><g fill="none" stroke="#abbff2" stroke-width="2" marker-end="url(#ar)"><path d="M100 28 H117 Q124 28 124 35 V58 Q124 65 131 65 H144"/><path d="M100 105 H117 Q124 105 124 98 V74 Q124 65 132 65 H144"/><path d="M242 65 H275"/></g>'+nodes.map((n,i)=>'<rect x="'+n[0]+'" y="'+n[1]+'" width="'+n[2]+'" height="'+n[3]+'" rx="7" fill="'+(i===3?'#bcead9':'#304d7c')+'" stroke="'+(i===3?'#bcead9':'#819bc6')+'"/><text x="'+(n[0]+n[2]/2)+'" y="'+(n[1]+n[3]/2+5)+'" text-anchor="middle" fill="'+(i===3?'#193d35':'#ffffff')+'" font-size="14" font-family="Arial" font-weight="600">'+n[4]+'</text>').join('')+'</svg><figcaption>'+local('Two simultaneous requests. Who owns the slot?','Do requests bilkul ek saath. Slot kiska hoga?')+'</figcaption></figure>';
}
function roadmap(){
 const cards=course.phases.map(p=>'<article class="phase" style="--accent:'+p.color+'"><div class="kicker">'+local('Weeks','Weeks')+' '+pad(p.first)+'–'+pad(p.last)+'</div><h3>'+paired(p.name)+'</h3><p>'+paired(p.output)+'</p><div class="pills">'+course.weeks.filter(w=>w.n>=p.first&&w.n<=p.last).map(w=>'<a class="pill" href="#week/'+w.n+'" aria-label="Week '+w.n+' · '+esc(w.title)+'" title="'+esc(w.title)+'">'+pad(w.n)+'</a>').join('')+'</div></article>').join('');
 return '<section class="hero"><div class="lead"><div class="eyebrow">Java · LLD · HLD</div><h1>'+local('From one object to a distributed system.','Ek object se distributed system tak.')+'</h1><p>'+local('Learn design by following a booking from its first Java object to its hardest failure cases.','Ek booking ko Java object se shuru karo. Phir dekho jab do servers, retries aur failures beech mein aate hain toh design kaise badalta hai.')+'</p><a class="primary" href="#start">'+local('Check prerequisites','Prerequisites dekho')+' →</a></div>'+hero()+'</section><div class="sectionhead"><h2>'+local('The 36-week route','36 hafton ka roadmap')+'</h2><p>'+local('Choose a week to see its diagram and exercise.','Diagram aur exercise ke liye week number chuno.')+'</p></div><div class="phasegrid">'+cards+'</div><section class="sectioncontent note">'+local('Study rhythm: six sessions of 100–120 minutes and one lighter 60–75 minute review per week. Weeks are study units. The next assigned day opens after a reviewer passes both your work and one Java DSA solution.','Har week chhe sessions 100–120 minute aur ek halka review 60–75 minute. Week ek study unit hai. Agla assigned day tab khulta hai jab reviewer learning task aur ek Java DSA solution dono PASS kare.')+'</section>';
}

const foundationQuestions = {
 '01-java': ['Which key finds the saved booking?', ['A new key with the same tenant and slot','A key with a different tenant','Any key with the same hash code'], 0, 'Record equality compares its components. Equal hashes alone are insufficient.'],
 '02-dsa': ['In Two Sum, when should you add the current value?', ['Before checking for its complement','After checking for its complement','Only after sorting'], 1, 'Checking first prevents using the current index twice.'],
 '03-concurrency': ['What does volatile alone guarantee for count++?', ['An atomic increment','Visibility of the variable, while increment is still non-atomic','A lock shared by servers'], 1, 'Increment still combines a read, modification and write.'],
 '04-sql': ['A and B claim the same slot. A rolls back. What may happen?', ['B can insert and commit','B must always fail','Both automatically commit'], 0, 'B waits for A; after rollback the conflicting tentative row is gone.'],
 '05-network-http': ['A client times out during POST. What can you infer?', ['The server definitely rolled back','The caller stopped waiting; the server may have committed','The server definitely returned 409'], 1, 'The response can be lost after commit.'],
 '06-spring': ['Where does the sample enforce one owner for a slot?', ['A controller variable','The PostgreSQL primary key','A browser clock'], 1, 'The shared unique key arbitrates competing inserts.'],
 '07-testing': ['Which experiment tests the real uniqueness constraint?', ['A mocked repository returning 409','Two real database sessions competing for the same key','A syntax-only check'], 1, 'The two-session test exercises the database boundary.']
};
function foundationQuiz(id){
 const q=foundationQuestions[id];
 return '<section class="card sectioncontent quiz"><h3>'+local('Check your understanding','Apni samajh check karo')+'</h3><p>'+esc(q[0])+'</p>'+q[1].map((answer,i)=>'<button class="secondary answer" data-answer="'+i+'">'+esc(answer)+'</button> ').join('')+'<p class="quiz-result" aria-live="polite"></p></section>';
}
function wireFoundationQuiz(id){
 const q=foundationQuestions[id];
 content.querySelectorAll('.answer').forEach(button=>button.onclick=()=>{
  const correct=Number(button.dataset.answer)===q[2];
  content.querySelector('.quiz-result').textContent=(correct ? local('Correct. ','Sahi. ') : local('Try again. ','Dobara socho. '))+(correct?q[3]:'');
 });
}
function foundations(id) {
 const selected=course.foundation.find(f=>f.id===id);
 const cards=course.foundation.map(f=>'<a class="pill" href="#foundations/'+esc(f.id)+'">'+esc(f.title)+'</a>').join('');
 if(!selected) return back()+title('Weeks 01–08',local('Detailed foundation notes','Detailed foundation notes'),local('Choose a category. Each chapter contains English definitions, Hinglish intuition, worked examples and exercises.','Category chuno. Har chapter mein English definitions, Hinglish samjhaav, examples aur exercises hain.'))+'<div class="pills">'+cards+'</div><section class="card sectioncontent"><h3>'+local('Practice with the API','API ke saath practice')+'</h3><p>'+local('Run the Spring booking API and observe two PostgreSQL requests competing for a slot.','Spring booking API chalao aur do PostgreSQL requests ko ek slot ke liye compete karte dekho.')+'</p><a href="labs/booking-api/README.md">'+local('Open lab instructions','Lab instructions kholo')+' →</a></section>';
 return back()+'<p><a href="#foundations">← '+local('All categories','Saari categories')+'</a></p><div class="pills">'+cards+'</div><article class="card sectioncontent notes">'+selected.html+'</article><aside class="weekaside sectioncontent"><figure>'+course.weeks[[0,2,3,4,5,6,7][Number(id.slice(0,2))-1]].svg+'<figcaption>'+local('A related visual from the weekly lesson','Weekly lesson ka related diagram')+'</figcaption></figure></aside>'+foundationQuiz(id);
}

function capacity(){
 return '<section class="sectioncontent card"><h3>'+local('Size the redirect path','Redirect path ka load gino')+'</h3><p>'+local('Assume 864,000 reads/day and 2 kB of payload per response. Change the peak multiplier.','Roz 8.64 lakh reads aur har reply mein 2 kB payload maano. Peak multiplier badal kar dekho.')+'</p><label for="peak">'+local('Peak multiplier','Peak multiplier')+' <output id="peakvalue" for="peak"></output></label><br><input id="peak" type="range" min="1" max="30" value="12" style="width:min(340px,100%)"><p class="math" id="sizingresult" aria-live="polite"></p></section>';
}
function wireCapacity(){
 const peak=document.getElementById('peak');
 function calculate(){const ratio=Number(peak.value);document.getElementById('peakvalue').textContent=ratio+'×';document.getElementById('sizingresult').textContent='10 avg RPS × '+ratio+' = '+10*ratio+' peak RPS · '+20*ratio+' kB/s';}
 peak.oninput=calculate;calculate();
}
function week(n){
 const w=course.weeks[n-1],p=phaseFor(n);
 const sim=course.sims.find(s=>s.week===n || (n===33&&s.week===5));
 return back()+title('Week '+pad(n)+' / '+paired(p.name),esc(w.title),paired(w.q))+
 '<div class="weekgrid"><section class="card"><div class="kicker">'+local('Definition','Concept')+'</div><p>'+paired(w.definition)+'</p><div class="rule"></div><div class="kicker">'+local('Worked example','Ek example')+'</div><p>'+paired(w.example)+'</p></section><aside class="weekaside"><figure>'+w.svg+'<figcaption>'+paired(w.q)+'</figcaption></figure></aside></div>'+
 (n<=8?'<p><a class="secondary" href="#foundations">'+local('Open detailed category notes','Detailed category notes kholo')+' →</a></p>':'')+(n===19?capacity():'')+'<section class="sectioncontent card"><h3>'+local('Try it','Khud karo')+'</h3><p>'+paired(w.task)+'</p>'+(sim?'<a href="#sim/'+sim.id+'">'+local('Open the interactive trace','Interactive trace kholo')+' →</a>':'')+'</section><details class="check"><summary>'+local('Check your reasoning','Apna reasoning check karo')+'</summary><div>'+paired(w.answer)+'</div></details><h3>'+local('Read alongside this week','Is week ki reading')+'</h3>'+refs(w.refs)+'<div class="wrapup">'+(n>1?'<a class="secondary" href="#week/'+(n-1)+'">← '+local('Week','Week')+' '+pad(n-1)+'</a>':'<span></span>')+(n<36?'<a class="secondary" href="#week/'+(n+1)+'">'+local('Preview week','Week preview')+' '+pad(n+1)+' →</a>':'<a class="primary" href="#cases">'+local('Open casebook','Casebook kholo')+' →</a>')+'</div>';
}
function start(){
 const cards=course.start.map((s,i)=>'<article class="card"><div class="kicker">'+local('Practice in week','Practice week')+' '+esc(s.week)+'</div><h3>'+esc(s.title)+'</h3><p>'+paired(s.learn)+'</p><div class="rule"></div><p><span class="topic">'+local('Readiness check. ','Khud ko test karo. ')+'</span>'+paired(s.test)+'</p>'+refs(s.refs)+'</article>').join('');
 const views='<div class="grid"><article class="card"><h3>Low-level design · LLD</h3><p>'+local('Design the internals of a module: its types, contracts and legal state changes. In a booking module, which method can move a seat from HELD to SOLD?','Ek module ke types, contracts aur legal state changes tay karo. Booking module mein kaunsa method seat ko HELD se SOLD karega?')+'</p></article><article class="card"><h3>High-level design · HLD</h3><p>'+local('Design the services, data owners and communication paths. If two servers both accept booking requests, where can a single slot have exactly one owner?','Services, data owners aur request ka raasta design karo. Do servers booking lete hain toh slot ki ek hi ownership kahan enforce hogi?')+'</p></article></div><h2>'+local('Readiness checks','Readiness checks')+'</h2>';
 return back()+title(local('Starting point','Shuruaat'),local('What to know first','Shuru karne se pehle'),local('Start from zero with weeks 1–8. These checks tell you where to spend practice time. Estimation has its own bridge before HLD.','Beginner ho toh weeks 1–8 se shuru karo. Ye checks batayenge kahan zyada practice chahiye. Estimation ka bridge HLD se pehle hai.'))+views+'<div class="grid">'+cards+'</div><div class="wrapup"><a class="primary" href="#week/1">'+local('Open week 01','Week 01 kholo')+' →</a><a href="#sim/1">'+local('See the Java lock simulation','Java lock ka animation dekho')+' →</a></div>';
}
function casebook(){
 return back()+title(local('Applied practice','Practice'),local('Six design briefs','Chhe design cases'),local('Try the prompt on a blank page. Open the brief to compare the contract, numbers and failure path.','Pehle khaali page par design banao. Phir brief kholkar contract, numbers aur failure path compare karo.'))+course.cases.map(c=>'<details class="case"><summary>'+paired(c.name)+' · '+local('Weeks','Weeks')+' '+esc(c.week)+'</summary><div>'+['scope','contract','walk','change'].map((k,i)=>'<p><span class="topic">'+local(['Scope. ','Contract. ','Worked trace. ','Change request. '][i],['Scope. ','Contract. ','Example. ','Nayi condition. '][i])+'</span>'+paired(c[k])+'</p>').join('')+refs(c.refs)+'</div></details>').join('')+'<section class="sectioncontent card"><h3>'+local('Interview practice','Interview practice')+'</h3><p>'+local('LLD · 60 min: clarify 5, model 10, contracts 10, code 25, tests and defense 10. HLD · 45 min: scope 5, size 5, API/data 8, trace 12, failure deep dive 12, recap 3.','LLD · 60 min: scope 5, model 10, contract 10, code 25, tests aur defense 10. HLD · 45 min: scope 5, sizing 5, API/data 8, flow 12, failure ki jaanch 12, recap 3.')+'</p></section>';
}
function advanced(){return back()+title(local('After the core HLD units','Core HLD ke baad'),local('Advanced design studio','Advanced design studio'),local('Change one assumption in a familiar design. Use a trace or a measurement to defend the new choice.','Ek familiar design ki ek assumption badlo. Naya decision trace ya measurement se defend karo.'))+course.advanced.map((a,i)=>'<details class="case"><summary>'+paired(a.name)+'</summary><div><p>'+paired(a.learn)+'</p><p><span class="topic">'+local('Exercise. ','Practice. ')+'</span>'+paired(a.task)+'</p>'+refs(a.refs)+'</div></details>').join('');}
function sources(){return back()+title(local('Research notes','Research notes'),local('Engineering references','Engineering references'),local('Each entry names a reading task. The source pages are in English. The course examples and simulations are original teaching material.','Har source ke saath reading task hai. Source pages English mein hain. Course ke examples aur animations is course ke liye likhe gaye hain.'))+'<div class="sources">'+Object.values(course.refs).map(s=>'<div class="source"><a href="'+esc(s[1])+'" target="_blank" rel="noreferrer">'+esc(s[0])+' ↗</a><p>'+esc(s[2])+'</p></div>').join('')+'</div>';}
function simPage(s){
 return back()+title(local('Interactive lab','Interactive lab')+' / '+local('Week','Week')+' '+pad(s.week),paired(s.name),local('Choose an outcome. Step through the messages and identify the moment the guarantee changes.','Ek outcome chuno. Har message ke saath dekho guarantee kis kadam par badalti hai.'))+'<div class="toolbar"><label for="simselect">'+local('Simulation','Animation')+'</label><select id="simselect">'+course.sims.map(a=>'<option value="'+a.id+'" '+(a.id===s.id?'selected':'')+'>'+pad(a.id)+' · '+paired(a.name)+'</option>').join('')+'</select></div><div class="tabs" role="group" aria-label="Scenario">'+s.variants.map((v,i)=>'<button data-variant="'+i+'" aria-pressed="'+(i===variant)+'">'+paired(v.name)+'</button>').join('')+'</div><div class="simframe"><div id="stage"></div><div id="description" aria-live="polite"></div><div class="buttons"><button id="prev">← '+local('Back','Peechhe')+'</button><button id="play" class="go"></button><button id="next">'+local('Step','Agla step')+' →</button><button id="reset">'+local('Reset','Shuru se')+'</button></div></div><a href="#week/'+s.week+'">'+local('Read the related lesson','Iska lesson padho')+' →</a>';
}
function draw(s){
 const frames=s.variants[variant].frames;
 const W=s.nodes.length*148,H=62+frames.length*46;
 const x=i=>74+i*148;
 const svg=['<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+paired(s.name)+'"><defs><marker id="arrow" viewBox="0 0 8 8" markerWidth="6" markerHeight="6" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8" fill="#254ec7"/></marker></defs>'];
 s.nodes.forEach((name,i)=>svg.push('<line x1="'+x(i)+'" y1="37" x2="'+x(i)+'" y2="'+(H-8)+'" stroke="#a9b6d1" stroke-dasharray="3 4"/><rect x="'+(x(i)-65)+'" y="6" width="130" height="32" rx="6" fill="#203965"/><text x="'+x(i)+'" y="27" text-anchor="middle" font-size="14" font-family="Arial" fill="white">'+esc(name)+'</text>'));
 frames.slice(0,frame+1).forEach((f,i)=>{const y=75+i*46, direction=Math.sign(f.to-f.from),a=x(f.from)+direction*6,b=x(f.to)-direction*8;
 svg.push('<g opacity="'+(i===frame?1:0.56)+'"><line class="'+(i===frame?'motionline':'')+'" x1="'+a+'" y1="'+y+'" x2="'+b+'" y2="'+y+'" stroke="#254ec7" stroke-width="2.5" marker-end="url(#arrow)"/><text x="'+((a+b)/2)+'" y="'+(y-8)+'" text-anchor="middle" font-weight="600" font-size="12" font-family="Arial" fill="#172f61">'+esc(f.label)+'</text></g>');});
 document.getElementById('stage').innerHTML=svg.join('')+'</svg>';
 document.getElementById('description').innerHTML='<div class="stepinfo">'+local('STEP','STEP')+' '+(frame+1)+' / '+frames.length+'</div><p class="simtext">'+paired(frames[frame].caption)+'</p>';
 document.getElementById('prev').disabled=frame===0;document.getElementById('next').disabled=frame===frames.length-1;
 document.getElementById('play').textContent=timer!==null?local('Pause','Roko'):frame===frames.length-1?local('Replay','Phir chalao'):local('Play','Chalao');
}
function wireSim(s){
 const frames=s.variants[variant].frames;
 const move=n=>{stop();frame=Math.max(0,Math.min(frames.length-1,n));draw(s);};
 document.getElementById('simselect').onchange=e=>location.hash='sim/'+e.target.value;
 content.querySelectorAll('[data-variant]').forEach(b=>b.onclick=()=>{stop();variant=Number(b.dataset.variant);frame=0;render(false,false);});
 document.getElementById('next').onclick=()=>move(frame+1);document.getElementById('prev').onclick=()=>move(frame-1);document.getElementById('reset').onclick=()=>move(0);
 document.getElementById('play').onclick=()=>{if(timer!==null){stop();draw(s);return;}if(frame===frames.length-1)frame=0;timer=setInterval(()=>{frame++;if(frame>=frames.length-1)stop();draw(s);},2200);draw(s);};draw(s);
}
function render(reset=true,scroll=true){
 stop();if(reset){variant=0;frame=0;}let [page,arg]=location.hash.slice(1).split('/');if(!page)page='roadmap';
 const active=page==='week'?'roadmap':Object.hasOwn(sections,page)?page:'roadmap';
 document.documentElement.lang=language?'hi-Latn':'en';
 document.getElementById('en').setAttribute('aria-pressed',String(!language));document.getElementById('hi').setAttribute('aria-pressed',String(!!language));
 document.getElementById('nav').innerHTML=Object.entries(sections).map(([id,name])=>'<a href="#'+id+'" '+(id===active?'aria-current="page"':'')+'>'+paired(name)+'</a>').join('');
 let html,sim;
 if(page==='foundations')html=foundations(arg);
 else if(page==='week' && course.weeks[Number(arg)-1])html=week(Number(arg));
 else if(page==='start')html=start();else if(page==='cases')html=casebook();else if(page==='advanced')html=advanced();else if(page==='sources')html=sources();
 else if(page==='sim'){sim=course.sims.find(s=>s.id===Number(arg))||course.sims[0];html=simPage(sim);}else html=roadmap();
 content.innerHTML=html;if(page==='foundations' && foundationQuestions[arg])wireFoundationQuiz(arg);if(sim)wireSim(sim);if(document.getElementById('peak'))wireCapacity();if(scroll)window.scrollTo(0,0);
}
for(const [i,id] of ['en','hi'].entries())document.getElementById(id).onclick=()=>{language=i;try{localStorage.setItem('atlas-language',i?'hi':'en');}catch{}render(false,false);};
window.addEventListener('hashchange',()=>{render();content.focus({preventScroll:true});});render();
