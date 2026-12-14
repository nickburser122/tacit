const $=id=>document.getElementById(id),q=$('q'),scope=$('scope'),modal=document.querySelector('dialog'),body=$('body'),results=$('results')
const paths={keyboard:'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15h8',gear:'M10 2h4l.6 2.4 2.2 1.3 2.4-.6 2 3.6-1.8 1.8v3l1.8 1.8-2 3.6-2.4-.6-2.2 1.3L14 22h-4l-.6-2.4-2.2-1.3-2.4.6-2-3.6 1.8-1.8v-3L2.8 8.7l2-3.6 2.4.6 2.2-1.3ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',close:'M6 6l12 12M18 6 6 18',plus:'M12 5v14M5 12h14',down:'m6 9 6 6 6-6',up:'M12 20V4M5 11l7-7 7 7',arrow:'M12 4v16m-7-7 7 7 7-7',enter:'M20 5v10H4m5-5-5 5 5 5',calc:'M6 2h12q2 0 2 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 2-2ZM8 6h8v3H8zM8 13h.1m4 0h.1m4 0h.1M8 17h.1m4 0h.1m4 0h.1',note:'M12 4H5a2 2 0 0 0-2 2v13q0 2 2 2h13q2 0 2-2v-7M10 11l9-9 3 3-9 9-4 1z',timer:'M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM10 2h4M12 10v4M18 8l2-2',web:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM2 12h20M12 2q-8 10 0 20 8-10 0-20Z',link:'M10 13a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2'}
function icon(id){return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[id]}"/></svg>`}
document.querySelectorAll('[data-i]').forEach(el=>el.innerHTML=icon(el.dataset.i))
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const mod=/Mac|iPhone|iPad/.test(navigator.platform)?'⌘':'Ctrl';$('mod').textContent=mod
const defaults=[['Gmail','mail.google.com','gmail'],['Drive','drive.google.com','drive'],['YouTube','youtube.com','youtube'],['Spotify','open.spotify.com','spotify'],['GitHub','github.com','github'],['Notion','notion.so','notion']].map(([name,url,img])=>({name,url:'https://'+url,img}))
let data={apps:defaults,notes:[],engine:'DuckDuckGo'},items=[],selected=0,toastId,ticker
function toast(text){clearTimeout(toastId);$('toast').textContent=text;$('toast').hidden=false;toastId=setTimeout(()=>$('toast').hidden=true,2800)}
try{Object.assign(data,JSON.parse(localStorage.getItem('tacit.web.1')))}catch{toast('Local storage unavailable')}
function save(){try{localStorage.setItem('tacit.web.1',JSON.stringify(data))}catch{toast('Unable to save. Changes are temporary.')}}
function tick(){
 clearTimeout(ticker)
 const now=new Date();document.querySelector('time').textContent=now.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',hourCycle:data.twelve?'h12':'h23'}).replace(/\s*[ap]m/i,'');$('date').textContent=now.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})
 $('alarm').hidden=!data.end
 if(data.end){const t=Math.ceil((data.end-Date.now())/1000);$('alarm').textContent=t>0?`${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`:'Time’s up!';if(t<=0&&!modal.open)timer();else if(t<=0&&$('running'))timer()}
 ticker=setTimeout(tick,data.end?1000:60010-Date.now()%60000)
}
function show(name,html){$('body').innerHTML=html;document.querySelector('h3').textContent=name;if(!modal.open)modal.showModal();(body.querySelector('[autofocus]')||body.querySelector('button,input,select'))?.focus()}
function close(){modal.close();q.focus()}
$('dismiss').onclick=close;modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}}
function submit(fn){body.querySelector('form').onsubmit=e=>{e.preventDefault();fn()}}
function menu(title,entries){show(title,entries.map(([name])=>`<button>${esc(name.slice(0,100))}</button>`).join(''));[...body.children].forEach((b,i)=>b.onclick=()=>{close();entries[i][1]()})}
function go(url){try{const u=new URL(url);if(['https:','http:'].includes(u.protocol)&&!u.username&&!u.password){if(data.tab)window.open(u.href,'_blank','noopener,noreferrer');else location.assign(u.href);return}}catch{}toast('Invalid web address')}
const engines={DuckDuckGo:'https://duckduckgo.com/?q=',Google:'https://www.google.com/search?q=',Wikipedia:'https://en.wikipedia.org/wiki/Special:Search?search=',YouTube:'https://www.youtube.com/results?search_query=',Maps:'https://www.openstreetmap.org/search?query='}
function setQuery(text='',category='All'){scope.value=category;q.value=text;q.focus();render()}
function link(app){
 show(app?'Edit pinned app':'Pin an app',`<form>Name<input id="name" required maxlength="45" autofocus placeholder="Calendar" value="${esc(app?.name||'')}">Web address<input required id="url" placeholder="calendar.google.com" value="${esc(app?.url||'')}">Alias<input id="alias" maxlength="32" placeholder="Optional shortcut" value="${esc(app?.alias||'')}"><button class="primary">${app?'Save changes':'Pin app'}</button></form>${app?'<button class="danger">Unpin</button>':''}`)
 submit(()=>{
 const name=$('name').value.trim(),alias=$('alias').value.trim();let url=$('url').value.trim();if(!/^https?:\/\//i.test(url))url='https://'+url
 try{const u=new URL(url);if(!name||u.username||u.password||!u.hostname)throw Error();url=u.href}catch{const bad=name?$('url'):$('name');bad.setCustomValidity(name?'Enter a valid web address.':'Enter an app name.');bad.oninput=()=>bad.setCustomValidity('');return bad.reportValidity()}
 const entry={name,url,alias,img:app&&new URL(app.url).hostname===new URL(url).hostname?app.img:null};if(app)data.apps[data.apps.indexOf(app)]=entry;else data.apps.push(entry);update()
 });if(app)body.querySelector('.danger').onclick=()=>{data.apps.splice(data.apps.indexOf(app),1);update()}
}
function update(){save();close();paint();setQuery()}
function note(entry){show(entry?'Edit note':'Quick Note',`<form><textarea id="text" placeholder="Write a note…" required autofocus>${esc(entry?.text||'')}</textarea><button class="primary">Save note</button></form><p>Saved in this browser. Find notes by typing ;</p>${entry?'<button class="danger">Delete note</button>':''}`);submit(()=>{const text=$('text').value.trim();if(!text)return;if(entry)entry.text=text;else data.notes.unshift({text});update()});if(entry)body.querySelector('.danger').onclick=()=>{if(confirm('Delete this note?')){data.notes.splice(data.notes.indexOf(entry),1);update()}}}
function timer(){if(data.end){show(data.end>Date.now()?'Timer running':'Time’s up!',`<p ${data.end>Date.now()?'id="running"':''}>Ends at ${new Date(data.end).toLocaleTimeString()}</p><button class="primary">${data.end>Date.now()?'Cancel timer':'Dismiss'}</button>`);body.querySelector('button').onclick=()=>{data.end=null;update()};return}
 show('Set Timer','<form>Minutes<input type="number" id="minutes" required value="5" min="0.1" max="1440" step="any" autofocus><button class="primary">Start timer</button></form><p>Keep Tacit open to see the alert.</p>');$('minutes').select();submit(()=>{data.end=Date.now()+Number($('minutes').value)*60000;update()})}
function calculate(s){
 let rest=s.replace(/\s+/g,'').replaceAll('×','*').replaceAll('÷','/');if(!rest||/[^0-9.()+*/%^-]/.test(rest))return
 const ops={'+':1,'-':1,'*':2,'/':2,'^':3}
 function parse(level=0){let x;const c=rest[0];if('+-('.includes(c)){rest=rest.slice(1);if(c==='('){x=parse();if(rest[0]!==')')throw Error();rest=rest.slice(1)}else x=parse(3)*(c==='-'?-1:1)}else{const n=rest.match(/^(?:\d+\.?\d*|\.\d+)/);if(!n)throw Error();x=Number(n[0]);rest=rest.slice(n[0].length)}
 if(rest[0]==='%'){x/=100;rest=rest.slice(1)}
 while(ops[rest[0]]>=level){const op=rest[0];rest=rest.slice(1);const y=parse(ops[op]+(op==='^'?0:1));x=op==='+'?x+y:op==='-'?x-y:op==='*'?x*y:op==='/'?x/y:x**y}return x}
 try{const n=parse();if(!rest&&Number.isFinite(n))return String(Number(n.toPrecision(14)))}catch{}
}
async function copy(s){try{await navigator.clipboard.writeText(s);toast('Copied')}catch{show('Copy manually',`<textarea>${esc(s)}</textarea>`);body.firstChild.select()}}
const colors={calc:'#c19aff',note:'#ffd17a',timer:'#72dfcc',web:'#82baff',gear:'#bdbed4',plus:'#bdbed4'}
const action=(name,img,key,run)=>({name,img,key,run})
const commands=[action('Calculator','calc','=',()=>setQuery('=')),action('Quick Note','note',';',()=>note()),action('Set Timer','timer','T',timer),action('Search the Web','web','/',()=>setQuery('','Web'))]
function tile(app){return `<div class="tile ${app.img||'custom'}">${app.img?`<img alt="" src="icons/${app.img}.svg">`:icon('link')}</div>`}
function paint(){
 document.body.classList.toggle('plain',!!data.plain);document.body.classList.toggle('compact',!!data.compact);$('clock').hidden=!!data.hideClock;tick()
 $('pins').innerHTML=data.apps.map(a=>`<button class="pin" title="${esc(a.name)} · Right-click to edit">${tile(a)}<span>${esc(a.name)}</span></button>`).join('')+`<button class="pin"><div class="tile add">${icon('plus')}</div><span>Add</span></button>`
 ;[...$('pins').children].forEach((b,i)=>{const a=data.apps[i];b.onclick=()=>a?go(a.url):link();b.oncontextmenu=e=>{e.preventDefault();link(a)}})
}
function score(s,t){s=s.toLowerCase();if(s===t)return 0;if(s.startsWith(t))return 1;if(s.includes(t))return 2;let i=0;for(const c of s)if(c===t[i])i++;return i===t.length?3:9}
function render(){
 const raw=q.value.trimStart(),cat=scope.value,all=cat==='All',home=all&&!raw,calc=all&&raw.startsWith('='),notes=cat==='Notes'||all&&raw.startsWith(';'),web=cat==='Web'||all&&raw.startsWith('/')
 const text=(all&&(calc||notes||web)?raw.slice(1):raw).trim(),t=text.toLowerCase(),value=calculate(text)
 $('home').hidden=!home;$('clear').hidden=!q.value;scope.style.width=(cat==='All'?62:99)+'px';q.placeholder=cat==='Web'?'Search with '+data.engine+'…':all?'Search apps, actions, or the web…':'Search '+cat.toLowerCase()+'…'
 const heading=$('heading');heading.textContent=home?'Quick Actions':calc?'Calculator':notes?'Notes':web?'Web Search':'Results'
 const apps=data.apps.map(a=>({name:a.name,alias:a.alias,app:a,run:()=>go(a.url)})),saved=data.notes.map(n=>action(n.text,'note','',()=>note(n)))
 items=[];let hint='No matches found.'
 if(home)items=commands
 else if(calc){hint=text?'Enter a valid arithmetic expression.':'Try 18 × (7 + 2). Press Enter to copy the result.'}
 else if(notes)items=[...saved.filter(a=>score(a.name,t)<9),action('New note','note','',()=>note())]
 else if(!web){const pool=[...(all||cat==='Apps'?apps:[]),...(all||cat==='Actions'?[...commands,action('Settings','gear','',settings),action('Pin an app','plus','',()=>link())]:[]),...(all?saved:[])]
 items=pool.map(a=>({...a,rank:t&&a.alias?.toLowerCase()===t?-2:t==='t'&&a.img==='timer'?-1:score(a.name,t)})).filter(a=>a.rank<9).sort((a,b)=>a.rank-b.rank).slice(0,40)}
 if((calc||all&&!notes&&!web)&&value!==undefined)items.unshift(action('= '+value,'calc','Copy',()=>copy(value)))
 if(web||all&&!notes&&!calc&&value===undefined){let engine=data.engine,term=text;const match=text.match(/^(ddg|g|yt|map|w)\s+(.+)/i);if(match){engine={ddg:'DuckDuckGo',g:'Google',yt:'YouTube',map:'Maps',w:'Wikipedia'}[match[1].toLowerCase()];term=match[2];items=[]}
 if(term)items.push(action(`${engine} · ${term}`,'web','',()=>go(engines[engine]+encodeURIComponent(term))))
 else if(web)hint='Type a query to search with '+engine+'.'
 if(/^https?:\/\//i.test(term))items.unshift(action('Open '+term,'web','',()=>go(term)))
 }
 selected=0;results.scrollTop=0;results.innerHTML=items.map((a,i)=>`<button class="row ${i?'':'active'}">${a.app?tile(a.app):`<div class="symbol" style="--t:${colors[a.img]}">${icon(a.img)}</div>`}<span class="name">${esc(a.name.slice(0,160))}</span>${a.key?`<kbd>${a.key}</kbd>`:''}</button>`).join('')||`<p style="padding-left:12px">${esc(hint)}</p>`
 items.forEach((a,i)=>{const el=results.children[i];el.onclick=a.run;el.onpointermove=()=>select(i);el.onfocus=()=>select(i);el.oncontextmenu=e=>{e.preventDefault();select(i);actions()}})
}
function select(i){if(i===selected)return;results.children[selected]?.classList.remove('active');selected=i;results.children[i]?.classList.add('active')}
function settings(){show('Settings',['twelve','hideClock','plain','compact','tab'].map((s,i)=>`<label>${['12-hour time','Hide clock and date','Solid background','Compact results','Open links in new tabs'][i]}<input type="checkbox" id="${s}" ${data[s]?'checked':''}></label>`).join('')+`<label>Search engine<select id="engine">${Object.keys(engines).map(e=>`<option ${data.engine===e?'selected':''}>${e}</option>`).join('')}</select></label><button id="manage">Manage pinned apps</button><button id="shortcuts">Keyboard shortcuts</button>`);body.querySelectorAll('input,select').forEach(e=>e.onchange=()=>{data[e.id]=e.type==='checkbox'?e.checked:e.value;save();paint();render()});$('manage').onclick=manage;$('shortcuts').onclick=help}
function manage(){menu('Pinned apps',[...data.apps.map(a=>[a.name,()=>link(a)]),['+ Pin an app',()=>link()]])}
function actions(){const a=items[selected];menu('Actions',[...(a?[[a.name,a.run]]:[]),...(a?.app?[['Edit pinned app',()=>link(a.app)],['Copy address',()=>copy(a.app.url)]]:[]),['New note',()=>note()],['Browse notes',()=>setQuery(';')],['Manage pinned apps',manage],['Settings',settings],['Keyboard shortcuts',help]])}
function help(){show('Keyboard shortcuts',[['Navigate','↑ ↓'],['Open selected','Enter'],['Clear / go back','Esc'],['Actions',mod+' K'],['Open pinned app','Alt 1–9'],['Calculator','='],['Notes',';'],['Timer (empty search)','T ↵'],['Web search','/']].map(([a,b])=>`<label>${a}<kbd>${b}</kbd></label>`).join('')+'<p>Use g, ddg, yt, w or map followed by a space to choose a search engine. Right-click a pinned app to edit it.</p>')}
$('prefs').onclick=settings;$('help').onclick=help;$('actions').onclick=actions;$('alarm').onclick=timer;$('clear').onclick=()=>setQuery('',scope.value);q.oninput=render;scope.onchange=()=>{render();q.focus()}
document.addEventListener('keydown',e=>{
 if(e.isComposing||modal.open)return
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();actions();return}
 if(e.altKey&&data.apps[Number(e.key)-1]){e.preventDefault();go(data.apps[Number(e.key)-1].url);return}
 if(e.key==='Escape'){setQuery();return}
 if(e.target===scope||e.metaKey||e.ctrlKey||e.altKey)return
 if(['ArrowDown','ArrowUp'].includes(e.key)&&items.length){e.preventDefault();q.focus({preventScroll:true});select((selected+(e.key==='ArrowDown'?1:-1)+items.length)%items.length);results.children[selected].scrollIntoView({block:'nearest'})}
 else if(e.key==='Enter'&&e.target===q){e.preventDefault();if(!e.repeat)items[selected]?.run()}
 else if(e.key.length===1&&e.target!==q&&e.key!==' ')q.focus()
})
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()})
paint();render()