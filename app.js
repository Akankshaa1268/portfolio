{
const R=document.documentElement,$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches
const save=()=>{try{localStorage.ap=JSON.stringify({m:R.dataset.mode})}catch(e){}}
const OUT='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6v2h8.59L5 17.59 6.41 19 16 9.41V18h2V6z"/></svg>'

/* theme */
const MOON='<svg viewBox="0 0 512 512"><path d="M283 512c79 0 151-36 199-95 7-9-1-21-12-19-124 24-238-72-238-197 0-72 39-139 102-174 9-6 7-21-4-23A258 258 0 0 0 283 0C142 0 27 115 27 256s115 256 256 256z"/></svg>'
const SUN='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
const icon=()=>$('#mode').innerHTML=R.dataset.mode==='dark'?SUN:MOON
$('#mode').onclick=()=>{const f=()=>{R.dataset.mode=R.dataset.mode==='dark'?'light':'dark';icon();save()};document.startViewTransition&&!still?document.startViewTransition(f):f()}
icon()

/* static lists */
$('#links').innerHTML=LINKS.map(([k,t,u])=>`<dt>${k}</dt><dd><a href="${u}" target="_blank" rel="noopener">${t}${OUT}</a></dd>`).join('')
$('#cards').innerHTML=WORK.map(([n,i,u,c,d])=>`<article class="card">${u?`<a class="shot" href="${u}" target="_blank" rel="noopener" aria-label="Open ${n}"><img src="img/${i}.webp" alt="${n} screenshot"><span>${OUT}</span></a>`:`<div class="shot"><img src="img/${i}.webp" alt="${n}"></div>`}<h3>${n}</h3><div class="chips">${c.split(',').map(x=>`<span>${x}</span>`).join('')}</div><p>${d}</p></article>`).join('')
$('#photos').innerHTML=PHOTOS.map(p=>`<div><img src="img/${p[0]}.webp" alt="${p[1]}"></div>`).join('')
const tab=w=>{$('#cards').hidden=!w;$('#photos').hidden=w;for(const[i,o]of[['#t-web',w],['#t-pic',!w]]){$(i).classList.toggle('on',o);$(i).setAttribute('aria-selected',o)}}
$('#t-web').onclick=()=>tab(true);$('#t-pic').onclick=()=>{tab(false);stack(false,true)}

/* photo stack */
const ph=$('#photos'),pcs=$$('#photos div');let opened=false
function stack(o,instant){
  opened=o;const W=ph.clientWidth;if(!W)return
  const G=W<560?14:20,S=Math.min(256,W<560?(W-G)/2:(W-2*G)/3),cols=Math.max(2,Math.min(4,Math.floor((W+G)/(S+G)))),off=(W-cols*S-(cols-1)*G)/2,n=pcs.length,mid=Math.floor(n/2)
  if(instant)pcs.forEach(p=>p.style.transition='none')
  pcs.forEach((p,i)=>{p.style.width=p.style.height=S+'px'
    const left=i<=mid,k=left?i:n-1-i,last=n-n%cols,extra=i>=last?(cols-n%cols)*(S+G)/2:0
    const x=o?off+(i%cols)*(S+G)+extra:left?k*.07*W:W-S-k*.07*W,y=o?Math.floor(i/cols)*(S+G):k*21
    p.style.zIndex=o?1:k;p.style.transform=`translate(${x}px,${y}px)`;if(!instant)p.style.transitionDelay=i*14+'ms'})
  ph.style.height=(o?Math.ceil(n/cols)*(S+G):S+mid*21+20)+'px'
  if(instant){void ph.offsetWidth;pcs.forEach(p=>{p.style.transition='';p.style.transitionDelay=''})}}
ph.onpointerenter=e=>e.pointerType==='mouse'&&stack(true);ph.onpointerleave=e=>e.pointerType==='mouse'&&stack(false)
let tap='';ph.onpointerdown=e=>tap=e.pointerType;ph.onclick=()=>{if(tap!=='mouse')stack(!opened)};ph.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();stack(!opened)}}

/* map */
const map=$('#map'),say=$('#say'),REST=matchMedia('(hover:none)').matches?'everything i have worked with so far.<br>tap one for where it got used.':'everything i have worked with so far.<br>hover to trace it, drag to spin it, click for where it got used.'
let raf=0,G=null,yaw=.5,pitch=.25
const near=id=>EDGES.filter(e=>e.includes(id)).map(e=>e[0]===id?e[1]:e[0])
// skills spread evenly over a ball, then swapped around until linked ones sit close together
const BALL=(()=>{const n=NODES.length,at=NODES.map((_,i)=>{const y=1-(i+.5)/n*2,q=Math.sqrt(1-y*y),a=i*2.39996;return[Math.cos(a)*q,y,Math.sin(a)*q]}),id=NODES.map(x=>x[0]),L=EDGES.map(e=>e.map(x=>id.indexOf(x)))
  const far=k=>L.reduce((s,e)=>e.includes(k)?s+Math.hypot(...at[e[0]].map((v,j)=>v-at[e[1]][j])):s,0)
  for(let go=true,k=0;go&&k<40;k++){go=false;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const was=far(i)+far(j);[at[i],at[j]]=[at[j],at[i]];if(far(i)+far(j)<was-1e-6)go=true;else[at[i],at[j]]=[at[j],at[i]]}}
  return at})()
function drawMap(){
  cancelAnimationFrame(raf);$('.story')?.remove()
  const W=map.clientWidth;if(!W)return
  // the map takes whatever is left of the first screen
  const narrow=W<520,room=innerHeight-(map.getBoundingClientRect().top+scrollY)-72,H=Math.round(Math.max(narrow?410:310,Math.min(780,room)))
  const tight=narrow||H<560||W<700,fs=tight?14:16,gap=Math.min(30,Math.max(20,H/(narrow?19:15)))
  map.classList.toggle('tight',tight)
  const cx=document.createElement('canvas').getContext('2d');cx.font=fs+'px Outfit,"Century Gothic",system-ui,sans-serif'
  const N=NODES.map(([id,,,t],i)=>({id,t,i,w:cx.measureText(id).width+20,p:BALL[i]}))
  const R=Math.min((W-(narrow?74:150))/2,H/2-10),RX=narrow?R:Math.max(R,Math.min((W-150)/2,R*1.38)),CX=W/2-(narrow?14:34),CY=H/2-4
  const by=Object.fromEntries(N.map(n=>[n.id,n]))
  map.innerHTML=`<svg height="${H}" viewBox="0 0 ${W} ${H}">${EDGES.map(()=>'<line/>').join('')}${N.map(n=>`<g class="nd" tabindex="0" role="button" aria-label="${n.id}"><rect x="-10" y="-15" width="${n.w+12}" height="30" fill="transparent"/><circle r="5"/><text x="13" y="5.5">${n.id}</text></g>`).join('')}</svg>`
  const gs=$$('.nd',map),ls=$$('line',map)
  N.forEach((n,i)=>{n.g=gs[i];n.c=$('circle',n.g);n.tx=$('text',n.g)})
  let last=0,hov=null,drag=null,moved=0,vy=0,speed=still?0:.16,face=null
  const lit=id=>{hov=id;const s=id?new Set([id,...near(id)]):null;map.classList.toggle('busy',!!id);N.forEach(n=>{n.g.classList.toggle('lit',!!s&&s.has(n.id));n.g.classList.toggle('cur',n.id===id)});EDGES.forEach((e,i)=>{const o=!!id&&e.includes(id);ls[i].classList.toggle('lit',o)});say.innerHTML=id?`<b>${id}</b><br>${by[id].t}`:REST;place()}
  // near side is big and bright, far side is small and faint
  const place=()=>{const a=Math.cos(yaw),b=Math.sin(yaw),c=Math.cos(pitch),d=Math.sin(pitch)
    for(const n of N){const[x,y,z]=n.p,u=x*a+z*b,w=z*a-x*b,v=y*c-w*d,f=y*d+w*c,k=1/(1-f*.15),on=n.g.classList.contains('lit'),near=(f+1)/2
      n.z=f;n.px=CX+u*RX*k;n.py=CY+v*R*k;n.a=on?1:.12+.88*near**1.5
      n.g.setAttribute('transform',`translate(${n.px.toFixed(1)} ${n.py.toFixed(1)}) scale(${(on?1.08:.88+.2*near).toFixed(3)})`);n.g.style.pointerEvents=f<-.15&&!on?'none':''
      n.c.setAttribute('fill-opacity',n.a.toFixed(2));n.tx.setAttribute('fill-opacity',on?1:Math.max(0,Math.min(1,(f+.35)*1.3)).toFixed(2))
      const l=n.px+n.w>W-(n.left?26:0);if(l!==n.left){n.left=l;n.tx.setAttribute('x',l?-13:13);n.tx.setAttribute('text-anchor',l?'end':'start');$('rect',n.g).setAttribute('x',l?-n.w-2:-10)}}
    EDGES.forEach((e,i)=>{const a=by[e[0]],b=by[e[1]],l=ls[i];l.setAttribute('x1',a.px);l.setAttribute('y1',a.py);l.setAttribute('x2',b.px);l.setAttribute('y2',b.py);l.setAttribute('stroke-opacity',l.classList.contains('lit')?1:((a.a+b.a)/2).toFixed(2))})}
  // turns by itself, stops while you read one, and keeps rolling a little after a drag
  const step=ts=>{const d=Math.min(.05,(ts-last)/1000||0);last=ts
    if(!drag){if(hov)speed=vy=0;else speed+=(.16-speed)*Math.min(1,d*2);if(face){const e=Math.atan2(Math.sin(face[0]-yaw),Math.cos(face[0]-yaw));yaw+=e*Math.min(1,d*6);pitch+=(face[1]-pitch)*Math.min(1,d*6)}else{yaw+=(speed+vy)*d;vy*=Math.exp(-2.2*d)}}
    place();raf=requestAnimationFrame(step)}
  const story=n=>{$('.story')?.remove();const s=document.createElement('div');s.className='story';const u=USED[n.id]||[];s.innerHTML=`<button aria-label="Close">×</button><h3>${n.id}</h3><p>${n.t}</p>${u.length?`<div>${u.map(k=>`<a href="${WHERE[k]}" target="_blank" rel="noopener">${k}</a>`).join('')}</div>`:''}`;map.append(s);s.style.left=Math.max(0,Math.min(W-s.offsetWidth,n.px-20))+'px';s.style.top=Math.max(0,Math.min(H-s.offsetHeight,n.py+20))+'px';$('button',s).onclick=()=>{s.remove();lit(null)}}
  N.forEach(n=>{const g=n.g
    g.onpointerenter=e=>{if(!drag&&e.pointerType==='mouse')lit(n.id)};g.onpointerleave=e=>{if(!drag&&e.pointerType==='mouse'&&!$('.story'))lit(null)}
    g.onfocus=()=>{if(!g.matches(':focus-visible'))return;face=[Math.atan2(-n.p[0],n.p[2]),Math.asin(n.p[1])];if(still){[yaw,pitch]=face;face=null}lit(n.id)};g.onblur=()=>{face=null;if(!$('.story'))lit(null)}
    g.onclick=()=>{if(moved<5){lit(n.id);story(n)}};g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();lit(n.id);story(n)}}})
  // drag anywhere on it to spin
  const ball=$('svg',map);ball.style.cursor='grab'
  ball.onpointerdown=e=>{moved=0;vy=0;face=null;drag={x:e.clientX,y:e.clientY,t:e.timeStamp}}
  ball.onpointermove=e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y,dt=Math.max(8,e.timeStamp-drag.t)/1000;if(!e.buttons){drag=null;return}
    if(moved<5&&moved+Math.hypot(dx,dy)>=5){ball.setPointerCapture(e.pointerId);ball.style.cursor='grabbing';$('.story')?.remove();lit(null)}
    moved+=Math.hypot(dx,dy);const q=dx/RX;yaw+=q;pitch=Math.max(-1.2,Math.min(1.2,pitch-dy/R));vy=Math.max(-5,Math.min(5,vy*.6+q/dt*.4));drag={x:e.clientX,y:e.clientY,t:e.timeStamp};if(still)place()}
  ball.onpointerup=ball.onpointercancel=e=>{if(drag&&e.timeStamp-drag.t>90)vy=0;drag=null;ball.style.cursor='grab'}
  ball.onclick=e=>{if(moved<5&&!e.target.closest('.nd')){$('.story')?.remove();lit(null)}}
  lit(null);place()
  G={step,go(){cancelAnimationFrame(raf);if(!still)raf=requestAnimationFrame(step)}};G.go()
}
const seen=new IntersectionObserver(e=>{if(e.at(-1).isIntersecting)G?.go();else cancelAnimationFrame(raf)});seen.observe(map)

/* heatmap */
const DAY=864e5
let DAYS=new Map(LC.trim().split(/\s+/).map(x=>{const[a,b]=x.split(':');return[parseInt(a,36),+b]})),TODAY=Date.UTC(2026,11,25)/DAY,SOLVED=[855,241,544,70]
let range='12 months'
const nice=d=>new Date(d*DAY).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).toLowerCase()
function drawHeat(){
  const el=$('#heat'),W=el.clientWidth;if(!W)return
  const narrow=W<620,Y=new Date(TODAY*DAY).getUTCFullYear()
  let a=range==='12 months'?TODAY-364:Date.UTC(+range,0,1)/DAY,b=range==='12 months'||+range===Y?TODAY:Date.UTC(+range,11,31)/DAY
  let sub=0,act=0,run=0,best=0;for(let d=a;d<=b;d++){const n=DAYS.get(d)||0;sub+=n;if(n){act++;best=Math.max(best,++run)}else run=0}
  const dow=d=>(d+4)%7,first=a-dow(a),weeks=Math.floor((b-first)/7)+1,rows=narrow?2:1,per=Math.ceil(weeks/rows)
  const lev=n=>n?n<2?1:n<4?2:n<8?3:4:0,OP=[.09,.3,.5,.75,1];let out='',H,mon=''
  {
    const c=W/per,band=7*c+34
    for(let w=0;w<weeks;w++)for(let k=0;k<7;k++){const d=first+w*7+k;if(d<a||d>b)continue;const n=DAYS.get(d)||0,r=Math.floor(w/per),x=(w%per)*c,y=r*band+24+k*c,l=lev(n)
      out+=`<rect class="cell" data-d="${d}" x="${x+c*.1}" y="${y+c*.1}" width="${c*.8}" height="${c*.8}" rx="${c*.18}" opacity="${OP[l]}"/>`
      if(k===0){const m=new Date(d*DAY).toLocaleDateString('en',{month:'short',timeZone:'UTC'}).toLowerCase();if(m!==mon){mon=m;if(w%per<per-2&&new Date(d*DAY).getUTCDate()<8)out+=`<text x="${x}" y="${r*band+13}">${m}</text>`}}}
    H=rows*band
  }
  el.innerHTML=`<div class="lc"><span><b>${sub}</b> submissions, <b>${act}</b> active days, longest streak <b>${best}</b></span><span class="yr">${['12 months',''+Y,''+(Y-1)].map(y=>`<button class="${y===range?'on':''}">${y}</button>`).join('')}</span></div><svg viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="LeetCode activity, ${range}: ${sub} submissions on ${act} days">${out}</svg><p class="hint">${SOLVED[0]} problems solved on leetcode: ${SOLVED[1]} easy, ${SOLVED[2]} medium, ${SOLVED[3]} hard.</p>`
  const hint=$('.hint',el),base=hint.textContent
  $$('.yr button',el).forEach(q=>q.onclick=()=>{range=q.textContent;drawHeat()})
  $('svg',el).onpointerover=e=>{const c=e.target.closest('.cell');hint.textContent=c?`${nice(+c.dataset.d)}: ${DAYS.get(+c.dataset.d)||'no'} submission${DAYS.get(+c.dataset.d)===1?'':'s'}`:base}
  $('svg',el).onpointerleave=()=>hint.textContent=base
}

/* radio */
const mmss=ms=>`${Math.floor(ms/60000)}:${String(Math.floor(ms/1000)%60).padStart(2,'0')}`
const ico=p=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`,PLAY=ico('M7 4v16l13-8z')
// two bars like a pause sign, moving with the music
const BARS='<span class="beat"><i></i><i></i></span>'
const IST={timeZone:'Asia/Kolkata'},clock=t=>new Date(t).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',...IST}).toLowerCase().split(/\s/),day=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short',...IST}).toLowerCase()
const text=(el,s)=>el.textContent=s,link=u=>/^https:\/\/open\.spotify\.com\//.test(u||'')?u:'',pic=u=>/^(https:\/\/[a-z0-9.-]+\/|img\/)/.test(u||'')?u:'img/nainital.webp'
// the latest song sits in the middle and the older ones go left and right in turn, each song once
const fan=l=>{const seen=new Set,a=[];for(const x of l){const k=x.url||x.title;if(seen.has(k))continue;seen.add(k);a.length%2?a.unshift(x):a.push(x)}return a}
const home=()=>songs.reduce((m,x,i)=>x.now||(!songs[m].now&&x.at>songs[m].at)?i:m,0)
let songs=fan(TRACKS.map(([c,t,h,a])=>({cover:`img/${c}.webp`,title:t,artist:a,at:Date.parse('25 Dec 2026 '+h+' GMT+0530'),length:211000})).reverse()),sample=true,cur=home()
const LIVE=!/claude/.test(location.host)
if(!LIVE)Object.assign(songs[cur],{now:true,progress:86000,asOf:Date.now()})

/* clips: tap a cover to hear 30 seconds of it. found by title, artist and length, so it is the same recording */
const clip={k:'',on:false,busy:false,msg:'',a:new Audio},found=new Map,bare=t=>t.toLowerCase().replace(/[([].*$/,'').replace(/ - .*$/,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
async function findClip(s){
  if(found.has(s.url))return found.get(s.url)
  const who=s.artist.split(',').map(bare),t=bare(s.title),odd=/remix|instrumental|sped up|slowed|lofi|karaoke|cover|dialogues|reprise/i
  for(const c of['IN','US']){
    const r=await fetch(`https://itunes.apple.com/search?media=music&entity=song&limit=15&country=${c}&term=${encodeURIComponent(s.title+' '+s.artist.split(',')[0])}`);if(!r.ok)throw 0
    const m=(await r.json()).results.filter(x=>x.previewUrl&&bare(x.trackName)===t&&who.some(w=>w&&bare(x.artistName).includes(w))&&(odd.test(s.title)||!odd.test(x.trackName))).map(x=>[Math.abs(x.trackTimeMillis-s.length),x]).sort((a,b)=>a[0]-b[0])[0]
    if(m&&m[0]<8000){found.set(s.url,m[1].previewUrl);return m[1].previewUrl}}
  found.set(s.url,null);return null}
let painted=()=>{}
const hearing=()=>{duo.classList.toggle('hear',clip.on||songs.some(s=>s.now));painted();tickBar()}
function hush(){clip.a.pause();Object.assign(clip,{k:'',on:false,busy:false,msg:''});hearing()}
async function hear(s){
  if(!s||!link(s.url))return
  if(clip.k===s.url&&(clip.on||clip.busy))return hush()
  const a=clip.a;a.pause()
  // phones only allow sound that starts inside the tap, so open the player before looking the song up
  if(!a.src){a.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';a.play().catch(()=>{})}
  Object.assign(clip,{k:s.url,on:false,busy:true,msg:''});hearing()
  const mine=()=>clip.k===s.url
  try{const c=await findClip(s);if(!mine())return
    if(!c){Object.assign(clip,{busy:false,msg:'no clip for this one, open it in spotify.'});return hearing()}
    a.src=c;a.volume=0;await a.play();if(!mine())return
    Object.assign(clip,{on:true,busy:false});const t0=performance.now();(function up(){a.volume=Math.min(.8,(performance.now()-t0)/700*.8);if(a.volume<.8&&clip.on)requestAnimationFrame(up)})()
  }catch(e){if(!mine())return;Object.assign(clip,{on:false,busy:false,msg:'could not play it, try again.'})}
  hearing()}
clip.a.onended=()=>clip.on&&hush();clip.a.ontimeupdate=()=>clip.on&&tickBar()
function drawRadio(){
  const p=$('.player');if(!p.clientWidth)return
  const n=songs.find(s=>s.now);$('#live').classList.toggle('on',!!n);text($('#s-radio h2'),n?'currently listening to.':'last listened to.');text($('#live span'),n?"playing now":'not playing right now')
  p.innerHTML=`<div class="dial"><div class="track" tabindex="0" aria-label="Recently played, use arrow keys">${songs.map(()=>'<button tabindex="-1"><img alt="" draggable="false"></button>').join('')}</div><div class="ticks"></div><div class="needle"></div></div><div class="now"><strong><span></span><small></small></strong><div class="slot"></div></div>${sample?'<p class="tag">sample songs with my own photos as covers, until spotify is connected.</p>':''}`
  const tr=$('.track',p),bs=$$('.track button',p),tk=$('.ticks',p),S=bs[0].offsetWidth,L=songs.length-1
  bs.forEach((b,i)=>{const s=songs[i];b.setAttribute('aria-label',s.title);b.firstChild.src=pic(s.cover)})
  const to=(i,b='smooth')=>tr.scrollTo({left:Math.max(0,Math.min(L,i))*S,behavior:still?'instant':b})
  const paint=()=>{const s=songs[cur],u=link(s.url),slot=$('.slot',p),mine=!!u&&clip.k===s.url
    slot.innerHTML=`<div class="mini${s.now?' on':''}${mine&&clip.on?' clip':''}${mine&&clip.busy?' busy':''}"><div class="row">${u?`<button class="go${s.now?' both':''}">`:'<span class="go">'}${mine&&clip.on?BARS:s.now&&u?BARS+PLAY:PLAY}${u?'</button>':'</span>'}<div class="t"><b></b><span></span></div><span class="time"></span>${u?`<a class="sp" target="_blank" rel="noopener" aria-label="Open in Spotify" title="Open in Spotify"><svg viewBox="0 0 24 24"><path d="M12 1a11 11 0 1 0 0 22 11 11 0 0 0 0-22zm5 15.9a.7.7 0 0 1-1 .2c-2.6-1.6-5.900-1.900-9.800-1a.7.7 0 1 1-.3-1.300c4.200-1 7.900-.6 10.800 1.200.4.2.5.6.3.9zm1.400-3a.9.9 0 0 1-1.200.3c-3-1.800-7.500-2.400-11-1.300a.9.9 0 1 1-.5-1.600c4-1.200 9-.6 12.400 1.500.4.2.5.700.300 1.100zm.100-3.200C14.900 8.600 9 8.400 5.600 9.400a1 1 0 1 1-.6-2c4-1.200 10.500-1 14.600 1.500a1 1 0 1 1-1.100 1.800z"/></svg></a>`:''}</div><div class="prog"><i></i></div></div>${u?'<p class="clipnote"></p>':''}`
    text($('b',slot),s.title);text($('.t span',slot),s.artist);$$('a',slot).forEach(a=>a.href=u)
    const go=$('.go',slot),note=$('.clipnote',slot)
    if(u){go.title=mine&&clip.on?'Stop':'Hear a clip';go.setAttribute('aria-label',go.title);go.onclick=()=>hear(s)
      if(mine&&clip.on){note.innerHTML='<a target="_blank" rel="noopener">play full song</a>';note.firstElementChild.href=u}else text(note,mine&&clip.busy?'finding it...':mine&&clip.msg||'tap a cover to hear it.')}
    tickBar()}
  painted=paint;let tune=0
  const flow=()=>{if(!tr.clientWidth)return;const s=Math.max(0,Math.min(L,tr.scrollLeft/S)),i=Math.round(s);tk.style.backgroundPositionX=tr.clientWidth/2-tr.scrollLeft-(clip.on?clip.a.currentTime*6.2:0)+'px'
    bs.forEach((b,j)=>{const d=j-tr.scrollLeft/S,n=Math.max(0,1-Math.abs(d));b.firstChild.style.transform=`translateX(${Math.max(-1,Math.min(1,d))*(S-12)*.425}px) scale(${1+n*.85})`})
    const x=songs[i],[hm,ap]=clock(x.at);text($('.now strong span',p),x.now?'now':hm);text($('.now small',p),x.now?'':ap+(sample?'':', '+day(x.at)))
    if(i!==cur){cur=i;paint()
      // like a radio: turn the dial while a clip plays and it moves on to the next song
      clearTimeout(tune);if(clip.on)tune=setTimeout(()=>{if(clip.on&&songs[cur].url!==clip.k)hear(songs[cur])},450)}}
  p.flow=flow
  tr.onscroll=flow;tr.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();to(cur+(e.key==='ArrowRight'?1:-1))}else if(e.key==='Enter'||e.key===' '){e.preventDefault();hear(songs[cur])}}
  let dg=null,mv=0;tr.onpointerdown=e=>{mv=0;if(e.pointerType==='mouse')dg=[e.clientX,tr.scrollLeft]}
  tr.onpointermove=e=>{if(!dg||!e.buttons)return;mv=Math.max(mv,Math.abs(e.clientX-dg[0]));if(mv>4){tr.style.scrollSnapType='none';tr.scrollLeft=dg[1]-(e.clientX-dg[0])*1.2}}
  tr.onpointerup=tr.onpointerleave=()=>{if(dg&&mv>4){to(Math.round(tr.scrollLeft/S));setTimeout(()=>tr.style.scrollSnapType='',400)}dg=null}
  bs.forEach((b,i)=>b.onclick=()=>{if(mv<5){to(i);hear(songs[i])}})
  cur=Math.min(cur,L);paint();to(cur,'instant');flow()
}

// moves the bar along with the song that is playing
let asked=0
function tickBar(){const s=songs[cur],c=$('.mini');if(!c||!s)return;if(clip.on&&clip.k===s.url){const d=clip.a.duration||30,n=clip.a.currentTime;text($('.time',c),`${mmss(n*1000)} / ${mmss(d*1000)}`);$('.prog i',c).style.width=n/d*100+'%';return $('.player').flow?.()}
  const len=s.length||0,run=s.now?s.progress+Date.now()-s.asOf:0,at=Math.max(0,Math.min(len,run))
  text($('.time',c),s.now?`${mmss(at)} / ${mmss(len)}`:mmss(len));$('.prog i',c).style.width=(len?at/len*100:0)+'%'
  if(LIVE&&s.now&&len&&run>len+1500&&Date.now()-asked>8000){asked=Date.now();liveSpot()}}
setInterval(tickBar,1000)

/* live data. both calls go to the small functions in /api. until they answer, the saved data stays */
const get=async u=>{const r=await fetch(u);if(!r.ok||!/json/.test(r.headers.get('content-type')))throw 0;return r.json()}
async function liveLeet(){try{const d=await get('/api/leetcode');if(!d.days)return;DAYS=new Map(Object.entries(d.days).map(([s,n])=>[Math.floor(s/86400),+n]));SOLVED=['All','Easy','Medium','Hard'].map(k=>+d.solved[k]||0);TODAY=Math.floor(Date.now()/DAY);drawHeat()}catch(e){}}
let key='';async function liveSpot(){if(document.hidden)return;try{const d=await get('/api/spotify');const s=fan([...(d.now?[{...d.now,asOf:d.now.at,at:Date.now(),now:true}]:[]),...(d.recent||[])]);if(!s.length)return
  const k=s.map(x=>x.url+(x.now||'')).join();if(k===key){if(d.now)Object.assign(songs[home()],{progress:d.now.progress,asOf:d.now.at});return tickBar()}
  key=k;const latest=sample||cur===home();songs=s;sample=false;const at=clip.k?songs.findIndex(x=>x.url===clip.k):-1;if(at>=0)cur=at;else if(latest)cur=home();drawRadio();hearing()}catch(e){}finally{$('.player').style.visibility='';$('#live').style.visibility=''}}
if(LIVE){$('.player').style.visibility=$('#live').style.visibility='hidden';liveLeet();liveSpot();setInterval(liveSpot,30000);setInterval(liveLeet,600000);document.addEventListener('visibilitychange',liveSpot)}

/* cat: click for a flip, drag to pick it up, let go to drop or throw it. it walks home by itself */
const cat=$('#cat'),duo=$('.duo'),C={x:0,y:0,vx:0,vy:0,r:0,mode:'idle',t:0};let moved=0,grab=null,loop=0
const put=()=>{duo.style.transform=C.x||C.y?`translate(${C.x.toFixed(1)}px,${C.y.toFixed(1)}px)`:'';cat.style.rotate=C.r.toFixed(1)+'deg';duo.classList.toggle('held',C.mode==='drag')}
const edge=()=>{const r=duo.getBoundingClientRect(),h=r.left-C.x;return[10-h,document.documentElement.clientWidth-r.width-10-h]}
const reset=()=>{cancelAnimationFrame(loop);loop=0;Object.assign(C,{x:0,y:0,vx:0,vy:0,r:0,mode:'idle'});grab=null;put()}
function tick(ts){
  const d=Math.min(2,(ts-C.t)/16.7||1);C.t=ts
  if(C.mode==='drag'){C.r+=(Math.max(-28,Math.min(28,C.vx*1.8))-C.r)*.18*d;C.vx*=.86}
  else if(C.mode==='fly'){const[lo,hi]=edge();C.vy+=1.1*d;C.x+=C.vx*d;C.y+=C.vy*d
    if(C.x<lo||C.x>hi){C.x=Math.max(lo,Math.min(hi,C.x));C.vx*=-.6}
    C.r+=C.vx*.5*d;C.r*=.95
    if(C.y>=0&&C.vy>=0){C.y=0;if(C.vy>5){C.vy*=-.42;C.vx*=.7;squash()}else{C.vy=C.vx=0;C.mode='rest';C.wait=ts+1400}}}
  else if(C.mode==='rest'){C.r*=.8;if(ts>C.wait)C.mode='home'}
  else if(C.mode==='home'){const s=Math.min(Math.abs(C.x),2.6*d);C.x-=Math.sign(C.x)*s;C.y=-Math.abs(Math.sin(ts/90))*5;C.r=Math.sin(ts/90)*7;if(Math.abs(C.x)<.5)return reset()}
  put();loop=requestAnimationFrame(tick)}
const run=()=>{if(!loop){C.t=performance.now();loop=requestAnimationFrame(tick)}}
const play=c=>{cat.classList.remove('flip','squash');void cat.offsetWidth;cat.classList.add(c)},squash=()=>play('squash')
cat.onpointerdown=e=>{if(e.button)return;moved=0;grab={px:e.clientX,py:e.clientY,x:C.x,y:C.y,lx:e.clientX,ly:e.clientY,at:e.timeStamp};cat.setPointerCapture(e.pointerId)}
cat.onpointermove=e=>{if(!grab)return;const dx=e.clientX-grab.px,dy=e.clientY-grab.py;moved=Math.max(moved,Math.hypot(dx,dy));if(moved<6)return
  cat.classList.remove('flip','squash');C.mode='drag';const[lo,hi]=edge();C.x=Math.max(lo,Math.min(hi,grab.x+dx));C.y=grab.y+dy
  const dt=Math.max(8,e.timeStamp-grab.at)/16.7;C.vx=C.vx*.5+(e.clientX-grab.lx)/dt*.5;C.vy=C.vy*.5+(e.clientY-grab.ly)/dt*.5;grab.lx=e.clientX;grab.ly=e.clientY;grab.at=e.timeStamp;still?put():run()}
cat.onpointerup=cat.onpointercancel=e=>{if(!grab)return;const late=e.timeStamp-grab.at>90;grab=null;if(moved<6)return
  if(still)return reset();if(late)C.vx=C.vy=0;C.vx=Math.max(-26,Math.min(26,C.vx));C.vy=Math.max(-26,Math.min(18,C.vy));if(C.y>0)C.vy=-8;C.mode='fly';run()}
cat.onclick=()=>{if(moved>=6){moved=0;return}if(still||C.mode==='drag')return;play('flip')
  for(let i=0;i<7;i++){const h=document.createElement('i');h.className='heart';h.textContent='♥';h.style.cssText=`--x:${(i-3)*24+Math.random()*12-6}px;--y:${-60-Math.random()*60}px;animation-delay:${i*25}ms`;duo.append(h);setTimeout(()=>h.remove(),1200)}}
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||still||C.mode!=='idle')return;const r=duo.getBoundingClientRect();if(!r.width||r.top>innerHeight||r.bottom<0)return;cat.style.rotate=Math.max(-8,Math.min(8,(e.clientX-r.left-r.width/2)/60))+'deg'})

/* pages */
function draw(){reset();drawMap();drawHeat();drawRadio();stack(opened,true)}
function route(){const h=location.hash.slice(1)||'home',pg=h==='work'?'work':'home',was=$('main:not([hidden])').id
  $$('main').forEach(m=>m.hidden=m.id!==pg);$$('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+h));if(pg!==was){if(clip.k)hush();draw()}
  if(h==='contact'||h==='radio')requestAnimationFrame(()=>$('#s-'+h).scrollIntoView({behavior:still?'instant':'smooth'}));else scrollTo(0,0)}
addEventListener('hashchange',route);$$('nav a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{if(a.hash===location.hash)route()}))
let lw=innerWidth,lh=innerHeight;addEventListener('resize',()=>{const w=innerWidth!==lw;if(w||Math.abs(innerHeight-lh)>120){lw=innerWidth;lh=innerHeight;draw()}})
route();draw();document.fonts?.ready.then(()=>drawMap())
}
