import { PESTS } from "../../config/pests.js";
import { setPlace } from "../../lib/picksStore.js";

/* Bug Hunt. The game draws straight into the SVG, sixty times a second, so React only supplies the empty board.
   onPlace(pestIds) runs when a building opens. Returns a function that ends the game. */
export function mountGame({ onPlace, navigate }) {
const $=i=>document.getElementById(i),stop=new AbortController(),{signal}=stop;
const ZERO='<svg viewBox="1839 306 306 306" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M2035.6 398.1C2023.3 389.3 2008.2 384.1 1992.0 384.1C1950.6 384.1 1917.0 417.7 1917.0 459.1C1917.0 476.7 1923.0 492.8 1933.2 505.6L1879.1 562.4C1854.2 535.2 1839.0 498.9 1839.0 459.1C1839.0 374.6 1907.5 306.1 1992.0 306.1C2029.1 306.1 2063.1 319.3 2089.6 341.3L2035.6 398.1ZM2145.0 459.1C2145.0 543.6 2076.5 612.1 1992.0 612.1C1954.8 612.1 1920.8 598.9 1894.3 576.9L1948.4 520.1C1960.7 528.9 1975.7 534.1 1992.0 534.1C2033.4 534.1 2067.0 500.5 2067.0 459.1C2067.0 441.5 2060.9 425.3 2050.8 412.5L2104.9 355.8C2129.8 383.0 2145.0 419.3 2145.0 459.1Z"/></svg>';
const use=(id,x,y,s)=>`<use href="#b-${id}" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
/* THE GAME
   Each place lists its pests. "path" is the route a pest walks; "fly" is the point it hovers round.
   "tunnels" are the galleries that the small worker termites use. */
const PALE="#F6E9CF";
const G=[
 {id:"house",n:"House",what:"this house",place:"House",
  tunnels:["M470 652C410 652 380 612 322 612S246 600 214 570","M500 650C580 660 626 616 706 618S776 596 790 570","M440 660C360 684 260 668 236 640"],
  pests:[{p:"termite",path:"M404 646C380 634 360 612 322 612S246 600 222 580",c:PALE,w:"Tunnelling under the soil, up into the walls"},
   {p:"cockroach",path:"M232 506H370",w:"Behind the kitchen cabinets"},{p:"ant",path:"M222 420H372",w:"Along the kitchen counter"},
   {p:"rat",path:"M282 222H720",w:"Up in the roof"},{p:"bedbug",path:"M548 476H690",w:"In the mattress seams"},{p:"mosquito",fly:[150,448],w:"Over the water pot outside"}]},
 {id:"flat",n:"Apartment",what:"this apartment",place:"Apartment",tunnels:[],
  pests:[{p:"bedbug",path:"M352 226H500",w:"In the bedroom mattress"},{p:"ant",path:"M352 434H520",w:"Along the kitchen counter"},
   {p:"cockroach",path:"M716 612V130",w:"Climbing the pipe shaft between floors"},{p:"rat",path:"M500 662H630",c:"#1D1A18",w:"In the basement parking"},{p:"mosquito",fly:[118,420],w:"Over the pot on the balcony"}]},
 {id:"cafe",n:"Cafe",what:"this cafe",place:"Restaurant or cafe",tunnels:[],
  pests:[{p:"cockroach",path:"M90 628H500V590",c:"#120D0A",w:"In the drain under the floor"},{p:"rat",path:"M676 476H776",w:"Behind the sacks in the store"},
   {p:"fly",fly:[826,420],w:"Round the bin outside"},{p:"fly",fly:[228,410],w:"Over the customers' table"},{p:"ant",path:"M316 418H392",w:"Heading for the cakes"}]},
 {id:"villa",n:"Villa",what:"this holiday villa",place:"Villa",
  tunnels:["M650 662C600 654 560 622 500 618S440 600 432 570","M680 656C740 640 770 610 830 604S862 588 866 570","M640 668C560 696 470 690 420 660"],
  pests:[{p:"termite",path:"M590 646C566 636 540 621 500 618S446 602 438 584",c:PALE,w:"Tunnelling under the wooden deck"},{p:"bedbug",path:"M582 264H710",w:"In the guest bed"},
   {p:"mosquito",fly:[78,440],w:"Over the water pot by the pool"},{p:"ant",path:"M428 524H610",w:"Coming in through the garden door"},{p:"cockroach",path:"M676 516H796",w:"Round the bathroom drain"}]},
 {id:"site",n:"Building site",what:"this building site",place:"Building site",
  tunnels:["M400 666C360 658 330 674 262 664S214 600 230 572","M430 660C470 632 560 666 610 634S628 590 640 570","M400 654C396 626 420 606 410 572"],
  pests:[{p:"termite",path:"M340 664C320 668 290 668 262 664S220 620 226 588",c:PALE,w:"Under the foundation, before the walls are up"},{p:"termite",path:"M340 300H470",w:"In the stacked timber"},
   {p:"rat",path:"M344 462H470",w:"Nesting behind the cement bags"},{p:"mosquito",fly:[790,420],w:"Over the open water drum"},{p:"ant",path:"M70 516Q104 486 140 508",w:"In the sand heap"}]}
];
/* levels: sp = speed, hp = sprays each bug needs, par = seconds for 3 and 2 stars */
const LV={house:{t:"Warm-up",r:"Six bugs, nice and slow.",sp:1,hp:1,par:[9,16]},
 flat:{t:"The runners",r:"These ones run twice as fast.",sp:2.1,hp:1,par:[9,16]},
 cafe:{t:"Lights out",r:"The cafe is closed. Find them with your torch.",sp:1.1,hp:1,dark:1,par:[16,30]},
 villa:{t:"Tough guests",r:"Each one needs two sprays, and runs after the first.",sp:1.2,hp:2,par:[16,28]},
 site:{t:"The queen",r:"Clear the site. Then the termite queen wakes up.",sp:1.5,hp:1,boss:1,par:[20,34]}};
const stars=new Map();let combo=0,best=0,lastHit=0,queen=false,cardTimer=0;
const NS="http://www.w3.org/2000/svg",still=matchMedia("(prefers-reduced-motion:reduce)");
let cur,left,bugs=[],workers=[],t0=0,lights=true;const cleared=new Set();
const pest=id=>PESTS.find(p=>p.id===id);

/* sound, made in the browser so there is nothing to download */
let AC,out,sound=true;try{sound=localStorage.getItem("bz-sound")!=="off"}catch{}
function tone(c,o,type,f0,f1,at,d,v,wob){
  const a=c.createOscillator(),q=c.createGain();a.type=type;a.frequency.setValueAtTime(f0,at);a.frequency.exponentialRampToValueAtTime(f1,at+d);
  if(wob){const w=c.createOscillator(),wg=c.createGain();w.frequency.value=wob;wg.gain.value=f0*.06;w.connect(wg).connect(a.frequency);w.start(at);w.stop(at+d)}
  q.gain.setValueAtTime(.0001,at);q.gain.exponentialRampToValueAtTime(v,at+Math.min(.02,d/4));q.gain.exponentialRampToValueAtTime(.0001,at+d);a.connect(q).connect(o);a.start(at);a.stop(at+d+.02)}
function noise(c,o,at,d,f,v,Q=1.5){
  const n=Math.ceil(c.sampleRate*d),b=c.createBuffer(1,n,c.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*(1-i/n);
  const s=c.createBufferSource(),q=c.createGain(),k=c.createBiquadFilter();s.buffer=b;k.type="bandpass";k.frequency.value=f;k.Q.value=Q;q.gain.value=v;s.connect(k).connect(q).connect(o);s.start(at)}
const VOICE={
 cockroach(c,o,t){for(let i=0;i<7;i++)noise(c,o,t+i*.034,.03,4200+i%2*1500,.9,3);noise(c,o,t+.25,.09,1500,1.3);return .32},
 ant(c,o,t){for(let i=0;i<5;i++)tone(c,o,"triangle",2100+i*170,1500,t+i*.05,.03,.35);return .28},
 termite(c,o,t){for(let i=0;i<5;i++){tone(c,o,"sine",240,110,t+i*.075,.06,.9);noise(c,o,t+i*.075,.022,900,.9)}return .4},
 rat(c,o,t){tone(c,o,"triangle",2300,3300,t,.08,.4);tone(c,o,"triangle",3100,1900,t+.11,.14,.45);return .27},
 bedbug(c,o,t){tone(c,o,"sine",520,130,t,.13,.8);tone(c,o,"sine",420,110,t+.13,.13,.6);return .28},
 mosquito(c,o,t){tone(c,o,"sawtooth",640,760,t,.3,.16,28);noise(c,o,t+.3,.05,1900,1.6);return .37},
 fly(c,o,t){tone(c,o,"sawtooth",185,215,t,.28,.3,34);noise(c,o,t+.28,.06,1300,1.6);return .36},
 tick(c,o,t){tone(c,o,"sine",420,300,t,.06,.35);return .06},
 found(c,o,t,k){const f=523.25*Math.pow(2,[0,2,4,7,9,12][Math.min(k,5)]/12);tone(c,o,"sine",f,f,t,.28,.45);tone(c,o,"sine",f*2,f*2,t,.18,.12)},
 zero(c,o,t){[523.25,659.25,783.99,1046.5].forEach((f,i)=>{tone(c,o,"sine",f,f,t+i*.1,i===3?.8:.3,.45);tone(c,o,"triangle",f/2,f/2,t+i*.1,.3,.15)})}
};
const hear=function(id,k){
  if(!sound)return;
  try{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();out=AC.createGain();out.gain.value=.75;out.connect(AC.destination)}
    if(AC.state==="suspended")AC.resume();
    const t=AC.currentTime+.02,wait=k===undefined?0:.13;if(wait){noise(AC,out,t,.26,6800,.75,.7);noise(AC,out,t,.2,9500,.5,.8)}
    const end=wait+VOICE[id](AC,out,t+wait);
    if(k!==undefined)k==="zero"?VOICE.zero(AC,out,t+end):VOICE.found(AC,out,t+end,k)}catch{}
};
$("snd").setAttribute("aria-pressed",sound);
$("snd").onclick=()=>{sound=!sound;$("snd").setAttribute("aria-pressed",sound);try{localStorage.setItem("bz-sound",sound?"on":"off")}catch{}hear("tick")};

/* drawing a place */
const svgEl=(n,a)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);return e};
function count(){$("n").innerHTML=left||ZERO;$("n").classList.remove("pop");void $("n").offsetWidth;$("n").classList.add("pop");$("game").classList.toggle("zero",!left)}
function tabs(){
  $("places").innerHTML=G.map(s=>`<button type="button" data-place="${s.id}" aria-pressed="${s===cur}" aria-label="Level ${G.indexOf(s)+1}, ${s.n}"><i>${G.indexOf(s)+1}</i>${s.n}${cleared.has(s.id)?'<svg class="ok" viewBox="0 0 16 16" role="img" aria-label="cleared"><path d="M3 8.500L6.500 12 13 4.500"/></svg>':""}</button>`).join("");
}
function load(id,quiet){
  const old=cur;cur=G.find(s=>s.id===id);left=cur.pests.length;t0=0;$("clock").textContent="0 s";
  document.querySelectorAll(".scene").forEach(s=>s.id==="s-"+id?s.removeAttribute("display"):s.setAttribute("display","none"));
  $("bugs").innerHTML=cur.pests.map((b,i)=>`<g class="bug" role="button" tabindex="0" data-i="${i}" aria-label="${pest(b.p).n}. ${b.w}" style="color:${b.c||"#2B211B"}"><circle r="54" fill="transparent"/><circle class="halo" r="43"/><g class="i">${use(b.p,-37,-37,74)}</g><g class="r" fill="none" stroke="#F79E1B" stroke-width="7"><circle r="43"/><path class="bar" d="M-30 30L30-30"/></g></g>`).join("");
  bugs=cur.pests.map((b,i)=>{const g=$("bugs").children[i],o={g,i:g.querySelector(".i"),b,ph:Math.random()*6,dir:Math.random()<.5?-1:1,rest:0};
    if(b.path){o.path=svgEl("path",{d:b.path});o.len=o.path.getTotalLength();o.at=o.len*(.25+Math.random()*.5);o.sp=b.p==="rat"?95:b.p==="cockroach"?80:b.p==="bedbug"?22:b.p==="termite"?34:48}
    o.sp=(o.sp||0)*LV[id].sp;o.hp=LV[id].hp;step(o,0);return o});queen=false;
  $("workers").innerHTML="";workers=[];
  cur.tunnels.forEach(d=>{for(let k=0;k<5;k++){const g=svgEl("g",{style:"color:"+PALE});g.innerHTML=use("termite",-13,-13,26);$("workers").append(g);const path=svgEl("path",{d}),len=path.getTotalLength();workers.push({g,path,len,at:len*(k+Math.random()*.5)/5,dir:k%2?1:-1,sp:16+Math.random()*10})}});
  workers.forEach(w=>crawl(w,0));
  onPlace([...new Set(cur.pests.map(b=>b.p))]);if(old)setPlace(cur.place);
  tabs();$("game").classList.remove("zero");$("n").textContent=left;
  intro();if(on)startLevel();
}
const LINE={house:["Six freeloaders moved in","None of them pay rent."],flat:["Five neighbours you never met","They did not come to say hello."],cafe:["Five guests who never pay the bill","And they never leave a tip."],villa:["Five guests checked in","Nobody booked them."],site:["Five squatters on site","They moved in before you did."]};
const TAP=matchMedia("(pointer:coarse)").matches?"Tap":"Click";
function intro(){const L=LINE[cur.id];$("say").innerHTML=`<h3>${L[0]}</h3><p>${L[1]} ${TAP} each one to spray it.${cur.tunnels.length?" Check under the floor too.":""}</p>`;$("game").classList.toggle("wait",!on);if(!on){$("gh").textContent=L[0]+". "+L[1];$("gp").innerHTML=`<b>${TAP} every bug to spray it.</b> Five levels, and each one is harder.`}tip()}
let on=false;
function startLevel(){clearTimeout(cardTimer);$("gcard").hidden=true;$("fx").querySelectorAll(".conf").forEach(e=>e.remove());combo=best=lastHit=0;t0=performance.now();document.body.classList.add("bzplay");
  const L=LV[cur.id],k=G.indexOf(cur)+1,b=$("lvl");const pt=$("places").querySelector("[aria-pressed=true]");$("places").scrollLeft=pt.offsetLeft-$("places").offsetLeft-($("places").clientWidth-pt.offsetWidth)/2;dim(!L.dark);if(L.dark)aim(450,420);
  b.innerHTML=`<b>Level ${k}</b><span>${L.t}</span>`;b.classList.remove("go");$("house").classList.remove("in");void b.offsetWidth;b.classList.add("go");$("house").classList.add("in");
  $("say").innerHTML=`<h3>Level ${k}: ${L.t}</h3><p>${L.r} ${L.dark?(TAP==="Tap"?"Drag your finger to move the light.":"Move the mouse to point the light."):TAP+" to spray."}${k===1?" Check under the floor too.":""}</p>`}
function begin(){if(on)return;on=true;$("game").classList.remove("wait");$("gcard").hidden=true;intro();startLevel();document.body.classList.add("bzplay");const R=$("game").getBoundingClientRect(),low=innerWidth<701?56:0;if(R.bottom>innerHeight-low||R.top<64){const y=Math.max(0,R.top+scrollY-(innerWidth<901?74:78));scrollTo({top:y,behavior:still.matches?"auto":"smooth"})}bugs[0].g.focus({preventScroll:true});bugs[0].g.blur()}
let goNext=null;
$("gcard").addEventListener("click",e=>{const a=e.target.closest("a");if(a){e.preventDefault();return navigate(a.getAttribute("href"))}hear("tick");if(goNext){const f=goNext;goNext=null;f()}else begin()},{signal});
const star=n=>`<div class="stars" role="img" aria-label="${n} of 3 stars">${[1,2,3].map(i=>`<svg viewBox="0 0 24 24" class="${i<=n?"y":""}" style="--d:${i*.14}s"><path d="M12 2.500L14.900 8.700 21.700 9.500 16.700 14.100 18 20.800 12 17.500 6 20.800 7.300 14.100 2.300 9.500 9.100 8.700Z"/></svg>`).join("")}</div>`;
function levelCard(s,n){
  const k=G.indexOf(cur),nx=[...G.slice(k+1),...G.slice(0,k)].find(x=>!cleared.has(x.id)),c=$("gcard"),tot=[...stars.values()].reduce((a,b)=>a+b,0);
  const fast=best>1?` Best streak: ${best} in a row.`:"";
  c.firstElementChild.className="done";$("fx").querySelectorAll(".tip,.pts").forEach(e=>e.remove());
  c.firstElementChild.innerHTML=nx?`${star(n)}<h2>Level ${k+1} cleared</h2><p>${s} second${s===1?"":"s"}.${fast}</p><div class="nextl"><span>Next</span><b>Level ${G.indexOf(nx)+1}: ${LV[nx.id].t}</b><em>${nx.n}. ${LV[nx.id].r}</em></div><button type="button" class="btn">Start level ${G.indexOf(nx)+1}</button>`
   :`<img src="/face-laugh.webp" alt="" width="240" height="240"><h2>${tot>12?"Chief bug hunter!":tot>8?"Senior bug hunter!":"Trainee with promise!"}</h2><p><b>${tot} of 15 stars.</b> All five levels cleared. Real bugs do not wait to be tapped. That is our job.</p><a class="btn" href="/book.html">Send in the pros</a><button type="button" class="lnk">Play again</button>`;
  goNext=nx?()=>load(nx.id):()=>{cleared.clear();stars.clear();load("house")};
  c.hidden=false;c.querySelector("button")?.focus({preventScroll:true});
  $("places").querySelector("[aria-pressed=true]").scrollIntoView({block:"nearest",inline:"center"});
  if(!nx&&!still.matches)for(let i=0;i<46;i++){const e=svgEl("rect",{class:"conf",x:Math.random()*900,y:0,width:11,height:17,rx:2,fill:["#F79E1B","#3066A4","#FDBC59","#fff"][i%4],style:`--r:${Math.random()*720-360}deg;--x:${Math.random()*160-80}px;animation-delay:${Math.random()*.9}s`});$("fx").append(e)}
}
function pop(x,y,t){const e=svgEl("text",{class:"pts",x:Math.max(110,Math.min(790,x)),y:y-46,"text-anchor":"middle"});e.textContent=t;$("fx").append(e);setTimeout(()=>e.remove(),900)}
function wakeQueen(){
  queen=true;left=1;const i=bugs.length,b={p:"termite",path:"M250 662C340 640 470 676 640 640",w:"The termite queen, under the site",c:PALE},g=svgEl("g",{class:"bug queen",role:"button",tabindex:0,"data-i":i,"aria-label":"The termite queen. Spray her five times",style:"color:"+PALE});
  g.innerHTML=`<circle r="84" fill="transparent"/><circle class="halo" r="70"/><circle class="life" r="70" pathLength="5"/><g class="i">${use("termite",-62,-62,124)}</g><path class="crown" d="M-22-66L-26-94-11-82 0-100 11-82 26-94 22-66Z"/><g class="r" fill="none" stroke="#F79E1B" stroke-width="9"><circle r="70"/><path class="bar" d="M-49 49L49-49"/></g>`;
  $("bugs").append(g);const o={g,i:g.querySelector(".i"),b,ph:0,dir:1,rest:0,hp:5,sp:120};o.path=svgEl("path",{d:b.path});o.len=o.path.getTotalLength();o.at=o.len*.5;bugs.push(o);step(o,0);count();
  $("say").innerHTML="<h3>The queen is awake!</h3><p>She is under the ground. Spray her five times, and keep up.</p>";pop(450,560,"The queen!")}

function tip(){$("fx").querySelector(".tip")?.remove();if(!on||LV[cur.id].dark||cur.id!=="house"||left<cur.pests.length)return;const o=bugs.find(b=>!b.b.fly&&b.b.p!=="termite"),e=svgEl("g",{class:"tip"});e.innerHTML=`<g class="tb"><path d="M-70-116H70A12 12 0 0 1 82-104V-74A12 12 0 0 1 70-62H14L0-44-14-62H-70A12 12 0 0 1-82-74V-104A12 12 0 0 1-70-116Z" fill="#F79E1B"/><text y="-80" text-anchor="middle" font-size="27" font-weight="800" fill="#143B68">${TAP} me!</text></g>`;$("fx").append(e);o.tip=e}
const QUIP={cockroach:"Midnight snacker, evicted",ant:"Picnic cancelled",termite:"Caught eating the furniture",rat:"Upstairs tenant, evicted",bedbug:"Out of bed. Now.",mosquito:"Blood bank closed",fly:"Table for none"};
/* moving */
function crawl(w,dt){
  w.at+=w.dir*w.sp*dt;if(w.at>w.len||w.at<0){w.dir*=-1;w.at=Math.max(0,Math.min(w.len,w.at))}
  const a=w.path.getPointAtLength(w.at),b=w.path.getPointAtLength(Math.max(0,Math.min(w.len,w.at+w.dir*3))),e=w.path.getPointAtLength(Math.max(0,w.at-w.dir*3));
  const h=Math.atan2(b.y-e.y,b.x-e.x)*57.3+90;w.g.setAttribute("transform",`translate(${a.x} ${a.y}) rotate(${h})`);
}
function step(o,dt){
  o.ph+=dt;const f=o.b.fly;
  if(f){o.x=f[0]+Math.sin(o.ph*1.7)*26+Math.sin(o.ph*4.1)*8;o.y=f[1]+Math.cos(o.ph*2.3)*18+Math.sin(o.ph*5.3)*6;o.i.setAttribute("transform",`rotate(${Math.sin(o.ph*3)*14})`)}
  else{
    if(o.rest>0)o.rest-=dt;else{if(o.boost>0)o.boost-=dt;o.at+=o.dir*o.sp*(o.boost>0?3:1)*dt;if(o.at>=o.len||o.at<=0){o.at=Math.max(0,Math.min(o.len,o.at));o.dir*=-1;o.rest=.5}else if(!(o.boost>0)&&Math.random()<dt*(cur.id==="flat"?.2:.45))o.rest=.4+Math.random()*1.1}
    const a=o.path.getPointAtLength(o.at),k=6,b=o.path.getPointAtLength(Math.min(o.len,o.at+k)),e=o.path.getPointAtLength(Math.max(0,o.at-k)),wob=o.rest>0?0:Math.sin(o.ph*26)*5;
    o.x=a.x;o.y=a.y;
    if(o.b.p==="rat")o.i.setAttribute("transform",`scale(${o.dir} 1) translate(0 ${o.rest>0?0:Math.abs(Math.sin(o.ph*14))*-4})`);
    else o.i.setAttribute("transform",`rotate(${Math.atan2((b.y-e.y)*o.dir,(b.x-e.x)*o.dir)*57.3+90+wob})`);
  }
  o.g.setAttribute("transform",`translate(${o.x} ${o.y})`);if(o.tip)o.tip.setAttribute("transform",`translate(${Math.max(95,Math.min(805,o.x))} ${o.y})`);
}
let last=0,seen=true;
function loop(t){if(stop.signal.aborted||!$("clock"))return;if(on&&t0&&left){const q=Math.floor((performance.now()-t0)/1000)+" s";if($("clock").textContent!==q)$("clock").textContent=q}const dt=Math.min(.05,(t-last)/1000);last=t;if(seen&&!still.matches){bugs.forEach(o=>{if(!o.done&&!o.held&&o.g!==document.activeElement)step(o,dt)});workers.forEach(w=>crawl(w,dt))}requestAnimationFrame(loop)}
requestAnimationFrame(loop);
const vis=new IntersectionObserver(([e])=>{seen=e.isIntersecting;document.body.classList.toggle("bzplay",seen&&on&&left>0)});vis.observe($("game"));

/* catching */
function hit(g){
  const o=bugs[g.dataset.i];if(!o)return;const b=o.b,p=pest(b.p);
  if(!on)begin();if(o.done){hear(b.p);if(left)$("say").innerHTML=`<h3>${QUIP[b.p]}</h3><p><b>${p.n}.</b> In real life: ${p.fix.charAt(0).toLowerCase()+p.fix.slice(1)}</p>`;return}
  if(!t0)t0=performance.now();
  const now=performance.now();if(lastHit&&now-lastHit<1500){combo++;best=Math.max(best,combo);if(combo>1)pop(o.x,o.y,combo+" in a row!")}else combo=1;lastHit=now;
  const puff=()=>{const s0=svgEl("g",{transform:`translate(${o.x} ${o.y})`});s0.append(svgEl("circle",{r:30}));for(let k=0;k<9;k++){const a=k/9*6.28,m=20+Math.random()*50;s0.append(svgEl("circle",{class:"mist",r:5+Math.random()*7,cx:Math.cos(a)*22,cy:Math.sin(a)*22,style:`--x:${Math.cos(a)*m}px;--y:${Math.sin(a)*m}px`}))}$("fx").append(s0);setTimeout(()=>s0.remove(),650)};
  if(--o.hp>0){puff();hear(b.p);g.classList.add("hurt");g.style.setProperty("--hp",o.hp);o.boost=.8;o.rest=0;if(Math.random()<.5)o.dir*=-1;bugs.forEach(q=>{q.tip?.remove();q.tip=null});if(g.classList.contains("queen"))$("say").innerHTML=`<h3>${o.hp} more to go!</h3><p>She runs when you spray her. Stay on her.</p>`;else $("say").innerHTML="<h3>One more spray!</h3><p>Tough guest. It is running, so be quick.</p>";return}
  o.done=true;g.classList.add("done");o.i.setAttribute("transform","rotate(0)");left--;bugs.forEach(q=>{q.tip?.remove();q.tip=null});const wake=!left&&LV[cur.id].boss&&!queen;if(!wake)count();hear(b.p,left?Math.max(0,cur.pests.length-left-1):wake?5:"zero");
  const s0=svgEl("g",{transform:`translate(${o.x} ${o.y})`});s0.append(svgEl("circle",{r:30}));
  for(let k=0;k<12;k++){const a=k/12*6.28+Math.random()*.4,m=20+Math.random()*50;s0.append(svgEl("circle",{class:"mist",r:5+Math.random()*7,cx:Math.cos(a)*22,cy:Math.sin(a)*22,style:`--x:${Math.cos(a)*m}px;--y:${Math.sin(a)*m}px`}))}
  $("fx").append(s0);setTimeout(()=>s0.remove(),650);
  if(wake)return wakeQueen();
  if(left){$("say").innerHTML=`<h3>${QUIP[b.p]}</h3><p><b>${p.n}.</b> In real life: ${p.fix.charAt(0).toLowerCase()+p.fix.slice(1)}</p>`;return}
  document.body.classList.remove("bzplay");cleared.add(cur.id);tabs();dim(true);
  const s=Math.max(1,Math.round((performance.now()-t0)/1000)),par=LV[cur.id].par,n=s<=par[0]?3:s<=par[1]?2:1,id=cur.id;stars.set(id,Math.max(n,stars.get(id)||0));
  $("clock").textContent=s+" s";
  $("say").innerHTML=`<h3>Zero bugs in ${s} second${s===1?"":"s"}!</h3><p>${s<9?"Faster than a cockroach.":s<25?"Good reflexes. We are hiring, by the way.":"You got there. The rat sent a thank-you card."}</p>`;
  cardTimer=setTimeout(()=>{if(cur.id===id&&!left)levelCard(s,n)},still.matches?200:850);
}
$("bugs").addEventListener("pointerdown",e=>{const g=e.target.closest(".bug");if(g&&e.button===0){const o=bugs[g.dataset.i];if(o)o.held=true}},{signal});
["pointerup","pointercancel"].forEach(n=>addEventListener(n,()=>bugs.forEach(o=>o.held=false),{signal}));
$("bugs").addEventListener("click",e=>{const g=e.target.closest(".bug");if(g)hit(g)},{signal});
$("bugs").addEventListener("keydown",e=>{const g=e.target.closest(".bug");if(g&&(e.key==="Enter"||e.key===" ")){e.preventDefault();hit(g)}},{signal});
$("places").addEventListener("click",e=>{const b=e.target.closest("[data-place]");if(b){const id=b.dataset.place;load(id);$("places").querySelector("[aria-pressed=true]").focus()}},{signal});

/* torch */
function dim(on){lights=on;$("night").toggleAttribute("display",false);if(on)$("night").setAttribute("display","none");$("house").classList.toggle("torch",!on);$("torch").setAttribute("aria-pressed",!on)}
function aim(x,y){$("spot").setAttribute("cx",x);$("spot").setAttribute("cy",y)}
$("torch").onclick=()=>{begin();if(lights&&!left)load(cur.id);dim(!lights)};
const point=e=>{const m=$("house").getScreenCTM();if(m&&!lights){const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());aim(q.x,q.y)}};
$("house").addEventListener("pointermove",point,{signal});$("house").addEventListener("pointerdown",point,{signal});
$("bugs").addEventListener("focusin",e=>{const g=e.target.closest(".bug");if(g&&!lights)aim(bugs[g.dataset.i].x,bugs[g.dataset.i].y)},{signal});


load("house");

return()=>{
  stop.abort();vis.disconnect();clearTimeout(cardTimer);document.body.classList.remove("bzplay");AC?.close();
  ["bugs","fx","workers","places","say"].forEach(i=>$(i)?.replaceChildren());
};
}
