const paths={
today:'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1',
saved:'M6 21V5q0-2 2-2h8q2 0 2 2v16l-6-4Z',
flame:'M12 22c-6 0-9-6-6-12 0 2 2 3 2 3S7 7 13 2c0 5 6 7 6 13 0 4-3 7-7 7Z',
settings:'M10 2h4l.6 2.4 2.2 1.2 2.4-.6 2 3.5-1.8 1.9v3.2l1.8 1.9-2 3.5-2.4-.6-2.2 1.2L14 22h-4l-.6-2.4-2.2-1.2-2.4.6-2-3.5 1.8-1.9v-3.2L2.8 8.5l2-3.5 2.4.6 2.2-1.2ZM15.5 12a3.5 3.5 0 1 0-7 0 3.5 3.5 0 1 0 7 0',
left:'m14 6-6 6 6 6',right:'m10 6 6 6-6 6',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
shots:'M3 7h12a2 2 0 0 1 2 2v8H3ZM17 11l5-3v8l-5-3Z',
face:'M3 3l18 18M10 4a4 4 0 0 1 6 5M8 8a4 4 0 0 0 4 4M4 21v-2q0-4 5-4h6m4 1q1 1 1 3',
play:'M6 4.8Q6 3 8 4l12 7q1.5 1 0 2L8 20q-2 1-2-.8Z',
swap:'M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2q3 0 5-4m4-5q2-3 4-3h3m-3-3 3 3-3 3',
check:'m5 12 5 5L20 7',close:'M6 6l12 12M18 6 6 18',pause:'M8 5v14M16 5v14',
edit:'m4 20 4-1L21 6l-3-3L5 16ZM15 6l3 3',
phone:'M7 2h10q1 0 1 2v16q0 2-2 2H8q-2 0-2-2V4q0-2 1-2M11 19h2',
list:'M9 6h12M9 12h12M9 18h12M3 5l1 1 2-2m-3 7 1 1 2-2m-3 7 1 1 2-2',
chart:'M4 20v-6m5 6V9m6 11V4m5 16V8',cut:'M9 6a3 3 0 1 0-6 0 3 3 0 1 0 6 0M9 18a3 3 0 1 0-6 0 3 3 0 1 0 6 0M8 8l13 12M8 16 21 4',
wide:'M2 9V4h6m8 0h6v5M2 15v5h6m8 0h6v-5M6 16l5-6 3 3 2-2 3 5Z',detail:'M2 9V4h6m8 0h6v5M2 15v5h6m8 0h6v-5M16 12a4 4 0 1 0-8 0 4 4 0 0 0 8 0',move:'M2 9V4h6m8 0h6v5M2 15v5h6m8 0h6v-5M5 12h14m-4-4 4 4-4 4'
}
const icon=(n,s=20,fill=false)=>'<svg aria-hidden="true" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>'
const $=s=>document.getElementById(s), main=$('main'),modal=$('modal')
const fmt=(d,o)=>d.toLocaleDateString('en-GB',o),key=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'), date=k=>new Date(k+'T12:00:00'), add=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12), today=()=>add(new Date(),0)
let db=JSON.parse(localStorage.getItem('daily-take-v1')||'null')||{days:{},saved:[],start:key(today()),phone:'Redmi Note 14 Pro',app:'Edits by Instagram',goal:7},day=today(),page=0,month=day,notice
const save=()=>{localStorage.setItem('daily-take-v1',JSON.stringify(db))},rec=d=>db.days[key(d)]||{},idx=d=>rec(d).id??((Math.round((d-date(db.start))/86400000)%ideas.length+ideas.length)%ideas.length),current=()=>db.days[key(day)]??={id:idx(day)},done=d=>!!rec(d).done,esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const btn=(i,label,click,cls='square')=>`<button class="${cls}" aria-label="${label}" title="${label}" onclick="${click}">${icon(i)}</button>`
function toast(s){$('toast').textContent=s;$('toast').classList.add('show');clearTimeout(notice);notice=setTimeout(()=>$('toast').classList.remove('show'),2600)}
function go(p){page=p;if(!p)day=today();if(p===1)month=day;render();scrollTo(0,0)}
function openDay(k){day=date(k);page=0;render();scrollTo(0,0)}
function render(){
$('settings').innerHTML=icon('settings',21)
$('nav').innerHTML=['Today','Calendar','Saved'].map((v,i)=>`<button class="${page===i?'active':''}" onclick="go(${i})">${icon(v.toLowerCase(),18)}${v}</button>`).join('')
let n=0,d=done(today())?today():add(today(),-1);while(done(d)){n++;d=add(d,-1)}
$('streak').innerHTML=icon('flame',21,true)+n+' day streak'
if(page===1)return calendar()
if(page===2)return saved()
let id=idx(day),a=ideas[id],r=rec(day),checks=r.checks||[],count=checks.filter(Boolean).length,b=db.saved.includes(id),now=key(day)===key(today()),future=key(day)>key(today())
main.innerHTML=`<div class="heading"><h1>${now?"Today’s challenge":future?"Upcoming challenge":"Past challenge"}</h1><div class="date">${btn('left','Previous day','shiftDay(-1)')}<button onclick="go(1)">${icon('calendar',17)}${fmt(day,{weekday:'short',day:'numeric',month:'short',year:'numeric'})}</button>${btn('right','Next day','shiftDay(1)')}</div></div>
<section class="hero ${id?'other':''}">${btn('saved',b?'Remove from saved':'Save challenge','bookmark('+id+')','mark '+(b?'marked':''))}
<div class="meta">${icon('clock',17)} 15 min <i></i>${icon('shots',19)} 3 shots <i></i>${icon('face',17)} Faceless</div>
<h2>${a[0]}</h2><p>${a[1]}</p><div class="actions"><button class="primary" onclick="${future?'choose()':r.done?'undo()':'session()'}">${icon(future?'calendar':r.done?'check':'play',17,!r.done&&!future)}${future?'Plan challenge':r.done?'Completed':r.started?'Resume session':'Start challenge'}</button>${future?'':`<button class="glass" onclick="choose()">${icon('swap',18)}Swap</button>`}</div></section>
<div class="grid"><div><section class="card shots"><div class="row"><h3>Shot list</h3><span class="count">${count} of 3 shots</span></div>
${a.slice(2,5).map((v,i)=>{let [name,desc]=v.split('|');return `<button class="shot ${checks[i]?'checked':''}" role="checkbox" aria-checked="${!!checks[i]}" onclick="toggle(${i})" ${future?'disabled':''}><span class="tile">${icon(['wide','detail','move'][i],26)}</span><span class="copy"><strong>${name}</strong><span>${desc}</span></span><span class="box">${checks[i]?icon('check',16):''}</span></button>`}).join('')}</section>
<section class="card edit"><h3>${icon('cut')} The edit</h3><p>${a[5]}</p><p>Trim to 8–15 seconds in ${esc(db.app)} and export in 9:16.</p>${future?'':`<button class="primary" onclick="${r.done?'undo()':'complete()'}" ${count<3?'disabled':''}>${icon('check',18)}${r.done?'Reopen challenge':'Mark edit complete'}</button>`}</section></div>
<aside>${week()}<section class="card setup"><div class="row"><h3>Camera setup</h3>${btn('edit','Edit setup','settings()')}</div><p>${icon('phone')}${esc(db.phone)}</p><p>${icon('shots')}1080p · 30 fps · 9:16</p><p>${icon('cut')}${esc(db.app)}</p></section></aside></div>`
}
function shiftDay(n){day=add(day,n);render()}
function week(){
let start=add(day,-((day.getDay()+6)%7)),days=Array.from({length:7},(_,i)=>add(start,i)),n=days.filter(done).length
return `<section class="card week"><div class="row"><h3>${days.some(d=>key(d)===key(today()))?'This week':'Week of '+fmt(start,{day:'numeric',month:'short'})}</h3>${btn('calendar','Open calendar','go(1)')}</div><div class="days">${days.map(d=>`<button class="${key(d)===key(day)?'selected ':''}${done(d)?'finished':''}" onclick="openDay('${key(d)}')" aria-label="${d.toDateString()}${done(d)?', completed':''}">${fmt(d,{weekday:'short'})}<span>${done(d)?icon('check',18):d.getDate()}</span></button>`).join('')}</div><div class="track"><div style="width:${Math.min(100,n*100/db.goal)}%"></div></div><div class="row small"><span>${n} of ${db.goal} challenges completed</span><b>${Math.min(100,Math.round(n*100/db.goal))}%</b></div></section>`
}
function toggle(i){let r=current();r.checks??=[];r.checks[i]=!r.checks[i];if(!r.checks[i])r.done=false;save();render();if(modal.open)session()}
function complete(){let r=current();if(r.checks?.filter(Boolean).length!==3)return;r.done=true;r.until=null;save();modal.close();render();toast('Challenge complete! Your week is updated.')}
function undo(){show('Completed challenge','<p>This edit is counted in your weekly progress. Reopen it to keep working with your shot list intact.</p><button class="primary" onclick="current().done=false;save();modal.close();render()">Reopen challenge</button>')}
function bookmark(id){let i=db.saved.indexOf(id);if(i<0)db.saved.push(id);else db.saved.splice(i,1);save();render();toast(i<0?'Added to Saved':'Removed from Saved')}
function show(title,body){modal.innerHTML=`<div class="row"><h3 id="dialogtitle">${title}</h3>${btn('close','Close','modal.close()')}</div>`+body;if(!modal.open)modal.showModal()}
modal.onclick=e=>{if(e.target===modal&& (e.clientX<modal.getBoundingClientRect().left||e.clientX>modal.getBoundingClientRect().right||e.clientY<modal.getBoundingClientRect().top||e.clientY>modal.getBoundingClientRect().bottom))modal.close()}
function choose(){show('Choose a challenge',`<p>For ${day.toDateString()}</p>`+ideas.map((a,i)=>`<button class="choice" onclick="assign(${i})"><strong>${a[0]}${idx(day)===i?' · Selected':''}</strong>${a[1]}</button>`).join(''))}
function assign(i,confirmed=false){let r=rec(day);if(i===idx(day)){modal.close();render();return}if(!confirmed&&(r.started||r.checks?.some(Boolean)||r.done)){show('Replace challenge?',`<p>Switching to ${ideas[i][0]} clears the shots, timer and completion for this date.</p><button class="primary" onclick="assign(${i},true)">Replace challenge</button>`);return}db.days[key(day)]={id:i};save();modal.close();render();toast('Challenge set for '+fmt(day,{day:'numeric',month:'short'}))}
function session(){let r=current(),a=ideas[r.id];if(!r.started){r.started=true;r.until=Date.now()+900000;save();render()}
show(a[0],`<div class="timer"><b id="time"></b><button id="pause" onclick="pauseTimer()"></button><button onclick="resetTimer()">Reset</button></div><p>Allow 10 minutes to shoot and 5 minutes to edit.</p>`+document.querySelector('.shots').innerHTML+`<h3>The edit</h3><p>${a[5]} Export in 9:16.</p><button class="primary" onclick="complete()" ${(r.checks||[]).filter(Boolean).length<3?'disabled':''}>Mark edit complete</button>`);tick()}
function remaining(r){return r.until?Math.max(0,r.until-Date.now()):r.left??900000}
function tick(){if(!modal.open||!$('time'))return;let r=rec(day),s=Math.ceil(remaining(r)/1000);$('time').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');$('pause').textContent=s?r.until?'Pause':'Resume':'Time’s up';$('pause').disabled=!s}
setInterval(tick,400)
function pauseTimer(){let r=current();if(r.until){r.left=remaining(r);r.until=null}else r.until=Date.now()+remaining(r);save();tick()}
function resetTimer(){let r=current();r.left=900000;r.until=null;save();tick()}
function settings(){show('Settings',`<form id="prefs"><label>Camera<input name="phone" maxlength="45" required value="${esc(db.phone)}"></label><label>Editing app<input name="app" maxlength="45" required value="${esc(db.app)}"></label><label>Weekly goal (1–7 challenges)<input name="goal" type="number" min="1" max="7" required value="${db.goal}"></label><p>Your plans, saved ideas and progress stay in this browser on this device.</p><button class="primary">Save changes</button></form>`);$('prefs').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target);db.phone=f.get('phone').trim()||'Phone';db.app=f.get('app').trim()||'Video editor';db.goal=+f.get('goal');save();modal.close();render();toast('Settings saved')}}
function calendar(){let y=month.getFullYear(),m=month.getMonth(),first=new Date(y,m,1,12),len=new Date(y,m+1,0).getDate();main.innerHTML=`<div class="heading"><h1>Calendar</h1><div class="date">${btn('left','Previous month','moveMonth(-1)')}${fmt(month,{month:'long',year:'numeric'})}${btn('right','Next month','moveMonth(1)')}</div></div><section class="card"><div class="month">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(x=>'<b>'+x+'</b>').join('')}${'<div></div>'.repeat((first.getDay()+6)%7)}${Array.from({length:len},(_,i)=>{let d=add(first,i);return `<button onclick="openDay('${key(d)}')" class="${done(d)?'finished ':''}${key(d)===key(today())?'now':''}"><strong>${i+1} ${done(d)?icon('check',16):''}</strong><span>${ideas[idx(d)][0]}</span></button>`}).join('')}</div></section><p>Select a date to plan a challenge or review your shots. A check marks a completed edit.</p>`}
function moveMonth(n){month=new Date(month.getFullYear(),month.getMonth()+n,1,12);calendar()}
function saved(){main.innerHTML='<div class="heading"><h1>Saved challenges</h1></div><section class="card">'+(db.saved.length?db.saved.map(i=>`<div class="row favorite"><div><h3>${ideas[i][0]}</h3><p>${ideas[i][1]}</p><button class="primary" onclick="useSaved(${i})">Schedule</button></div>${btn('close','Remove from saved','bookmark('+i+')')}</div>`).join(''):'<div class="empty">'+icon('saved',38)+'<h3>No saved challenges yet</h3><p>Use the bookmark on a challenge to save it for another shoot.</p><button class="primary" onclick="go(0)">View today’s challenge</button></div>')+'</section>'}
function useSaved(i){show('Schedule '+ideas[i][0],`<form id="schedule"><label>Challenge date<input type="date" required value="${key(today())}" id="pick"></label><button class="primary">Schedule</button></form>`);$('schedule').onsubmit=e=>{e.preventDefault();day=date($('pick').value);page=0;render();assign(i)}}
render()
