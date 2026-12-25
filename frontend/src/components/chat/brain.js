import { KB } from "./knowledge.js";

/* ---------- understanding ---------- */
const STOP=new Set("a an the is are am was were be been i we you he she it they my our your me us do does did can could would should will shall may to of in on at for from with and or if so that this these those there here have has had get got any some please pls sir madam kindly just also very much hai ka ki ke ko kya mein main se ho hota about want tell know like need think guess really my mine im ive its dont does doing done being been then than too even still2 lot lots many2 everything something liye bhi thing things sir ji bhai yaar".split(" "));
const SYN={kitna:"much",kitne:"much",kharcha:"cost",daam:"cost",paisa:"cost",paise:"cost",rs:"cost",rupees:"cost",charge:"cost",charges:"cost",costs:"cost",pricing:"price",prices:"price",rates:"rate",dawa:"dawai",medicine:"dawai",kids:"child",kid:"child",children:"child",childs:"child",baby:"child",babies:"child",toddler:"child",infant:"child",bachha:"child",bachon:"child",bacche:"child",dogs:"dog",cats:"cat",puppy:"dog",kutta:"dog",billi:"cat",annual:"yearly",year:"yearly",amcs:"amc",contracts:"contract",ghar:"house",home:"house",flat:"house",apartment:"house",bhk:"house",hotels:"hotel",restaurants:"restaurant",resturant:"restaurant",restraunt:"restaurant",kitchens:"kitchen",rooms:"room",guests:"guest",timings:"timing",hrs:"hours",hr:"hours",aaj:"today",kal:"tomorrow",raat:"night",smells:"smell",smelly:"smell",licensed:"licence",license:"licence",lisence:"licence",guaranty:"guarantee",garantee:"guarantee",gaurantee:"guarantee",waranty:"warranty",cancelled:"cancel",cancelling:"cancel",cancellation:"cancel",rescheduling:"reschedule",moping:"mop",mopping:"mop",cleaning:"clean",cleaned:"clean",sprayed:"spray",spraying:"spray",treated:"treat",treating:"treat",treatments:"treatment",visits:"visit",services:"service",technicians:"technician",chemicals:"chemical",insecticides:"insecticide",reviews:"review",preparing:"prepare",preparation:"prepare",pests:"pest",bugs:"bug",insects:"insect",keeda:"insect",keede:"insect",kida:"insect",returning:"back",returned:"back",return:"back",came:"come",comes:"come",coming:"come",vaapas:"wapas",wapis:"wapas",safely:"safe",safety:"safe",harmful:"safe",dangerous:"safe",danger:"safe",surakshit:"safe",plans:"plan",months:"month",monthly:"month",booked:"book",bookings:"book",furnitures:"furniture",drilling:"drill",holes:"hole",stains:"stain",jobs:"job",complain:"complaint",complaints:"complaint",buildings:"building",offices:"office",shops:"shop"};
const norm=s=>String(s).toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[’']/g,"").replace(/24\s*[x*]\s*7/g,"24/7").replace(/bed[\s-]+bugs?/g,"bedbug").replace(/white[\s-]+ants?/g,"whiteant").replace(/wood[\s-]+borers?/g,"woodborer").replace(/fruit[\s-]+fl(y|ies)/g,"fruitfly").replace(/silver[\s-]+fish/g,"silverfish").replace(/house[\s-]+fl(y|ies)/g,"housefly").replace(/(\d)\s*bhk/g,"$1 bhk").replace(/a\.m\.c\.?/g,"amc").replace(/[^a-z0-9/\s]/g," ").replace(/\b(too|so) many\b/g," ").replace(/\b(ur|r|u|no)\b/g,m=>({ur:"your",r:"are",u:"you"})[m]||m).replace(/\s+/g," ").trim();
const stem=t=>SYN[t]||(t.length>4&&/[^s]s$/.test(t)&&SYN[t.slice(0,-1)])||t;
const PESTW={};for(const p in KB.pests)KB.pests[p].w.split(" ").forEach(w=>PESTW[w]=p);
const toks=s=>norm(s).split(" ").filter(Boolean);
const vocab=new Set(Object.keys(PESTW)),docs=[],df={};
for(const id in KB.i){[KB.i[id][0],...KB.i[id][1].split("|")].forEach(ph=>{const all=toks(ph).map(stem),k=all.filter(t=>!STOP.has(t)),t=[...new Set(k.length?k:all)];t.forEach(x=>{df[x]=(df[x]||0)+1;vocab.add(x)});docs.push({id,t,n:norm(ph)})})}
Object.keys(SYN).forEach(w=>vocab.add(w));"reach coach beach teach place plant paint print point right light might night sight water later other mother father rather another under never every early table cable small shall start state story study sweet sleep speak spare stand their there where while white whole write wrong young house horse mouse mount month money music round sound found bread break bring build bathe times items trial train times please".split(" ").forEach(w=>vocab.add(w));
const WEAK=new Set("ok okay sure yes no now right available next first last still back day week company team money how what when who which where why all house room kitchen garden wall ceiling bathroom bedroom garage balcony door come get give take use make after before during go out good more one time day days pest bug insect treat treatment service control".split(" "));
const N=docs.length,idf=t=>Math.log(1+N/(1+(df[t]||0)))*(WEAK.has(t)?.45:df[t]?1:.5);
const ROOM=new Set("house room kitchen garden wall ceiling bathroom bedroom garage balcony door cupboard wardrobe drain sink toilet mein ghar bahut hai lag gaya sugar rid get found saw seen seeing see spotted infestation problem issue under behind inside".split(" "));
docs.forEach(d=>d.len=Math.sqrt(d.t.reduce((a,t)=>a+idf(t)**2,0)));
function dist(a,b,max){if(Math.abs(a.length-b.length)>max)return 9;let p=[...Array(b.length+1).keys()],pp;for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])c[j]=Math.min(c[j],pp[j-2]+1)}pp=p;p=c}return p[b.length]}
const fixc={};
function fix(t){if(vocab.has(t)||STOP.has(t)||t.length<5||/\d/.test(t))return t;if(t in fixc)return fixc[t];const max=t.length>7?2:1;let best=t,bd=max+1;for(const w of vocab){if(w.length<4||w[0]!==t[0])continue;const d=dist(t,w,max);if(d<bd){bd=d;best=w}}return fixc[t]=best}
/* safety comes before everything */
const URGENT=[
 ["petpoison",/\b(dog|cat|pet|puppy|kitten|parrot|bird|rabbit)s?\b.*\b(ate|eaten|eat|licked|swallow\w*|vomit\w*|poison\w*|drank|foaming|collapsed)\b|\b(ate|licked|swallowed|drank)\b.*\b(dog|cat|pet|puppy)\b/],
 ["poison",/\b(swallow\w*|drank|drunk|ingest\w*|inhal\w*|poisoned|unconscious|faint\w*|vomit\w*|convuls\w*|seizures?|fits|cant breathe|cannot breathe|difficulty (in )?breathing|trouble breathing|breathless|dizzy|dizziness|nausea|burning eyes|eyes? (is|are)? ?burning|in (my|his|her|the) (eye|eyes|mouth)|on (my|his|her) skin|zeher)\b|\b(ate|eaten|licked|put)\b.*\b(gel|bait|poison|chemical|tablet|powder|medicine|dawai|spray)\b/],
 ["snake",/\b(snakes?|cobra|viper|saap|python)\b/],
 ["bite",/\b(bitten|bite marks?|bites? on|stung|sting|got bites|rash|itchy bites|itching)\b/]];
/* clear signs of what is being asked, strongest first */
const SIG=[
 ["complaint",/\b(complain\w*|unhappy|not (happy|satisfied)|worst|rude|cheated|disappointed|bad (experience|service)|(no one|nobody) (came|turned|showed|replied)|did not (come|turn up|show up)|waste of money)\b/],
 ["stillsee",/\b(still|again|(came|come|coming|keep|keeps|comes|are|is) (coming )?back|returned|not working|didnt work|did not work|no (result|effect|difference)|after (your|the) (service|treatment|visit|spray\w*)|more .* than before|wapas)\b/],
 ["outside",/\b(karwar|mumbai|pune|bangalore|bengaluru|belgaum|belagavi|sindhudurg|ratnagiri|delhi|hyderabad|kolhapur|hubli|sawantwadi|outside goa)\b/],
 ["often",/\b(how often|how frequently|how many times (in )?a year|once a year|every \d+ months?)\b/],
 ["cheaper",/\b(best (price|rate|deal)|discounts?|offers?|cheaper|costly|expensive|negotiat\w*|reduce the (price|rate))\b/],
 ["price",/\b(cost|costs|price|prices|pricing|charges?|rates?|kitna|kitne|how much|budget|quote|quotation|estimate|kharcha|paisa)\b/],
 ["visits",/\b(how many (visits|times|services|sessions|treatments)|(one|single) (visit|treatment|time|service) (is )?enough|second (visit|treatment|service)|enough)\b/],
 ["warranty",/\b(warrant\w*|guarant\w*)\b/],
 ["pregnant",/\b(pregnan\w*|asthma\w*|allerg\w*|breathing)\b/],
 ["pets",/\b(my|our|for|the|have a|two|to) (dogs?|cats?|pets?|puppy|parrot|rabbit)\b/],
 ["kids",/\b(safe|harm\w*|toxic|poisonous|danger\w*|kids?|children|child|baby|newborn|infant|side effects?|\d+ (months?|years?) old)\b/],
 ["prevent",/\b(prevent\w*|avoid|stop|keep .*(away|out|free)|tips|home remed\w*|naturally)\b/],
 ["selfspray",/\b(i|we) (already )?(used|tried|sprayed|put|bought)\b/],
 ["duration",/\bhow long (does|will|is) (it|the|this)( \w+)? (take|treatment|visit)|how much time\b/],
 ["leave",/\b(leave (the |my |our )?(house|home|flat|room)|stay (out|inside|at home|in the)|go back in|vacate|sleep in)\b/],
 ["products",/\b(chemicals?|insecticide|which (medicine|spray|gel|product)|what (do you )?(use|spray)|dawai)\b/],
 ["prepare",/\b(prepare|before you come|before the (visit|treatment)|get ready)\b/],
 ["construction",/\b(pre construction|new (building|construction|house)|under construction|builder|site)\b/],
 ["drill",/\b(drill\w*|holes? in (the |my )?(floor|wall|tile)s?)\b/],
 ["forever",/\b(permanent\w*|forever|for good|never come|completely)\b/],
 ["guest",/\b(tell|reply|say|message).*(guest)|guest.*(reply|angry)\b/],
 ["airbnb",/\b(airbnb|homestay|guests?)\b/],
 ["photo",/\b(photos?|pictures?|pics?|image)\b/],
 ["soon",/\b(urgent\w*|today|immediately|asap|right now|tonight)\b/],
 ["fumigation",/\b(fog|fogging|fumigat\w*)\b/],
 ["night",/\b(midnight|late night|at night|after (closing|\d+ pm)|sundays?|holidays?)\b/],
 ["privacy",/\b(do|will|what) .*(with|sell|share|store|save) .*(my|this) (number|phone|details|data|information|chat)\b/],
 ["licence",/\b(licen[cs]e\w*|registered with|government registered)\b/],
 ["book",/\b(book|appointment|schedule|send (someone|a technician|somebody))\b/],
 ["pestslist",/\bdo you (treat|do|handle|kill|control)\b/]];
function understand(text,ctx){
  ctx=ctx||{};const n=norm(text);const calm=/\b(amcs?|yearly|annual|repellents?|prevention|prevent|keep (snakes?|them) away|snake (treatment|control|service))\b/.test(n)&&!/\b(bit|bite|bites|bitten|now|inside|in (my|the|our) (house|room|kitchen|bathroom|garden|car)|saw|see|there is)\b/.test(n);if(calm&&/\bsnakes?\b/.test(n))return{kind:"topic",id:/\b(amcs?|yearly|annual)\b/.test(n)?"amcincl":"snakeaway",score:1,pest:null,alts:[]};
  if(/\b(powder|dust|holes?)\b.*\b(wood\w*|furniture|cupboard|bed|door|beam)\b|\b(wood\w*|furniture|cupboard|beam)\b.*\b(powder|dust|holes?)\b/.test(n)&&!/mud|gel|borer|termite|bedbug/.test(n))return{kind:"pest",id:"borer",pest:"borer"};
  if(/\b(amcs?|yearly plan)\b/.test(n)&&/\b(building sites?|construction|under construction)\b/.test(n))return{kind:"topic",id:"amcsite",score:1,pest:null,alts:[]};
  for(const [id,re] of URGENT)if(re.test(n)&&!(id==="poison"&&/\b(if|what happens|is it safe|safe)\b/.test(n)&&!/\b(child|baby|son|daughter|kid|he|she)\b.*\b(ate|swallowed|drank|licked)\b/.test(n)))return{kind:"urgent",id};
  const raw=n.split(" ").filter(Boolean).map(fix);let pest=null;const t=[];
  raw.forEach(w=>{const s=PESTW[w];if(s){pest=pest||s;if(["dengue","malaria"].includes(w))t.push(w)}else t.push(stem(w))});
  const key=[...new Set(t.filter(x=>!STOP.has(x)&&!(pest&&ROOM.has(x))))],q=key.length||pest?key:[...new Set(t)];
  const has=re=>re.test(n),plan=has(/\b(amcs?|contracts?|yearly|annual|subscription|maintenance)\b|\b(your|the|a|any|which|yearly|monthly|regular) plans?\b/);
  const rule=has(/\b(amcs?|yearly|annual|plan|contract)\b/)&&has(/\b(refund\w*|money back|cancel\w*)\b/)?"amccancel":has(/\b(heat|heating|steam)\b/)||has(/\bmattress(es)?\b.*\b(throw|discard|save|keep|damage\w*)\b|\b(throw|discard|save|keep)\b.*\bmattress(es)?\b/)?"heat":has(/\bwho\b.*\btraps?\b/)?"deadrat":has(/\b(dead|carcass|died)\b.*\b(rat|rats|mouse|mice|rodents?)\b|\b(rat|rats|mouse|mice|rodents?)\b.*\b(dead|carcass|died)\b/)?"deadrat":has(/\b(airbnbs?|homestays?|short stays?|daily rentals?|holiday homes?|rental villas?)\b/)&&has(/\b(price|cost|costs|charges?|rates?|how much|kitna|quote|expensive)\b/)?"airbnbcost":has(/\b(price|cost|charges?|rates?|how much|kitna)\b.*\bgeneral pest\b|\bgeneral pest\b.*\b(price|cost|charges?|rates?|kitna)\b/)?"price":has(/\b(vacanc\w*|hiring|recruit\w*|job openings?|naukri)\b/)?"jobs":has(/\b(night|raat)\b.*\b(charges?|fees?|extra|cost|costly|price|rates?|surcharge|surge|more|expensive)\b|\b(charges?|fees?|extra|cost|price|rates?|surcharge|surge)\b.*\b(night|raat)\b/)?"nightfee":plan&&!has(/\b(which|suggest|recommend|right|fits?) .*plan\b/)?(has(/\b(cancel|stop|end|exit|quit|pause|terminate|lock)\b.*\b(amc|contract|plan|subscription)|(amc|contract|plan|subscription)\b.*\b(cancel|stop|exit|quit|pause|terminate|lock)\b/)?"amccancel":has(/\b(between|in the middle|meanwhile)\b/)?"amcbetween":has(/\b(cost|price|charges?|rates?|how much|kitna|kitne ka|expensive)\b/)?"amccost":has(/\b(restaurant|hotel|office|society|company|business|shop|factory|school|cafe|commercial|corporate)s?\b/)?"amcbiz":has(/\b(better|worth|why|should i|benefits?|advantages?|vs|or|difference|useful|really need|necessary|instead)\b/)?"amcvs":has(/\b(part of|includ\w*|cover\w*|how many|visits|get in|what do i get|frequency)\b/)?"amcincl":"amc"):has(/\bwhich plan|(suggest|recommend) .*(plan|package|me|option)|plan .*(right|best|suits?|fits?) .*me\b/)?"planner":has(/\brefund|money back/)?"refund":has(/\bcancel|reschedul|postpon|(change|shift|move) (the |my )?(date|time|slot|booking|appointment|visit)/)?"cancel":has(/\b(landlord|tenant|rented|on rent)\b/)?"tenant":null;
  if(!pest&&!plan&&rule!=="heat"&&/\b(ac|fridge|washing machine|times \d+|plus|weather|flights?|train|recipe|bake|cook (a|some)|joke|poem|story|song|movie|vote|election|politics|cricket|football|match|homework|exam|capital of|translate|stock|bitcoin|horoscope|president|prime minister|mattress(es)?|repair|plumb\w*|electrician|taxi|recharge|loan)\b/.test(n)&&!/\bpest|insect|bug|treat/.test(n))return{kind:"none",alts:[]};
  if(plan&&/\b(no|not|dont|never|without)\b.*\b(want|need|interested|amcs?|contracts?|plans?|now)\b/.test(n)&&!/\b(if|why|or|cost|price|sure)\b/.test(n))return{kind:"topic",id:"no",score:1.4,pest:null,alts:[]};
  if(rule)return{kind:"topic",id:rule,score:1.4,pest,alts:[]};
  const sig=SIG.find(x=>x[1].test(n));
  if(pest)return sig&&sig[0]!=="pestslist"&&!(sig[0]==="night"&&!/\b(come|visit|open|service)\b/.test(n))?{kind:"topic",id:sig[0],score:1.2,pest,alts:[]}:{kind:"pest",id:pest,pest};
  const q2=q.reduce((a,x)=>a+idf(x)**2,0),qn=Math.sqrt(q2)||1,best={};
  for(const d of docs){let s=0;for(const x of d.t)if(q.includes(x))s+=idf(x)**2;if(!s)continue;let c=s/(d.len*qn);const cov=s/(d.len**2);const qc=s/(q2||1);c=.6*c+.25*cov+.15*qc;if(qc<.38)c*=.6;if(n===d.n)c=1.5;else if(d.t.every(x=>WEAK.has(x)||STOP.has(x))&&d.t.length<2)continue;else if(d.n.length>5&&(" "+n+" ").includes(" "+d.n+" ")&&d.t.some(x=>!WEAK.has(x)&&!STOP.has(x)))c+=.12+.1*Math.min(4,d.t.length);if(!(d.id in best)||c>best[d.id])best[d.id]=c}
  SIG.forEach(([id,re])=>{if(id!=="pestslist"&&re.test(n)&&!(id==="stillsee"&&!/pest|insect|bug|they|them|treat|service|see|work|result|week|days/.test(n)))best[id]=(best[id]||.15)+(["price","kids","often","outside","cheaper","night","privacy","licence","complaint"].includes(id)?.45:.3)});
  let r=Object.entries(best).sort((a,b)=>b[1]-a[1]);
  if(q.length>2)r=r.filter(([id])=>!["yes","no","hello"].includes(id)||best[id]>=1.2);
  const top=r[0],known=q.filter(x=>df[x]);
  if(top&&top[1]>=(pest?.5:.42)&&known.length)return{kind:"topic",id:top[0],score:top[1],pest,alts:r.slice(1,3).map(x=>x[0])};
  if(pest)return{kind:"pest",id:pest,pest};
  return{kind:"none",alts:r.filter(x=>x[1]>=.24).slice(0,3).map(x=>x[0])};
}
/* ---------- answers ---------- */
const P=KB.pests,cap=s=>s[0].toUpperCase()+s.slice(1);
function withPest(id,p){
  const x=P[p];if(!x)return null;
  if(id==="price")return`For ${x.n}, the plan depends on the size of the place and how far they have spread. Send a photo and your area, and we make a plan and a quote for you before any work starts.`+(p==="termite"||p==="bedbug"||p==="borer"?" This is a bigger job than general pest control, so it gets its own quote.":"");
  if(["prevent","selfspray"].includes(id)&&x.do)return x.do+(id==="selfspray"?" A shop spray reaches the ones you see. We go after the ones you do not.":"");
  if(id==="visits"||id==="often")return p==="bedbug"?"Eggs can hatch after the first service, so bed bugs can need 1 to 3 services, with the second after 18 days. Extra services are charged, and they are in your quote.":(p==="mosquito"||p==="fly")&&id==="often"?"We recommend fogging every week while they are active, once the health authority has approved it. Clear standing water and clean the bins in between.":["termite","rat","borer"].includes(p)?`For ${x.n}, your quote says how many visits it covers and when we check again. It is a different job from general pest control.`:null;
  if((p==="termite"||p==="borer")&&/^amc(vs|cost|incl|biz)?$/.test(id))return`${p==="termite"?"Anti-termite":"Wood borer"} treatment is not part of a yearly plan. It is a separate job with its own quote. A yearly plan can cover general pest control, mosquitoes, rodents and outdoor snake prevention. [What a plan covers](amc.html#cover)`;
  if(id==="fumigation"&&p==="mosquito")return x.a;
  return null}
/* one gentle mention of the yearly plan, at most twice in a chat, never after a no and never in a serious moment */
function nudge(st,k){if(!k||st.noamc||["termite","borer"].includes(st.pest)||st.nudges>=2||st.turn-st.last<2||st.biz&&k!=="biz")return null;st.nudges++;st.last=st.turn;return KB.nudge[k]}
const chip=id=>id==="@pests"?Object.keys(P).map(p=>({t:cap(P[p].n),go:"pest:"+p})):KB.i[id]?[{t:KB.i[id][0],go:id}]:[];
const fresh=()=>({turn:0,nudges:0,last:-9,noamc:false,pest:null,place:null,flow:null,miss:0,seen:[]});
const PLACES=[["home","A flat or house"],["villa","A villa or bungalow"],["stay","Airbnb or homestay"],["hotel","Hotel or guest house"],["food","Restaurant or cafe"],["cloud","Cloud or commercial kitchen"],["office","Office, shop or society"]];
const BIZ=["stay","hotel","food","cloud","office"];
function reply(text,st,go){
  st.turn++;let m=[],c=[],href=null;const say=x=>x&&m.push(x);
  const link=()=>{const q=[];if(st.pest)q.push("pest="+st.pest);if(st.place)q.push("place="+st.place);if(st.area)q.push("area="+encodeURIComponent(st.area));if(st.plan)q.push("plan=1");return"book.html"+(q.length?"?"+q.join("&"):"")};
  const done=()=>{st.flow=null;say(`Thank you. I have filled in the booking form with what you told me${st.plan?", and marked that you want a regular plan":""}. Add your phone number there, tick the box and send. A person will confirm the quote and the time.`);href={t:"Open the booking form",h:link()};c=[...chip("prepare"),...chip("price")]};
  const askPest=()=>{st.flow="b1";say("Happy to help you book. What are you seeing?");c=[...chip("@pests"),{t:"I am not sure",go:"b:unsure"}]};
  const askPlace=()=>{st.flow="b2";say("What kind of place is it?");c=PLACES.map(x=>({t:x[1],go:"place:"+x[0]}))};
  const askArea=()=>{st.flow="b3";say("Which area of Goa? You can type it, for example Porvorim.");c=[{t:"Skip this",go:"b:skip"}]};
  const nextBook=()=>{if(!st.pest&&!st.unsure)askPest();else if(!st.place)askPlace();else if(!st.area&&!st.skipArea)askArea();else done()};
  const plan1=()=>{st.flow="p1";say("Let us work it out together, three quick questions.\nWhat kind of place is it?");c=PLACES.map(x=>({t:x[1],go:"place:"+x[0]}))};
  const plan2=()=>{st.flow="p2";say("How often do you see pests there?");c=[{t:"This is the first time",go:"p2:first"},{t:"A few times a year",go:"p2:some"},{t:"They keep coming back",go:"p2:often"}]};
  const plan3=()=>{st.flow="p3";say("Last one. Is any of this true for your place?");c=[{t:"Ground floor or garden",go:"p3:ground"},{t:"Damp walls or open drains",go:"p3:wood"},{t:"Children or older people",go:"p3:care"},{t:"None of these",go:"p3:none"}]};
  const verdict=x=>{st.flow=null;const biz=BIZ.includes(st.place),again=st.often!=="first";
    if(biz){st.plan=1;say("For your kind of place, I would choose **a regular plan**. New guests, staff and stock arrive all the time, so pests can too. Fixed visits catch them early, and you get a written record each time. There is no warranty for businesses and short stays, so regular checks matter even more.")}
    else if(again){st.plan=1;say(`I would choose **a yearly plan (AMC)**. ${st.often==="often"?"When pests keep coming back, one visit only resets the clock.":"A few times a year usually means the cause is still there."}${x==="ground"?" A ground floor or a garden also gives them more ways in.":x==="wood"?" Damp walls and open drains also need an eye kept on them.":x==="care"?" With children or older people at home, small planned treatments are easier to manage than a big one in a hurry.":""} It has four general services, one every three months, and you see the dates and the quote before you agree.`)}
    else if(x!=="none"){say(`Start with **one visit**. It is the first time, so you may not need more. ${x==="ground"?"Because of the ground floor or garden":x==="wood"?"Because of the damp or open drains":"Because of the family at home"}, ask our technician about a yearly plan after the inspection. If the cause is still there, a plan will serve you better.`)}
    else say("**One visit** is the right start for you. It is the first time, and nothing else points to a bigger problem. If they come back, a yearly plan makes sense then.");
    c=[{t:st.plan?"Ask for a plan quote":"Book a visit",go:"@book"},...chip("amcincl"),...chip("price")]};
  const topic=(id,p)=>{
    const e=KB.i[id];if(!e)return none();
    if(e[2]==="@book"){if(p)st.pest=p;return nextBook()}
    if(e[2]==="@plan")return plan1();
    if(id==="yes"&&st.offer){const o=st.offer;st.offer=null;return topic(o)}
    if(id==="no"){st.noamc=st.noamc||st.offer==="amc"||/amc|plan/.test(norm(text||""));st.offer=null}
    say(withPest(id,p||(["price","visits","prevent","selfspray"].includes(id)?null:null))||e[2]);
    const n=nudge(st,e[4]);if(n){say(n);st.offer="amc"}else if(!["yes","no"].includes(id))st.offer=null;
    c=[...(n?[{t:"Which plan fits me?",go:"planner"}]:[]),...e[3].flatMap(chip)].filter((x,i,a)=>a.findIndex(y=>y.go===x.go)===i).slice(0,id==="pestmenu"?9:4);
    if(["kitchen","hotel","office","fssai","amcbiz"].includes(id))st.biz=true};
  const pest=p=>{st.pest=p;const x=P[p];say(x.a);say(x.do);if(st.seen.includes("p"+p)){const n=nudge(st,"repeat");if(n){say(n);st.offer="amc"}}st.seen.push("p"+p);
    c=[{t:"How do I get a quote?",go:"price"},{t:"Book a visit",go:"@book"},{t:"Is it safe for children?",go:"kids"},...(["cockroach","ant","rat","mosquito","spider","fly"].includes(p)?[{t:"Yearly plan or one visit?",go:"amcvs"}]:[{t:"How many visits?",go:"visits"}])];href={t:`More about ${x.n}`,h:x.page}};
  const none=(alts)=>{st.miss++;if(alts&&alts.length&&st.miss<3){say("I want to get this right. Did you mean one of these?");c=[...alts.flatMap(chip),{t:"Something else",go:"human"}]}
    else{say(st.miss>1?"I am sorry, I do not have a good answer for that one. Our team will. [Send us a message](contact.html#write), or try one of these.":"I am not sure about that, and I would rather not guess. I can help with pests, visits, quotes, safety and plans. Our team can answer anything else.");c=[...chip("human"),...chip("pestmenu"),...chip("price"),...chip("amc")]}return"none"};
  /* a pressed button */
  if(go){st.miss=0;
    if(go.startsWith("pest:")){const p=go.slice(5);if(st.flow==="b1"){st.pest=p;nextBook()}else pest(p)}
    else if(go.startsWith("place:")){st.place=go.slice(6);if(BIZ.includes(st.place))st.biz=true;st.flow==="p1"?plan2():nextBook()}
    else if(go.startsWith("p2:")){st.often=go.slice(3);BIZ.includes(st.place)?verdict("none"):plan3()}
    else if(go.startsWith("p3:"))verdict(go.slice(3));
    else if(go==="b:unsure"){st.unsure=1;nextBook()}
    else if(go==="b:skip"){st.skipArea=1;nextBook()}
    else if(go==="@book")nextBook();
    else topic(go,["price","visits","prevent"].includes(go)?st.pest:null);
    return{m,c,href,kind:"go",id:go}}
  /* typed words */
  const u=understand(text,st);
  if(u.kind==="urgent"){st.flow=null;st.offer=null;st.last=st.turn+3;say(KB.urgent[u.id]);c=u.id==="bite"?[{t:"Could it be bed bugs?",go:"pest:bedbug"},{t:"Could it be mosquitoes?",go:"pest:mosquito"},...chip("photo")]:chip("human");return{m,c,href,kind:"urgent",id:u.id}}
  if(st.flow==="b3"&&(u.kind!=="topic"||u.id==="area"||u.score<.8)){st.area=String(text).trim().slice(0,60);nextBook();return{m,c,href,kind:"flow",id:"area"}}
  if(["b1"].includes(st.flow)&&u.pest){st.pest=u.pest;nextBook();return{m,c,href,kind:"flow",id:"pest"}}
  if(["b2","p1"].includes(st.flow)){const w=norm(text),pl=/airbnb|homestay|rental/.test(w)?"stay":/hotel|resort|guest house/.test(w)?"hotel":/cloud|commercial|canteen/.test(w)?"cloud":/restaurant|cafe|bar\b|bakery/.test(w)?"food":/villa|bungalow/.test(w)?"villa":/flat|apartment|house|home|bhk/.test(w)?"home":/office|shop|society|school|college|clinic|hospital/.test(w)?"office":null;if(pl&&w.split(" ").length<6)return Object.assign(reply("",st,"place:"+pl),{kind:"flow",id:"place"})}
  if(u.kind==="none"){none(u.alts);return{m,c,href,kind:"none",id:null,alts:u.alts}}
  st.miss=0;st.flow=null;if(u.pest)st.pest=u.pest;
  if(u.kind==="pest"){pest(u.id);return{m,c,href,kind:"pest",id:u.id}}
  if(["complaint","refund"].includes(u.id))st.last=st.turn+3;
  topic(u.id,u.pest||(["price","visits","prevent","selfspray","book"].includes(u.id)?st.pest:null));
  return{m,c,href,kind:"topic",id:u.id,pest:u.pest}}
export { understand, reply, fresh };

