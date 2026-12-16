(function(){
const P=window.PROFILE,PUBS=window.PUBS||[],$=s=>document.querySelector(s),root=document.documentElement;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const boldMe=a=>esc(a).replace(/I Oladeji/g,'<b>I Oladeji</b>');
const todo=s=>/TODO/.test(s)?`<span style="color:#e0a84d">${esc(s)}</span>`:esc(s);

// theme / view / menu
const tb=$('#themeBtn'),vb=$('#viewBtn');
const syncBtns=()=>{if(tb)tb.textContent=root.dataset.theme==='light'?'☾':'☀';if(vb)vb.textContent=root.dataset.view==='academic'?'portfolio view':'academic view'};
tb&&tb.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';try{localStorage.theme=root.dataset.theme}catch(e){}syncBtns()});
vb&&vb.addEventListener('click',()=>{root.dataset.view=root.dataset.view==='academic'?'portfolio':'academic';try{localStorage.view=root.dataset.view}catch(e){}syncBtns()});
$('#menuBtn')&&$('#menuBtn').addEventListener('click',()=>$('#nav').classList.toggle('open'));
document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>$('#nav').classList.remove('open')));
syncBtns();

document.querySelectorAll('[data-f]').forEach(el=>el.textContent=P[el.dataset.f]);
const L=P.links,soc=[['cv','cv.html'],['scholar',L.scholar],['linkedin',L.linkedin],['github',L.github],['x / twitter',L.x],['email',L.email&&'mailto:'+L.email]]
  .filter(x=>x[1]).map(([k,u])=>`<a class="btn" href="${u}"${u.startsWith('http')?' target="_blank" rel="noopener"':''}>${k}</a>`).join('');
['#social','#social2'].forEach(s=>{if($(s))$(s).innerHTML=soc});
if($('#bio'))$('#bio').innerHTML=P.bio.map(p=>`<p>${esc(p)}</p>`).join('');
if($('#roles'))$('#roles').innerHTML=P.roles.map(r=>`<li><a href="${r.url}" target="_blank" rel="noopener">${esc(r.label)}</a> ↗</li>`).join('');
if($('#portrait'))$('#portrait').innerHTML=P.photo?`<img class="portrait" src="${P.photo}" alt="Portrait of ${esc(P.name)}">`:`<div class="portrait" aria-hidden="true">${P.name.split(' ').map(w=>w[0]).join('')}</div>`;
if($('#interests'))$('#interests').innerHTML=P.interests.map(i=>`<li>${esc(i)}</li>`).join('');

const S=P.scholar;
if($('#stats'))$('#stats').innerHTML=[[S.citations,'citations'],[S.hIndex,'h-index'],[S.i10,'i10-index'],[PUBS.length,'works listed']].map(([b,s])=>`<div class="stat"><b>${b}</b><span>${s}</span></div>`).join('');
if($('#bars')){const ys=Object.keys(S.perYear),mx=Math.max(...Object.values(S.perYear));
  $('#bars').innerHTML=ys.map(y=>`<div style="height:${S.perYear[y]/mx*100}%" title="${y}: ${S.perYear[y]}"><span>${S.perYear[y]}</span></div>`).join('');
  $('#barsx').innerHTML=ys.map(y=>`<span>${y}</span>`).join('');}

if($('#newsList'))$('#newsList').innerHTML=P.news.map(n=>`<li><span class="d">${esc(n.date)}</span><span>${n.text}</span></li>`).join('');
const orgLink=e=>e.orgUrl?`<a href="${e.orgUrl}" target="_blank" rel="noopener">${esc(e.org)}</a>`:esc(e.org);
if($('#exp'))$('#exp').innerHTML=P.experience.filter(e=>!e.cvOnly).map(e=>`<li><span class="d">${todo(e.start)} – ${esc(e.end)}</span><div><h3>${esc(e.role)}</h3><div class="org">${orgLink(e)} · ${esc(e.place)}</div>${e.bullets.length?`<ul>${e.bullets.map(b=>`<li>${esc(b)}</li>`).join('')}</ul>`:''}</div></li>`).join('');
if($('#edu'))$('#edu').innerHTML=[...P.education,...(P.training||[])].map(e=>`<li><span class="d">${esc(e.start)} – ${esc(e.end)}</span><div><h3>${esc(e.degree)}</h3><div class="org">${esc(e.org)}</div>${e.note?`<div class="muted" style="font-size:14px;margin-top:4px">${esc(e.note)}</div>`:''}</div></li>`).join('');
if($('#certs'))$('#certs').innerHTML=(P.certifications||[]).slice(0,5).map(c=>`<li><span class="d">${esc(c.date)}</span><div><h3>${esc(c.title)}</h3><div class="org">${esc(c.org)}</div></div></li>`).join('');
if($('#proj'))$('#proj').innerHTML=P.projects.map(p=>`<a class="card" href="${p.url}" target="_blank" rel="noopener"><span class="k">${esc(p.kind)}</span><h3>${esc(p.name)} ↗</h3><p>${esc(p.desc)}</p></a>`).join('');
if($('#talkList'))$('#talkList').innerHTML=P.talks.map(t=>`<li><span class="d">${esc(t.date)}</span><div><h3><a href="${t.url}" target="_blank" rel="noopener">${esc(t.title)}</a> ↗</h3><div class="org">${esc(t.venue)} · ${esc(t.role)}</div></div></li>`).join('');

// publications with filter + search
if($('#pubs')){
  $('#pubLead').innerHTML=`${PUBS.length} works from <a href="${L.scholar}" target="_blank" rel="noopener">Google Scholar</a> · ${S.citations} citations · h-index ${S.hIndex} (as of ${S.asOf}).`;
  let type='all';
  const draw=()=>{const q=$('#q').value.toLowerCase();let last=null,h='';
    PUBS.filter(p=>(type==='all'||p.type===type)&&(!q||(p.t+p.a+p.v).toLowerCase().includes(q))).forEach(p=>{
      if(p.y!==last){h+=`<div class="yr">${p.y}</div>`;last=p.y}
      h+=`<div class="pub"><div class="meta">${esc(p.v||'—')} · ${p.type}${p.c?` · <span class="badge">cited ${p.c}</span>`:''}</div><h4><a href="https://scholar.google.com/scholar?q=${encodeURIComponent(p.t)}" target="_blank" rel="noopener">${esc(p.t)}</a></h4><div class="au">${boldMe(p.a)}</div></div>`});
    $('#pubs').innerHTML=h||'<p class="muted">No matches.</p>'};
  $('#filters').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;type=b.dataset.t;document.querySelectorAll('#filters button').forEach(x=>x.classList.toggle('on',x===b));draw()});
  $('#q').addEventListener('input',draw);draw();
}
if($('#foot'))$('#foot').textContent=`© ${new Date().getFullYear()} ${P.name} · ${P.title}`;
})();
