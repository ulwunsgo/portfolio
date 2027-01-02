{
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const src=n=>`assets/${esc(n)}.webp`;
const ext=(t,u)=>`<a href="${esc(u)}"${u.startsWith('mailto:')?'':' target="_blank" rel="noopener"'}>${esc(t)}</a>`;

// 첫 화면: 수식어 교대, 이름 뒤집기
const mods=$('mods'),nick=$('nick');
mods.innerHTML=PROFILE.modifiers.map((m,i)=>`<span class="${i?'':'now'}"${i?' aria-hidden="true"':''}>${esc(m)}</span>`).join('');
$('intro').textContent=PROFILE.intro;
PROFILE.seek.forEach((t,i)=>{const p=document.createElement('p');p.textContent=t;$('seek').hidden=false;$('seek').querySelector('div').append(p)});
if(PROFILE.photo){$('photo').classList.add('has');$('photo').innerHTML=`<img src="${esc(PROFILE.photo)}" alt="프로필 사진">`}
const flip=v=>nick.classList.toggle('on',v);
let turn=0;
let nodding=false; // 인트로를 막 열었을 때는 마우스가 이름 위에 있어도 달그락거리지 않음 (폴더를 누른 자리가 이름 위라서)
// 마우스를 올리면 살짝 달그락거리기만 하고, 누르면 뒤집혔다가 2.5초 뒤에 돌아옵니다. 그 전에 다시 누르면 바로 돌아옵니다
let rattle;
nick.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse'||nodding||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  rattle?.cancel();rattle=nick.querySelector('.word').animate({rotate:['0deg','-2.4deg','2deg','-1.4deg','.8deg','0deg']},{duration:420,easing:'ease-in-out'})});
let back;nick.addEventListener('click',()=>{rattle?.cancel();clearTimeout(back);flip();if(nick.classList.contains('on'))back=setTimeout(()=>flip(false),2500)});
const nextWord=()=>{
  const s=[...mods.children];s.forEach(e=>e.classList.remove('past'));
  s[turn].className='past';turn=(turn+1)%s.length;s[turn].className='now';
  s.forEach((e,i)=>i===turn?e.removeAttribute('aria-hidden'):e.setAttribute('aria-hidden','true'));
};
// 말은 본문에 들어온 뒤부터 바뀝니다. 처음에는 이름이 기울었다 돌아와 흔들릴 때(0.9초 + 1.67초) 첫 말이 바뀝니다
let wordTimer=0;
const startWords=first=>{clearTimeout(wordTimer);if(PROFILE.modifiers.length<2||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const go=()=>{if(!(nick.classList.contains('on')||mods.matches(':hover')||document.hidden||document.documentElement.classList.contains('covered')))nextWord();wordTimer=setTimeout(go,5500)};wordTimer=setTimeout(go,first)};

// 이미지가 있는 프로젝트
const seen=PROJECTS.filter(p=>p.images.length&&!p.plan);

// 시작 화면: 폴더를 누르면 열리고, 안의 종이가 커지며 본문으로 넘어갑니다. 왼쪽 위 이름을 누르면 다시 볼 수 있습니다.
const root=document.documentElement,page=['.top','main','footer'].map(q=>document.querySelector(q));
$('papers').innerHTML=[seen.find(p=>p.year===2025),seen.find(p=>p.year===2024)].filter(Boolean).map(p=>`<img src="${src(p.images[0])}" alt="">`).join('');
$('sheet').innerHTML='<img src="assets/logo.svg" alt="">';
const lock=v=>{root.classList.toggle('covered',v);page.forEach(e=>{e.inert=v})};
let busy=false;
const enter=async()=>{
  if(busy)return;busy=true;scrollTo({top:0,behavior:'instant'});
  const sheet=$('sheet'),flood=$('flood'),moves=[];
  const go=(e,k,o)=>{const a=e.animate(k,{fill:'forwards',easing:'cubic-bezier(.5,0,.2,1)',...o});moves.push(a);return a.finished};
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
    document.querySelectorAll('.brace').forEach((e,i)=>go(e,{transform:`translate(${i?60:-60}%,-50%)`,opacity:0},{duration:480}));
    go(document.querySelector('.flap'),{transform:'rotateX(-78deg)'},{duration:480});
    go($('papers'),{transform:'translateY(-14%)'},{duration:480});
    await go(sheet,{transform:'translateY(-12%)'},{duration:480});
    const r=sheet.getBoundingClientRect(),c=$('cover').getBoundingClientRect();
    flood.style.visibility='visible';
    go(flood,{opacity:[0,1]},{duration:160,easing:'linear'});
    await go(flood,{clipPath:[`inset(${Math.max(0,r.top)}px ${c.width-r.right}px ${c.height-r.bottom}px ${r.left}px round 12px)`,'inset(0px 0px 0px 0px round 0px)']},{duration:420});
    page.forEach(e=>{e.inert=false});
    await go($('cover'),{opacity:0},{duration:220,easing:'linear'});
  }
  lock(false);ulun?.come?.();moves.forEach(a=>a.cancel());flood.style.visibility='';busy=false;
  $('top').focus({preventScroll:true});startWords(hinted?5500:4800);hint();
};
$('cover').addEventListener('click',enter); // 폴더뿐 아니라 화면 아무 곳이나 눌러도 열립니다
$('again').addEventListener('click',()=>{scrollTo({top:0,behavior:'instant'});lock(true);$('open').focus({preventScroll:true})});
// 새로고침하면 브라우저가 전에 보던 위치로 되돌리므로, 시작 화면이 있을 때는 항상 맨 위에서 시작합니다
if(root.classList.contains('covered')){history.scrollRestoration='manual';scrollTo({top:0,behavior:'instant'})}
lock(root.classList.contains('covered'));
// 이름이 뒤집힌다는 힌트: 본문에 처음 들어왔을 때 한 번만 살짝 움직입니다
let hinted=false;
const hint=()=>{
  if(!NAME_WOBBLE){nodding=true;setTimeout(()=>{nodding=false},2000);return} // 들어오자마자 마우스 아래에서 저절로 달그락거리지 않게 잠깐 기다립니다
  if(hinted||matchMedia('(prefers-reduced-motion:reduce)').matches)return;hinted=true;
  // 따알~ 50도까지 천천히 기울었다가, 깍 하고 돌아와 딩딩딩 흔들리며 멈춤. 방문자가 직접 만지면 바로 멈춤
  const frames=[[0,0,'cubic-bezier(.35,0,.25,1)'],[50,1300,'linear'],[50,1450,'cubic-bezier(.5,0,.6,1)'],[-14,1670,'ease-in-out'],[9,1830,'ease-in-out'],[-6,1980,'ease-in-out'],[3.5,2120,'ease-in-out'],[-1.5,2250,'ease-in-out'],[0,2370,'linear']].map(([d,t,easing])=>({transform:`rotate(${d}deg)`,offset:t/2370,easing}));
  nodding=true;flip(false);
  let run;const stop=()=>{clearTimeout(t);run?.cancel();nodding=false},t=setTimeout(()=>{run=nick.querySelector('.word').animate(frames,2370);run.onfinish=()=>{nodding=false}},900);
  nick.addEventListener('pointerdown',stop,{once:true})};
if(!root.classList.contains('covered')){startWords(4800);hint()}

// 폴더와 프로젝트 목록. 시작한 달이 빠른 것부터(같으면 먼저 끝난 것부터) 놓습니다
const when=p=>{const m=(p.period.match(/\d+(?=월)/g)||[0]).map(Number);return p.year*1e4+m[0]*100+m.at(-1)};
PROJECTS.sort((a,b)=>when(a)-when(b));
const years=[...new Set(PROJECTS.map(p=>p.year))],STAR='<svg class="star" viewBox="0 0 24 24" role="img" aria-label="대표 프로젝트"><path d="M12 1.8l3.1 6.5 7.1.9-5.2 4.9 1.3 7.1L12 17.7l-6.3 3.5L7 14.1 1.8 9.2l7.1-.9z"/></svg>';
// scope는 무엇을 볼지(연도, 'all' 모두, 'star' 대표, ''는 아직 안 고름), sort는 순서, role은 그 안에서 팀장이나 팀원만 고르기
let scope='',sort='old',role='';
const thumbs=y=>PROJECTS.filter(p=>p.year===y&&p.images.length&&!p.plan).sort((a,b)=>!!a.wide-!!b.wide);
const cover=y=>{const t=thumbs(y),l=t.map(p=>p.images[0]);for(const p of t)l.push(...p.images.slice(1));return l.slice(0,3)};
$('folders').innerHTML=years.map(y=>`<button class="folder" type="button" data-y="${y}">${cover(y).map(n=>`<img class="shot" src="${src(n)}" alt="">`).join('')}<span class="front"><svg class="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.6 4.6L19 7.6"/></svg><b>${y}</b><span>프로젝트 ${PROJECTS.filter(p=>p.year===y).length}개</span></span></button>`).join('')+`<button class="folder soon" type="button" data-y="${SOON.year}"><span class="front"><svg class="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.6 4.6L19 7.6"/></svg><b>${SOON.year}</b><span>${esc(SOON.label)}</span></span></button>`;
$('chips').innerHTML=[['순서','s',[['old','오래된순'],['new','최신순']]],['역할','r',[['lead','팀장'],['member','팀원']]]].map(([n,d,l])=>`<div role="group" aria-label="${n}">${l.map(([k,t])=>`<button type="button" data-${d}="${k}">${t}</button>`).join('')}</div>`).join('');
const tags=p=>(p.award?`<i class="a">${esc(p.award)}</i>`:'')+(p.plan?'<i>기획</i>':'')+(p.ended?'<i>서비스 종료</i>':'');
const pic=p=>p.images.length?`<img src="${src(p.images[0])}" alt="${esc(p.name)} ${p.plan?'와이어프레임':'화면'}">`:p.mini?`<span class="mini">${p.mini.map(t=>`<span>${esc(t)}</span>`).join('')}</span>`:`<span class="empty">${esc(p.name)}<small>${p.plan?'기획 프로젝트':'이미지 준비 중'}</small></span>`;
const draw=()=>{
  const soon=scope===SOON.year,ROLE={lead:'팀장',member:'팀원'}[role];
  const list=PROJECTS.filter(p=>(scope==='all'||(scope==='star'?FEATURED.includes(p.id):p.year===scope))&&(!role||p.lead===(role==='lead')));
  if(sort==='new')list.reverse();
  $('shown').textContent=!scope?'폴더를 눌러 열어 보세요':soon?`${scope}년, ${SOON.label}`:`${{all:'모든',star:'대표'}[scope]||scope+'년'} 프로젝트 ${ROLE?`중 ${ROLE} `:''}${list.length}개`;
  $('chips').hidden=soon;
  $('grid').innerHTML=soon?`<div class="stack-up"><svg viewBox="84 5 230 200" aria-hidden="true">${document.querySelector('#pop svg').innerHTML.replace(/^<path[^>]*>(<\/path>)?/,'')}</svg><div><strong>${esc(SOON.title)}</strong><p>${esc(SOON.text)}</p></div></div>`:scope&&!list.length?`<p class="none">여기에는 ${ROLE}으로 한 프로젝트가 없어요.</p>`:list.map(p=>`<button class="card" type="button" data-p="${esc(p.id)}" style="--p:${esc(p.bg)}"><span class="pic${p.wide?' wide':''}">${pic(p)}${FEATURED.includes(p.id)?STAR:''}</span><strong>${esc(p.name)}</strong><span class="r">${esc(p.role)}</span><span class="s">${esc(p.summary)}</span>${p.gain?`<span class="gain">${esc(p.gain)}</span>`:''}<span class="tags">${tags(p)}</span></button>`).join('');
  document.querySelectorAll('.folder').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.y===scope));
  document.querySelectorAll('#chips button').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.s||b.dataset.r)===(b.dataset.s?sort:role)));
  $('toStar').setAttribute('aria-pressed',scope==='star');$('toAll').setAttribute('aria-pressed',scope==='all');
};
$('folders').addEventListener('click',e=>{const b=e.target.closest('.folder');if(b){const y=+b.dataset.y;scope=scope===y?'':y;role='';draw()}});
// 순서와 역할은 지금 연 폴더 안에서 바뀝니다. 아무것도 안 골랐을 때 누르면 모든 프로젝트를 보여 줍니다
$('chips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.s)sort=b.dataset.s;else role=role===b.dataset.r?'':b.dataset.r;
  scope=scope||'all';draw()});
for(const [id,s] of [['toStar','star'],['toAll','all']])$(id).addEventListener('click',()=>{scope=s;role='';draw();document.querySelector('.bar').scrollIntoView();$('shown').focus({preventScroll:true})});
draw();

// 프로젝트 상세
const map=m=>`<h3>${esc(m.title)}</h3><div class="map">${m.cols.map(c=>`<div>${c.map(([t,d])=>`<p><b>${esc(t)}</b>${esc(d)}</p>`).join('')}</div>`).join('')}</div>${m.note?`<p class="mnote">${esc(m.note)}</p>`:''}`;
const dlg=$('detail');
const row=(k,v)=>v?`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`:'';
const detail=p=>{
  dlg.style.setProperty('--p',p.bg);
  $('dbody').innerHTML=`<div class="dtop"><h2 id="dname">${esc(p.name)}</h2><button class="close" type="button">닫기</button></div>
${p.images.length?`<div class="shots${p.wide?' wide':''}" tabindex="0" aria-label="${p.plan?'기획 와이어프레임':'서비스 화면'}">${p.images.map((n,i)=>`<img src="${src(n)}" alt="${esc(p.name)} ${p.plan?'와이어프레임':'화면'} ${i+1}">`).join('')}</div>${p.shotNote?`<p class="shotnote">${esc(p.shotNote)}</p>`:''}`:''}
<div class="dmain"><p>${esc(p.summary)}</p><p class="tags">${tags(p)}</p><dl class="meta">${row('역할',p.role)}${row('기간',p.period)}${row('인원',p.people)}${row('구분',p.event)}</dl>
${p.led?`<h3>${esc(p.ledTitle||'팀장으로 한 일')}</h3><ul>${p.led.map(w=>`<li>${esc(w)}</li>`).join('')}</ul>`:''}
<h3>${p.led?'개발한 일':'맡은 일'}</h3><ul>${p.work.map(w=>`<li>${esc(w)}</li>`).join('')}</ul>
${(p.maps||[]).map(map).join('')}
${p.cases?`<h3>문제와 해결 과정</h3>${p.cases.map(c=>`<div class="case"><h4>${esc(c.title)}</h4><dl><dt>문제</dt><dd>${esc(c.problem)}</dd><dt>해결</dt><dd>${esc(c.fix)}</dd><dt>${esc(c.end||'결과')}</dt><dd>${esc(c.result)}${c.note?`<small>${esc(c.note)}</small>`:''}</dd></dl>${c.link?`<a class="code" href="${esc(c.link)}" target="_blank" rel="noopener">코드 변경 보기</a>`:''}</div>`).join('')}`:''}
${p.lesson?`<h3>${esc(p.lessonTitle||'아쉬웠던 점')}</h3><p>${esc(p.lesson)}</p>`:''}
${p.tech.length?`<h3>기술</h3><p>${p.tech.map(esc).join(', ')}</p>`:''}${p.docs?`<h3>문서</h3><p class="docs">${p.docs.map(d=>ext(...d)).join('')}</p>`:''}${p.repo?`<a class="btn" href="${esc(p.repo)}" target="_blank" rel="noopener">GitHub 저장소 보기</a>`:''}</div>`;
  dlg.showModal();dlg.scrollTop=0;
};
$('projects').addEventListener('click',e=>{const b=e.target.closest('.card'),p=b&&PROJECTS.find(x=>x.id===b.dataset.p);if(p)detail(p)});
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('.close'))dlg.close()});

$('facts').innerHTML=PROFILE.facts.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
$('stack').innerHTML=STACK.map(([k,t,w])=>`<div><b>${esc(k)}</b><span>${esc(t)}</span><p>${esc(w)}</p></div>`).join('');
$('road').innerHTML=JOURNEY.map(j=>`<li><time>${esc(j.when)}</time><div><h3>${esc(j.title)}</h3>${j.text?`<p>${esc(j.text)}</p>`:''}${j.roles?`<ul class="roles">${j.roles.map(([r,d])=>`<li><b>${esc(r)}</b>${d?`<span>${esc(d)}</span>`:''}</li>`).join('')}</ul>`:''}${(j.links||[]).map(l=>ext(...l)).join('')}</div></li>`).join('');
$('brief').textContent=BRIEF;
$('quick').innerHTML=PROFILE.links.map(([k,,u])=>`<li>${ext(k,u)}</li>`).join('');
$('briefAbout').textContent=BRIEF_ABOUT;$('briefSkills').textContent=BRIEF_SKILLS;$('briefStage').textContent=BRIEF_STAGE;
$('gigs').innerHTML=STAGE.map(g=>`<li><b>${esc(g.title)}${g.when?`<small>${esc(g.when)}</small>`:''}</b><span>${esc(g.text)}</span>${g.songs.length?`<p>${g.songs.map(esc).join('<br>')}</p>`:''}</li>`).join('');
// 메뉴나 주소로 소개, 약력, 기술에 들어오면 해당 칸을 펼칩니다
const unfold=h=>{const d=document.querySelector('.info '+h);if(d)d.open=true};
const fromHash=()=>{if(/^#[a-z]+$/.test(location.hash))unfold(location.hash)};
// 메뉴로 펼친 칸이 새로고침 뒤에도 열려 있지 않도록, 이동한 뒤에는 주소의 # 부분을 지웁니다
const tidy=()=>{if(location.hash)try{history.replaceState(null,'',location.pathname+location.search)}catch{}};
addEventListener('hashchange',()=>{fromHash();setTimeout(tidy,60)});
if(root.classList.contains('covered'))tidy();else fromHash();
document.querySelector('.top nav').addEventListener('click',e=>{const l=e.target.closest('a');if(l)unfold(l.getAttribute('href'))});
$('links').innerHTML=$('quick').innerHTML;

// 맨 아래 로고: 화면에 보이면 쏙 튀어나오고, 눈은 마우스를 따라가고, 누르면 윙크하면서 프로젝트를 하나씩 꺼내 보여줍니다
const pop=$('pop'),face=pop.querySelector('button'),peek=face.querySelector('svg'),eyes=face.querySelector('.eyes'),mouth=face.querySelector('.mouth'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let winking=0,nextUp=0,shown=null;
// 카드는 폴더 뒤에서 튀어나왔다가 2.5초 뒤에 들어갑니다. 가리키고 있으면 기다리고, 누르면 상세를 엽니다
const putAway=c=>{if(!c||c.leaving)return;c.leaving=true;if(still)return c.remove();c.animate([{transform:'none',opacity:1},{transform:'translateY(70%) scale(.45)',opacity:0}],{duration:260,easing:'ease-in',fill:'forwards',composite:'replace'}).onfinish=()=>c.remove()};
const popProject=()=>{
  putAway(shown);
  const i=nextUp++,p=PROJECTS[i%PROJECTS.length],c=document.createElement('button');c.type='button';c.className='card popcard';c.style.setProperty('--p',p.bg);
  // 폴더 그림(가로 395칸)에 맞춰 자리를 잡아, 어떤 화면에서도 카드의 오른쪽 아래가 폴더 옆으로 나오지 않습니다
  const u=face.offsetWidth/395,w=Math.max(100,Math.min(160,97*u));
  c.style.width=w+'px';c.style.left=face.offsetLeft+[281,283,278][i%3]*u-w+'px';c.style.bottom=face.offsetHeight*(innerWidth>700?.62:.6)+'px';c.style.rotate=[3,6,2][i%3]+'deg';
  c.innerHTML=`<strong>${esc(p.name)}</strong><span class="pic${p.wide?' wide':''}">${pic(p)}</span>`;
  c.addEventListener('click',()=>{detail(p);putAway(c)});
  pop.prepend(c);shown=c;
  if(!still)c.animate([{transform:'translateY(90%) scale(.4)',easing:'cubic-bezier(.2,.7,.3,1)'},{transform:'translateY(-5%) scale(1.02)',offset:.55,easing:'ease-in-out'},{transform:'translateY(4%)',offset:.8,easing:'ease-in-out'},{transform:'none'}],{duration:620});
  const leave=()=>{if(c.matches(':hover,:focus-visible'))setTimeout(leave,600);else putAway(c)};setTimeout(leave,2500)};
face.addEventListener('click',()=>{
  popProject();
  clearTimeout(winking);eyes.classList.add('winking');winking=setTimeout(()=>eyes.classList.remove('winking'),750);
  if(!still)peek.animate([0,6,6,-2,0].map((d,i)=>({transform:`rotate(${d}deg)`,transformOrigin:'50% 100%',offset:[0,.2,.7,.88,1][i],easing:'ease-in-out'})),{duration:950})});
if(!still){
  const rise=()=>peek.animate([{transform:'translateY(105%)',easing:'cubic-bezier(.2,.7,.3,1)'},{transform:'translateY(-7%)',offset:.5,easing:'ease-in-out'},{transform:'translateY(3%)',offset:.75,easing:'ease-in-out'},{transform:'none'}],{duration:900});
  // 화면 밖으로 나가면 다시 숨고, 돌아올 때마다 또 튀어나옵니다. 시작 화면이 덮고 있을 때는 기다립니다
  let up=false,ratio=0;
  const check=()=>{
    if(!ratio){up=false;peek.style.transform='translateY(105%)'}
    else if(!up&&ratio>=.5&&!root.classList.contains('covered')){up=true;peek.style.transform='';rise()}};
  new IntersectionObserver(l=>{ratio=l.at(-1).isIntersecting?l.at(-1).intersectionRatio:0;check()},{threshold:[0,.5]}).observe(pop);
  new MutationObserver(check).observe(root,{attributes:true,attributeFilter:['class']});
  // 눈은 위로 30, 옆으로 28, 아래로 17까지. 아래를 볼 때는 입도 함께 내려가 겹치지 않습니다
  const look=e=>{
    const r=face.getBoundingClientRect(),x=e.clientX-r.left-r.width*.506,y=e.clientY-r.top-r.height*.547,n=Math.hypot(x,y)||1,m=Math.min(1,n/220),v=y/n*m;
    eyes.style.transform=`translate(${x/n*28*m}px,${v*(y<0?30:17)}px)`;mouth.style.transform=`translateY(${Math.max(0,v)*11}px)`};
  for(const t of ['pointermove','pointerdown'])addEventListener(t,look,{passive:true});
}

// 소소한 이야기: 카드의 작은 그림은 맨 아래 로고의 조각으로 그립니다
const part=q=>face.querySelector(q).getAttribute('d'),spiral=(cx,cy)=>{let p='';for(let i=0;i<=44;i++){const a=i/44*Math.PI*3.3,r=1+i/44*21;p+=(i?'L':'M')+(cx+Math.cos(a)*r).toFixed(1)+' '+(cy+Math.sin(a)*r).toFixed(1)}return `<path d="${p}"/>`};
const sheetPath=part('path[fill="#ffd53d"]'),mini=look=>`<svg viewBox="84 5 230 200"><path d="${sheetPath}" fill="#ffd53d"/>${look==='plain'?'':`<g class="${look}">${look==='dizzy'?`<g class="swirl">${spiral(160,102)}${spiral(237,102)}</g>`:eyes.innerHTML}</g><path d="${part('.mouth')}"/>`}</svg>`;
const ART={name:'<b class="turn">ulwuns</b>',logo:`<span><svg viewBox="8 5 379 200"><path d="${part('path')}"/></svg><small>코드</small></span><em>+</em><span>${mini('plain')}<small>다양한 장르</small></span><em>+</em><span><svg class="ess" viewBox="160 84 76 138"><path transform="rotate(90 198 153)" d="${part('.mouth')}"/></svg><small>sunmin의 s</small></span><em>+</em><span><svg class="wave" viewBox="129 115 138 76"><clipPath id="uHalf"><path d="M84 0h115v210H84z"/></clipPath><path d="${part('.mouth')}"/><path class="u" clip-path="url(#uHalf)" d="${part('.mouth')}"/></svg><small>ulwunsgo의 un</small></span><em>=</em><span class="sum"><svg viewBox="8 5 379 200"><path d="${part('path')}"/><path d="${sheetPath}" fill="#ffd53d"/>${eyes.innerHTML}<path d="${part('.mouth')}"/></svg><small>로고</small></span>`,pal:mini('face'),dizzy:mini('dizzy'),wink:mini('winking'),words:'<b>백엔드</b>',years:'<i></i><i></i><i></i>'};
// 카드를 누르면 그 요소가 있는 곳으로 가서 바로 보여줍니다. 울룬 카드는 마우스가 있는 기기에서만 눌립니다
let ulun=null;
const mouse=!still&&matchMedia('(hover:hover) and (pointer:fine)').matches;
const visit=(el,then,block='center')=>{el.scrollIntoView({block,behavior:still?'auto':'smooth'});
  let y=-1,same=0,n=0;const wait=()=>{const t=Math.round(el.getBoundingClientRect().top);same=t===y?same+1:0;y=t;if(same>8||++n>240)then();else requestAnimationFrame(wait)};wait()};
const glow=el=>{el.classList.remove('glow');void el.offsetWidth;el.classList.add('glow');setTimeout(()=>el.classList.remove('glow'),2600)};
const SHOW={
  name:()=>visit(nick,()=>{flip(true);setTimeout(()=>flip(false),1800)}),
  // ulwunsgo의 un이 반짝인 뒤 이름이 뒤집히고, 이번에는 sunmin의 s가 반짝입니다
  logo:()=>visit($('again'),()=>{glow($('again'));nick.classList.add('un');setTimeout(()=>{nick.classList.remove('un');flip(true);nick.classList.add('es')},1900);setTimeout(()=>{nick.classList.remove('es');flip(false)},4600)}),
  words:()=>visit(nick,()=>{glow(mods);let n=0;const t=setInterval(()=>{nextWord();if(++n>=PROFILE.modifiers.length)clearInterval(t)},650)}),
  pal:()=>ulun.talk(),dizzy:()=>ulun.spin(),
  years:()=>visit($('folders'),()=>glow($('folders'))),
  wink:()=>visit(pop,()=>setTimeout(()=>face.click(),still?0:700)),
};
$('brags').innerHTML=BRAGS.map(([art,w,t,pc,go])=>{const on=!pc||mouse,tag=on?'button':'div';return `<li${art==='logo'?' class="wide"':''}><${tag} class="brag"${on?` type="button" data-go="${art}"`:''}><span class="art a-${art}" aria-hidden="true">${ART[art]}</span><strong>${esc(w)}${pc?'<small>PC</small>':''}</strong>${t?`<span class="why">${esc(t)}</span>`:''}${on?`<span class="see">${esc(go)}</span>`:''}</${tag}></li>`}).join('');
$('brags').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)SHOW[b.dataset.go]()});

// 마우스를 통통 따라다니는 작은 폴더. 마우스가 있는 기기에서만 나오고 클릭을 막지 않습니다. 마구 흔들면 어지러워합니다
if(mouse){
  const pal=document.createElement('div');pal.className='pal';pal.setAttribute('aria-hidden','true');
  pal.innerHTML=`<svg viewBox="84 5 230 200"><path d="${sheetPath}" fill="#ffd53d" stroke="#fff" stroke-width="14" paint-order="stroke"/><g class="gaze"><g class="blink">${face.querySelector('.eyes').innerHTML}</g></g><g class="swirl">${spiral(160,102)}${spiral(237,102)}</g><path d="${part('.mouth')}"/><g class="stars" transform="translate(199 4)">${'<path d="M0-20 5.6-7 20-6 9 3 12 17 0 10-12 17-9 3-20-6-5.6-7Z"/>'.repeat(3)}</g></svg><p></p>`;
  document.body.append(pal);
  const svg=pal.firstChild,gaze=pal.querySelector('.gaze'),blink=pal.querySelector('.blink'),stars=[...pal.querySelector('.stars').children];
  let mx=0,my=0,x=0,y=0,tilt=0,seen=false,last=0,run=0,phase=0,dizzy=0,turns=[],leg=0,dir=0,trip=null;
  // 마우스를 쓰는 동안 가끔 말을 합니다. 얼마나 자주 말할지는 projects.js의 PAL_EVERY
  const bubble=pal.querySelector('p');
  let said=0,turn=0,quiet=0,moved=0,rest=()=>PAL_EVERY.min+(PAL_EVERY.max-PAL_EVERY.min)*Math.random(),quietFor=rest();
  const say=(t,now,ms)=>{clearTimeout(quiet);bubble.textContent=t;pal.classList.add('talk');quiet=setTimeout(()=>pal.classList.remove('talk'),ms);said=now+ms;quietFor=rest()};
  setInterval(()=>{const now=performance.now();
    if(!seen||root.classList.contains('covered')){said=now;return} // 본문에서 울룬이가 나온 때부터 셉니다
    if(!held&&!document.hidden&&!$('detail').open&&now>dizzy&&now-moved<PAL_EVERY.idle*1000&&now-said>quietFor*1000)say(PAL_SAYS[turn++%PAL_SAYS.length],now,1700)},200);
  // 꾹 누르고 있으면 서서히 납작해지고, 놓으면 튕기며 돌아옵니다. press는 0이 원래 모습, 1이 완전히 납작한 모습
  let held=0,press=0,speed=0,flat=false;
  const step=now=>{
    const dt=Math.min(.05,(now-last)/1000||.016),woozy=now<dizzy;last=now;
    if(held){const t=Math.min(1,Math.max(0,now-held-120)/900);press+=(t*t*(3-2*t)-press)*(1-Math.exp(-dt*16));speed=0;if(press>.9&&!flat){flat=true;say(FLAT_SAY,now,1500)}}
    else for(let i=0;i<4;i++){speed+=(-press*420-speed*13)*dt/4;press+=speed*dt/4}
    let dx=(mx+16-x)*(1-Math.exp(-dt*(woozy?3:5))),dy=(my+18-y)*(1-Math.exp(-dt*(woozy?3:5)));
    const ready=trip&&now<trip.go; // 인트로를 연 뒤 좌상단에서 뛰어오는 중에는 정해진 빠르기로 통통통 옵니다
    if(ready){dx=dy=0;
      if(trip.head){const h=head(),u=Math.max(0,Math.min(1,(now-trip.fall)/400)),from=home(); // 버튼에서 사진 속 머리 위로 뚝
        dx=from[0]+(h[0]-from[0])*u-x;dy=from[1]+(h[1]-from[1])*u*u-y;if(u===1&&!trip.hit){trip.hit=true;press=.5;speed=0}}}
    else if(trip?.kind==='drop'){const u=(now-trip.go)/560;dx=mx+16-x;dy=-70+(my+88)*Math.min(1,u*u)-y;if(u>=1){trip=null;press=.62;speed=0}} // 하늘에서 뚝 떨어져 납작해졌다가 튕깁니다
    else if(trip){const d=Math.hypot(mx+16-x,my+18-y);if(d<24||woozy)trip=null;else{const s=Math.min(d,trip.v*dt);dx=(mx+16-x)/d*s;dy=(my+18-y)/d*s}}
    x+=dx;y+=dy;
    const far=Math.hypot(mx+16-x,my+18-y),want=woozy?Math.sin(now/130)*16:Math.max(-22,Math.min(22,dx/dt*.03));
    tilt+=(want-tilt)*(1-Math.exp(-dt*12));
    let hop=0,tall=1,shake=0;
    if(trip?.kind==='drop'){tall=1.12;phase=0}
    else if(!woozy&&!held&&(far>4||phase%Math.PI>.25)){phase+=dt*(trip&&trip.kind!=='run'?8.5:11);const h=Math.abs(Math.sin(phase));hop=h*(trip?30:Math.min(16,6+far*.1));tall=.9+h*.14}
    if(ready&&trip.kind==='run')tall=.8,hop=phase=0;else if(ready&&trip.kind!=='drop'){ // 출발하기 전: 물기 털듯이 탈탈탈, 아니면 제자리에서 뽀잉 한 번
      hop=phase=0;const t=(now-trip.at)/(trip.go-trip.at);
      if(t>0&&trip.kind==='jump'){const u=(t-.28)/.5;if(u<0)tall=1-.3*Math.sin(t/.28*Math.PI/2);else if(u<1){hop=(trip.head?46:30)*4*u*(1-u);tall=1.16-.1*u}else tall=1-.2*Math.sin((t-.78)/.22*Math.PI)}
      else if(t>0&&trip.kind==='shake'){const e=Math.sin(Math.min(1,t/.9)*Math.PI);shake=Math.sin(t*Math.PI*11)*17*e;tall=1-.08*e}}
    if(woozy&&!pal.classList.contains('dizzy'))say(DIZZY_SAY,now,2200);
    pal.classList.toggle('dizzy',woozy);
    pal.classList.toggle('flip',x>innerWidth-140);
    pal.style.transform=`translate(${x}px,${y-hop}px)`;
    svg.style.transform=`rotate(${tilt*(1-Math.max(0,press))+shake}deg) scale(${(2-tall)*(1+press*.6)},${tall*Math.max(.14,1-press*.86)})`;
    const ex=mx-x-19,ey=my-y-19,n=Math.hypot(ex,ey)||1;
    gaze.style.transform=`translate(${ex/n*22}px,${ey/n*(ey<0?24:7)}px)`;
    if(woozy)stars.forEach((s,i)=>{const t=now/260+i*2.094;s.setAttribute('transform',`translate(${Math.cos(t)*92} ${Math.sin(t)*22}) scale(${1+Math.sin(t)*.25})`)});
    run=trip||woozy||held||Math.abs(press)>.004||Math.abs(speed)>.05||far>.3||Math.abs(tilt)>.2||hop>.6?requestAnimationFrame(step):0;
    if(!run)svg.style.transform='none'};
  // 로고 옆의 켜고 끄는 버튼. 들어오거나 새로고침하면 항상 켜진 채로 시작합니다
  let on=true;
  // 인트로를 열면 버튼 속 울룬이가 통통통 뛰어나와 마우스로 갑니다
  const home=()=>{const r=toggle.children[1].getBoundingClientRect();return [r.left+r.width/2-19,r.top+r.height/2-17]}; // 버튼 속 자리
  const head=()=>{const r=$('photo').getBoundingClientRect();return [r.left+r.width*.6-19,r.top+r.height*.05-31]}; // 사진 속 머리 꼭대기
  const come=(kind=PAL_START)=>{if(!on||!seen||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    const now=performance.now(),fast=kind==='run',drop=kind==='drop',p=$('photo').getBoundingClientRect();
    const onHead=!fast&&!drop&&p.top>60&&p.top<innerHeight-120,at=now+(onHead?960:300),go=fast?now+320:drop?now+400:at+750;
    tilt=dizzy=press=speed=0;turns=[];
    [x,y]=drop?[mx+16,-70]:home();
    const from=onHead?head():[x,y];
    trip={kind,at,go,head:onHead,fall:now+300,v:Math.max(fast?420:240,Math.hypot(mx+16-from[0],my+18-from[1])/(fast?1.5:2.2))};
    pal.style.transform=`translate(${x}px,${y}px)`;
    if(!drop)toggle.children[1].animate([{opacity:0},{opacity:0,offset:.85},{opacity:1}],{duration:fast?2200:2600});wake()};
  const toggle=document.createElement('button');toggle.type='button';toggle.className='pal-toggle';
  const paint=()=>{toggle.innerHTML=`<svg class="br" viewBox="8 9 78 196"><use href="#br1"/></svg>${svg.outerHTML}<span>${PAL_NAME} ${on?'끄기':'켜기'}</span><svg class="br" viewBox="310 9 78 196"><use href="#br2"/></svg>`;toggle.title=`${PAL_NAME} ${on?'끄기':'켜기'}`;toggle.setAttribute('aria-label',toggle.title);for(const e of [toggle.children[1],...toggle.children[1].querySelectorAll('[style]')])e.removeAttribute('style');toggle.classList.toggle('off',!on)};paint();
  toggle.addEventListener('click',()=>{on=!on;paint();
    if(on)said=performance.now()-quietFor*1000+700;else{pal.classList.remove('show','talk');seen=false;held=0}});
  document.querySelector('.tab').after(toggle);
  // 자랑 카드에서 부르는 동작. 꺼져 있으면 켭니다
  const call=f=>()=>{if(!on)toggle.click();seen=true;pal.classList.add('show');f(performance.now());wake()};
  ulun={come,talk:call(now=>{dizzy=0;say('울루룰루~',now,2200)}),spin:call(now=>{dizzy=now+2400})};
  const wake=()=>{if(!run){last=performance.now();run=requestAnimationFrame(step)}};
  addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse')return;
    if(!on){mx=e.clientX;my=e.clientY;x=mx+16;y=my+18;return}
    const now=performance.now(),move=seen?e.clientX-mx:0;mx=e.clientX;my=e.clientY;
    moved=now;if(!said)said=now;
    if(!seen){seen=true;x=mx+16;y=my+18;turns=[];leg=dir=0}
    // 1.2초 안에 좌우로 다섯 번 꺾으면 어지러워합니다
    if(move){const s=Math.sign(move);if(s===dir)leg+=Math.abs(move);else{if(leg>50)turns.push(now);dir=s;leg=Math.abs(move)}
      turns=turns.filter(t=>now-t<1200);if(turns.length>=5)dizzy=now+2400}
    pal.classList.add('show');wake()},{passive:true});
  root.addEventListener('pointerleave',()=>{pal.classList.remove('show');seen=false;trip=null});
  // 짧게 누르면 살짝만 찌부
  addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&!e.button&&seen){held=performance.now();flat=false;wake()}});
  const release=()=>{if(!held)return;if(performance.now()-held<250)svg.animate([{scale:1},{scale:'1.15 .75'},{scale:'.92 1.12'},{scale:1}],{duration:320});held=0;wake()};
  for(const t of ['pointerup','pointercancel','blur'])addEventListener(t,release);
  setInterval(()=>{if(!document.hidden&&seen)blink.animate([{transform:'scaleY(1)'},{transform:'scaleY(.1)'},{transform:'scaleY(1)'}],{duration:220})},3200);
}
}
