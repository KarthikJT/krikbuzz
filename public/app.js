let D,tab='score',cat='all',q='',cmp=[0,1];
const $=s=>document.querySelector(s);
const load=k=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch{return[]}};
const saved={fav:load('fav'),marks:load('marks')};
const ov=b=>`${b/6|0}.${b%6}`, T=c=>D.teams[c].name, rate=(r,b)=>b?(r*6/b).toFixed(2):'0.00';
const tbl=(h,rows)=>`<div class="wide card"><table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`;
const tabs=(list,cur,key)=>`<div class="tabs">${list.map(([v,l])=>`<button data-${key}="${v}" class="${v===cur?'on':''}">${l}</button>`).join('')}</div>`;
const star=(k,id,label)=>`<button data-save="${k}" data-id="${id}">${saved[k].includes(id)?'Remove from':'Add to'} ${label}</button>`;
function card(m){const i=m.inn,sa=m.first?`${m.first.runs}/${m.first.wk} (20)`:m.sa||'',sb=i?`${i.runs}/${i.wk} (${ov(i.balls)})`:m.sb||'';
 const note=m.status==='upcoming'?m.time:m.result||`Tigers need ${m.target-i.runs} from ${120-i.balls} balls`;
 return `<a class="card" href="#match/${m.id}"><small>${m.series}, ${m.no}</small> ${m.status==='live'?'<span class="live">● Live</span>':''}
 <div class="row"><b>${T(m.a)}</b><span class="score">${sa}</span></div><div class="row"><b>${T(m.b)}</b><span class="score">${sb}</span></div><div class="green">${note}</div></a>`;}
function innings(x){return `<h3>${T(x.team)} ${x.runs}/${x.wk} (${ov(x.balls)} ov, RR ${rate(x.runs,x.balls)})</h3>`
 +tbl(['Batter','R','B','4s','6s','SR'],x.batting.map(p=>[`${p.n}<br><small>${p.how}</small>`,p.r,p.b,p.f,p.s,p.b?(p.r*100/p.b).toFixed(1):'0.0']))
 +`<p>Extras ${x.extras}</p>`+tbl(['Bowler','O','M','R','W','Econ','Dots'],x.bowling.map(b=>[b.n,ov(b.balls),b.m,b.r,b.w,rate(b.r,b.balls),b.dots]))
 +(x.fow?`<p><b>Fall of wickets:</b> ${x.fow.join(', ')}</p>`:'');}
function match(id){const m=D.matches.find(x=>x.id===id);if(!m)return 'Match not found.';
 let h=card(m)+star('fav',m.id,'followed matches');
 if(!m.inn)return h+`<div class="card">Venue: ${m.venue}<br>Time: ${m.time}<br>Ball-by-ball detail is not available for this demo match.</div>`;
 h+=`<p></p>`+tabs([['score','Scorecard'],['comm','Commentary'],['stats','Stats'],['info','Info']],tab,'tab');
 const i=m.inn;
 if(tab==='score')h+=innings(i)+innings(m.first);
 if(tab==='comm')h+=m.comm.map(c=>`<div class="card"><span class="ball ${c.k?'green':''}">${c.o}</span>${c.t}</div>`).join('');
 if(tab==='stats'){const pts=m.worm.map((r,n)=>`${n*15},${190-r}`).join(' ');
  h+=`<div class="card"><b>Chase worm (runs by over)</b><svg viewBox="0 0 300 200"><line x1="0" x2="300" y1="${190-m.target}" y2="${190-m.target}" stroke="gray" stroke-dasharray="4"/><polyline points="${pts}" fill="none" stroke="var(--green)" stroke-width="3"/></svg><small>Dashed line: target ${m.target}. Required rate ${rate(Math.max(0,m.target-i.runs),120-i.balls)}</small></div>`;}
 if(tab==='info')h+=`<div class="card">Venue: ${m.venue}<br>Toss: ${m.toss}<br>Format: T20<br>Time: ${m.time}<br>Captains: ${D.teams[m.a].captain}, ${D.teams[m.b].captain}</div>`;
 return h;}
const article=n=>`<a class="card" href="#article/${n.id}"><img class="cover" src="/img/${n.img}.svg" alt="Illustration for ${n.cat}"><small>${n.cat}, ${n.at}</small><br><b>${n.h}</b></a>`;
const person=p=>`<a class="card" href="#player/${D.players.indexOf(p)}"><img class="avatar" src="/img/p${D.players.indexOf(p)}.jpg" onerror="this.onerror=null;this.src=this.src.replace('.jpg','.svg')" alt=""> <b>${p.n}</b><br><small>${p.role}, ${T(p.team)}</small></a>`;
const points=()=>tbl(['Team','P','W','L','Pts','NRR'],D.table.map(r=>[`<a href="#team/${r[0]}">${T(r[0])}</a>`,...r.slice(1)]));
const getUser=()=>{try{return localStorage.getItem('user')||''}catch{return ''}};
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const views={
 login:()=>getUser()?`<div class="card"><h2>Hello, ${esc(getUser())}</h2><button id="logout">Log out</button></div>`:`<div class="card"><h2>Login</h2><p><input id="name" maxlength="30" placeholder="Your name" aria-label="Your name"> <button id="login">Log in</button></p><small>Demo login: no password. Your name is saved only in this browser.</small></div>`,
 home:()=>`<h2>Live and upcoming</h2><div class="scroll">${[...D.matches].sort((a,b)=>saved.fav.includes(b.id)-saved.fav.includes(a.id)).map(card).join('')}</div><h2>News</h2>${D.news.map(article).join('')}<h2>Players</h2>${D.players.map(person).join('')}`,
 matches:()=>tabs(['all','live','upcoming','recent','international','domestic','league','women'].map(c=>[c,c[0].toUpperCase()+c.slice(1)]),cat,'cat')
  +(D.matches.filter(m=>cat==='all'||(cat==='live'?m.status==='live':cat==='recent'?m.status==='done':m.cat.includes(cat))).map(card).join('')||'No matches here yet. Try another tab.'),
 match,
 news:()=>`<h2>News</h2>`+D.news.map(article).join(''),
 article:id=>{const n=D.news.find(x=>x.id===id);return n?`<div class="card"><img class="cover" src="/img/${n.img}.svg" alt="Illustration for ${n.cat}"><h2>${n.h}</h2><small>${n.by}, ${n.at}</small><p>${n.body}</p>${star('marks',n.id,'bookmarks')}</div>`:'Article not found.';},
 series:()=>`<h2>Krikbuzz Premier League (demo)</h2>${points()}<h3>Matches</h3>${D.matches.filter(m=>m.cat.includes('league')).map(card).join('')}`,
 team:c=>{const t=D.teams[c];return t?`<h2>${t.name}</h2><div class="card">Captain: ${t.captain}<br>Coach: ${t.coach}<p>Squad: ${t.squad.join(', ')}</p>${star('fav',c,'favourite teams')}</div>${D.matches.filter(m=>m.a===c||m.b===c).map(card).join('')}`:'Team not found.';},
 player:n=>{const p=D.players[n];return p?`<h2>${p.n}</h2><div class="card"><img class="avatar big" src="/img/p${n}.jpg" onerror="this.onerror=null;this.src=this.src.replace('.jpg','.svg')" alt="Player picture"><br>${p.role}, ${T(p.team)}<br>Bats: ${p.bat}. Bowls: ${p.bowl}<br>Last five scores: ${p.form.join(', ')}<p>${star('fav',p.n,'favourite players')}</p></div>`:'Player not found.';},
 profile:()=>{const ids=saved.fav;return `<h2>Your favourites</h2><div class="card">${ids.map(x=>D.teams[x]?T(x):D.matches.find(m=>m.id===x)?.series||x).join('<br>')||'Nothing saved yet. Open a team, player or match to add it.'}</div><h3>Bookmarks</h3>${D.news.filter(n=>saved.marks.includes(n.id)).map(article).join('')||'No bookmarks yet.'}<h3>Compare players</h3>`
  +cmp.map((c,s)=>`<select data-cmp="${s}">${D.players.map((p,i)=>`<option value="${i}" ${i===c?'selected':''}>${p.n}</option>`).join('')}</select> `).join('')
  +tbl(['Stat',...cmp.map(i=>D.players[i].n)],[['Matches','m'],['Runs','runs'],['Average','avg'],['Strike rate','sr'],['Wickets','wk']].map(([l,k])=>[l,...cmp.map(i=>D.players[i][k])]));},
 search:()=>`<input id="q" placeholder="Team, player, match, venue or news" aria-label="Search"><div id="res">${results()}</div>`};
function results(){if(!q)return '<p>Type to search.</p>';const has=s=>s.toLowerCase().includes(q.toLowerCase());
 const teams=Object.entries(D.teams).filter(([,t])=>has(t.name)).map(([c,t])=>`<a class="card" href="#team/${c}">${t.name}</a>`);
 return [...teams,...D.players.filter(p=>has(p.n)).map(person),...D.matches.filter(m=>has(`${m.series} ${m.venue} ${T(m.a)} ${T(m.b)}`)).map(card),...D.news.filter(n=>has(n.h)).map(article)].join('')||'<p>No results. Try a shorter name.</p>';}
function render(){$('#who').textContent=getUser()||'Login';if(!D)return;const [v,id]=(location.hash.slice(1)||'home').split('/');$('#app').innerHTML=(views[v]||views.home)(id);
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+v));
 const box=$('#q');if(box){box.value=q;box.oninput=()=>{q=box.value;$('#res').innerHTML=results();};}}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const s=b.dataset;
 if(b.id==='login'){const n=$('#name').value.trim();if(!n)return;try{localStorage.setItem('user',n)}catch{}}
 if(b.id==='logout'){try{localStorage.removeItem('user')}catch{}}
 if(b.id==='theme'){const on=document.body.classList.toggle('dark');try{localStorage.setItem('dark',on?1:'')}catch{}return;}
 if(s.tab)tab=s.tab;if(s.cat)cat=s.cat;
 if(s.save){const l=saved[s.save],i=l.indexOf(s.id);i<0?l.push(s.id):l.splice(i,1);try{localStorage.setItem(s.save,JSON.stringify(l))}catch{}}
 render();});
document.addEventListener('change',e=>{if(e.target.dataset.cmp){cmp[e.target.dataset.cmp]=+e.target.value;render();}});
addEventListener('hashchange',render);
try{if(localStorage.getItem('dark'))document.body.classList.add('dark')}catch{}
new EventSource('/api/live').onmessage=e=>{const first=!D;D=JSON.parse(e.data);if(!first&&location.hash==='#login')return;const a=document.activeElement;if(a&&/INPUT|SELECT/.test(a.tagName))return;render();};