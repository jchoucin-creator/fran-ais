/* ======================================================================
   MOTOR DEL CAHIER — activitats comunes a tots els temes.
   Per afegir o corregir continguts no cal tocar aquest fitxer:
   cada tema és a la carpeta temes/.
   ====================================================================== */
const TEMES=[],BLOCS=[];
window.CAHIER={tema:t=>{TEMES.push(t)},blocs:b=>{BLOCS.push(...b)}};
const SPK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>';
const $=s=>document.querySelector(s);
const rnd=n=>Math.floor(Math.random()*n);
const any=a=>a[rnd(a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const uniq=a=>[...new Set(a)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[’']/g,"'").replace(/[?!.,;:—]/g,"").replace(/-/g," ").replace(/\s+/g," ").trim();
const snorm=s=>norm(s).replace(/^(les|le|la|l'|une|un|des) ?/,"").trim();
const SAYMAP={};
const spoken=fr=>SAYMAP[fr]||fr.split(" / ")[0];
const clean=s=>s.replace(/\s*\([^)]*\)/g,"").replace(/\s+([.?!])/g," $1").replace(/ \./g,".").trim();
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
function fill(s,a){return s.replace(/(['’])\s?___/,"$1"+a).replace(/___\s?/,m=>a.endsWith("'")?a:a+(m.endsWith(" ")?" ":""))}
function lev(a,b){const m=a.length,n=b.length;if(!m||!n)return Math.max(m,n);let p=[...Array(n+1).keys()];
  for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
const VOC=/^[AEIOUÉÈÊÎaeiouéèêî]/;
const rich=html=>html.replace(/«([^»]+)»/g,(m,t)=>`<span class="ex" data-say="${esc(t.replace(/<[^>]+>/g,""))}" role="button" tabindex="0">${t}</span>`);

/* ---------- numbers 0 – 1 000 000 ---------- */
const U=["zéro","un","deux","trois","quatre","cinq","six","sept","huit","neuf","dix","onze","douze","treize","quatorze","quinze","seize"];
const TENS={2:"vingt",3:"trente",4:"quarante",5:"cinquante",6:"soixante"};
function b100(n,fin){if(n<17)return U[n];if(n<20)return "dix-"+U[n-10];const t=Math.floor(n/10),r=n%10;
  if(t<7)return TENS[t]+(r===0?"":r===1?" et un":"-"+U[r]);
  if(t===7)return "soixante"+(r===1?" et onze":"-"+b100(10+r));
  if(t===8)return r===0?(fin?"quatre-vingts":"quatre-vingt"):"quatre-vingt-"+U[r];
  return "quatre-vingt-"+b100(10+r)}
function b1000(n,fin){const h=Math.floor(n/100),r=n%100;if(!h)return b100(r,fin);
  const hs=h===1?"cent":U[h]+" cent";if(!r)return h>1&&fin?hs+"s":hs;return hs+" "+b100(r,fin)}
function frNum(n){if(n===0)return "zéro";if(n===1e6)return "un million";const th=Math.floor(n/1000),r=n%1000;
  const ts=!th?"":th===1?"mille":b1000(th,false)+" mille";return [ts,r?b1000(r,true):""].filter(Boolean).join(" ")}
const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g," ");
const numItem=n=>({fr:frNum(n),ca:fmt(n),n});
function randNum(){const k=rnd(4);return k===0?rnd(101):k===1?100+rnd(900):k===2?1000+rnd(99000):rnd(4)?1000*(1+rnd(999)):(rnd(10)?100000+rnd(900000):1000000)}
function nearNums(n,count){const set=new Set([n]),mag=n<20?3:n<100?10:n<1000?100:n<100000?1000:100000;let g=0;
  while(set.size<count+1&&g++<200){const c=n+(rnd(2)?1:-1)*(1+rnd(4))*(rnd(3)?mag:Math.max(1,mag/10));if(c>=0&&c<=1e6)set.add(c)}
  while(set.size<count+1)set.add(rnd(1001));set.delete(n);return [...set].slice(0,count)}

/* ---------- builders: turn compact content into items / sentences ---------- */
const normItem=x=>Array.isArray(x)?{fr:x[0],ca:x[1],g:x[2]||undefined,r:x[3]}:x;
const normFrase=x=>{if(!Array.isArray(x))return x;const [s,a,o,ca,why]=x;return {s,a,o,ca,why}};
function caA(ca){return ca.startsWith("el ")?"al "+ca.slice(3):ca.startsWith("els ")?"als "+ca.slice(4):"a "+ca}
function caDe(ca){return ca.startsWith("el ")?"del "+ca.slice(3):ca.startsWith("els ")?"dels "+ca.slice(4):/^(la |les |l')/.test(ca)?"de "+ca:/^[AEIOUÀÈÉÍÒÓÚaeiou]/.test(ca)?"d'"+ca:"de "+ca}
function paysItem([base,g,ca,a,de]){if(g==="n")return {fr:base,base,g,ca,a,de};const art=g==="p"?"les":VOC.test(base)?"l'":g==="f"?"la":"le";
  return {fr:(art==="l'"?"l'":art+" ")+base,base,art,g,ca}}
function prepA(p){if(p.g==="n")return p.a;return p.g==="p"?"aux":(p.g==="f"||VOC.test(p.base))?"en":"au"}
function prepDe(p){if(p.g==="n")return p.de;return p.g==="p"?"des":VOC.test(p.base)?"d'":p.g==="f"?"de":"du"}
function whyA(p){if(p.g==="n")return `país sense article → ${p.a}`;return p.g==="p"?"país plural → aux (à + les)":p.g==="f"?"país femení → en":VOC.test(p.base)?"país masculí que comença per vocal → en":"país masculí → au (à + le)"}
function whyDe(p){if(p.g==="n")return `país sense article → ${p.de}`;return p.g==="p"?"país plural → des (de + les)":p.g==="m"&&!VOC.test(p.base)?"país masculí → du (de + le)":VOC.test(p.base)?"comença per vocal → d'":"país femení → de"}
const PRON=["je","tu","il","nous","vous","ils"],PRONF=["je","tu","elle","nous","vous","elles"];
const CAPR=["(jo)","(tu)","(ell)","(nosaltres)","(vosaltres)","(ells)"],CAPRF=["(jo)","(tu)","(ella)","(nosaltres)","(vosaltres)","(elles)"];
function conj(pron,form){return pron==="je"&&/^[aeiouéèêh]/.test(form)?"j'"+form:pron+" "+form}

const BUILD={
  nombres(t){t.items=t.llista.map(numItem);t.genItem=()=>numItem(randNum());t.distract=it=>nearNums(it.n,3).map(numItem)},
  pays(t){t.items=t.paisos.map(paysItem);
    t.acts=["regla","vocab","cartes","article","quiz","escolta","parelles","escriu","parla"]},
  villes(t){const P=TEMES.find(x=>x.id==="pays").paisos.map(paysItem);
    const V=t.villesLlista.map(v=>Array.isArray(v)?{nom:v[0],ca:v[1],base:v[0],a:"à",de:VOC.test(v[0])?"d'":"de"}:v);
    const IN=[["J'habite ___ X.","Visc Y."],["Je vais ___ X.","Vaig Y."],["Nous allons ___ X.","Anem Y."],["Elle travaille ___ X.","Treballa Y."],["Tu es ___ X ?","Ets Y?"]];
    const DE=[["Je viens ___ X.","Vinc Y."],["Il est ___ X.","És Y."],["Ils arrivent ___ X.","Arriben Y."],["Elle rentre ___ X.","Torna Y."]];
    t.genFrase=()=>{const from=rnd(3)===0,tpl=any(from?DE:IN);
      if(rnd(3)===0){const v=any(V);const a=from?v.de:v.a;
        return {s:tpl[0].replace("X",v.base),a,o:from?["de","d'","du","des"]:["à","en","au","aux"],ca:tpl[1].replace("Y",from?caDe(v.ca):caA(v.ca)),
          why:v.base!==v.nom?`${v.nom}: ciutat amb article → ${a}`:from?(a==="d'"?"ciutat que comença per vocal → d'":"ciutat → de"):"ciutat → à"}}
      const p=any(P);const a=from?prepDe(p):prepA(p);
      return {s:tpl[0].replace("X",p.base),a,o:from?["de","d'","du","des"]:["à","en","au","aux"],ca:tpl[1].replace("Y",from?caDe(p.ca):caA(p.ca)),
        why:`${p.fr} · `+(from?whyDe(p):whyA(p))}};
    t.acts=["regla","buits","escriuB","cartes","ordena","parla"]},
  nationalites(t){t.items=t.nacio.map(([m,f,ca])=>({fr:m===f?m:m+" / "+f,ca,g:m===f?"e":undefined}));
    const NM=["Paul","Marc","Jordi","Hugo"],NF=["Marie","Léa","Laia","Emma"];
    const pl=w=>/[sx]$/.test(w)?w:w+"s";
    t.genFrase=()=>{const n=any(t.nacio.filter(x=>x[0]!==x[1]));const [m,f,ca,pays]=n;const cs=ca.split(" / ");const k=rnd(4);
      if(k===3){const fem=rnd(2);const a=fem?pl(f):pl(m);
        return {s:`${fem?"Elles":"Ils"} sont ___. (${pays})`,a,o:uniq([pl(m),pl(f),m,f]),ca:`${fem?"Elles":"Ells"} són de ${pays}.`,why:`plural ${fem?"femení":"masculí"} → ${a}`}}
      const fem=k%2===1,nom=any(fem?NF:NM),a=fem?f:m;
      return {s:`${nom} est ___. (${pays})`,a,o:[m,f],ca:`${nom} és ${fem?cs[1]:cs[0]}.`,why:fem?`${nom} és una noia → femení: ${f}`:`${nom} és un noi → masculí: ${m}`}};
    t.acts=["vocab","cartes","buits","quiz","escolta","parelles","escriu","parla"]},
  articles(t){const O=TEMES.find(x=>x.id==="objets").items.map(normItem),M=TEMES.find(x=>x.id==="maison").items.map(normItem);
    t.genFrase=()=>{const k=rnd(4);
      if(k===0){const it=any(O);const m=it.fr.match(/^(le|la|l'|les) ?(.*)$/);const art=m[1],noun=m[2];
        return {s:`${art==="les"?"Où sont":"Où est"} ___ ${noun} ?`,a:art,o:["le","la","l'","les"],ca:`On ${art==="les"?"són":"és"} ${it.ca}?`,why:`${noun}: `+(art==="les"?"plural → les":art==="l'"?"comença per vocal → l'":art==="le"?"masculí → le":"femení → la")}}
      if(k===1){const it=any(M);const m=it.fr.match(/^(une?) (.*)$/);
        return {s:`C'est ___ ${m[2]}.`,a:m[1],o:["un","une"],ca:`És ${it.ca}.`,why:`${m[2]} és ${m[1]==="un"?"masculí → un":"femení → une"}`}}
      return null};
    t.parlaFrases=true},
  verbes(t){const V=t.verbs;
    t.items=[];V.forEach(v=>v.f.forEach((f,i)=>t.items.push({fr:conj(PRON[i],f),ca:CAPR[i]+" "+v.c[i],grp:v.inf})));
    t.frases=t.frases.map(x=>{if(!Array.isArray(x))return x;const [s,a,inf,ca,why]=x;const v=V.find(y=>y.inf===inf);
      return {s,a,o:[a,...shuffle(uniq(v.f).filter(y=>y!==a)).slice(0,3)],ca,why:why||`${inf}: ${a}`}});
    t.genFrase=()=>{if(rnd(2))return null;const v=any(V),i=rnd(6),fem=rnd(2)&&(i===2||i===5);const pron=(fem?PRONF:PRON)[i],a=v.f[i];
      const full=conj(pron,a);const s=full.startsWith("j'")?`j'___ (${v.inf})`:`${pron} ___ (${v.inf})`;
      return {s,a,o:[a,...shuffle(uniq(v.f).filter(y=>y!==a)).slice(0,3)],ca:(fem?CAPRF:CAPR)[i]+" "+v.c[i],why:`${v.inf} → ${full}`}};
    t.parells=()=>{const v=any(V);return {titol:`Uneix cada pronom amb la forma de «${v.inf}»`,pairs:v.f.map((f,i)=>[conj(PRON[i],f).startsWith("j'")?"j'":PRON[i],f])}};
    t.regla+=V.map((v,k)=>`<details class="verb"${k<2?" open":""}><summary>${v.inf} <span>· ${v.ca}</span></summary><table>${
      v.f.map((f,i)=>`<tr><td>«${conj(["je","tu","il / elle","nous","vous","ils / elles"][i],f).replace("il / elle","il / elle")}»</td><td style="color:var(--ink-soft)">${["jo","tu","ell / ella","nosaltres","vosaltres","ells / elles"][i]} ${v.c[i]}</td></tr>`).join("")
    }</table></details>`).join("");
    t.parlaFrases=true;
    t.acts=["regla","buits","escriuB","parelles","escolta","cartes","ordena","parla"]}
};
const ACTS={regla:"La regla",vocab:"Vocabulari",cartes:"Targetes",quiz:"Tria",escolta:"Escolta",parelles:"Parelles",escriu:"Escriu",
  genre:"Masculí o femení?",article:"Quin article?",ordre:"Ordena",calcul:"Càlcul",buits:"Completa",escriuB:"Escriu la paraula",ordena:"Ordena la frase",femeni:"Quin és el femení?",dictat:"Dictat de lletres",lletreja:"Lletreja",parla:"Parla 🎤"};
function actLabel(a){const dm=/^d(\d+)$/.exec(a);return dm&&T&&T.decisions?T.decisions[+dm[1]].nom:ACTS[a]}
function actsOf(t){if(t.acts)return t.acts;const a=[];if(t.regla)a.push("regla");
  if(t.tipus==="nombres")return ["vocab","cartes","escolta","quiz","calcul","escriu","parla"];
  const hasF=!!(t.frases||t.genFrase);
  if(t.items){a.push("vocab","cartes");if(t.items.some(x=>x.g&&/^(le|la|un|une) /.test(x.fr)))a.push("genre");if(t.ordenat)a.push("ordre")}
  if(hasF){a.push("buits","escriuB");if(!t.items)a.push("cartes")}
  if(t.parells)a.push("parelles");
  if(t.items){a.push("quiz","escolta");if(!t.parells)a.push("parelles");a.push("escriu")}
  if(hasF||t.ordena)a.push("ordena");
  if(t.paraules)a.push("dictat","lletreja");
  if(t.decisions)t.decisions.forEach((d,i)=>a.splice(t.regla?1+i:i,0,"d"+i));
  a.push("parla");return a}

/* ---------- state & progress (kept only in this browser) ---------- */
let T=null,act=null,room="tot",score={ok:0,total:0};
const KEY="cahier-progres-v1";let PROG={};
try{PROG=JSON.parse(localStorage.getItem(KEY)||"{}")||{}}catch(e){PROG={}}
function saveProg(){try{localStorage.setItem(KEY,JSON.stringify(PROG))}catch(e){}}
const stage=()=>$("#stage");
const items=()=>T.estances&&room!=="tot"?T.items.filter(x=>x.r===room):T.items;
function pickItem(){if(T.genItem&&rnd(2))return T.genItem();return any(items())}
function distract(it,n=3){if(T.distract)return T.distract(it);
  const pool=items().filter(x=>x.fr!==it.fr&&x.ca!==it.ca);const same=it.grp?shuffle(pool.filter(x=>x.grp===it.grp)):[];
  return uniq([...same,...shuffle(pool)]).slice(0,n)}
function pickParaula(){const L=T.paraules||[];if(T.ambLexic&&typeof LEXIC!=="undefined"&&rnd(2))return any(LEXIC).fr;return any(L)}
function pickFrase(){let f=null;if(T.genFrase&&(!T.frases||Math.random()<(T.generat??.5)))f=T.genFrase();if(!f&&T.frases)f=any(T.frases);if(!f&&T.genFrase){let g=0;while(!f&&g++<20)f=T.genFrase()}
  f={...f};f.fr=clean(fill(f.s,f.a));f.o=shuffle(uniq(f.o.includes(f.a)?f.o:[f.a,...f.o]));return f}
function frDeck(n=15){const out=[],seen=new Set();let g=0;while(out.length<n&&g++<200){const f=pickFrase();if(!seen.has(f.fr)){seen.add(f.fr);out.push(f)}}return out}

/* ---------- speech synthesis ---------- */
let frVoice=null,ttsBusy=false;
function pickVoice(){try{const v=speechSynthesis.getVoices();frVoice=v.find(x=>/^fr(-|_)FR/i.test(x.lang))||v.find(x=>/^fr/i.test(x.lang))||null}catch(e){}}
try{pickVoice();speechSynthesis.onvoiceschanged=pickVoice}catch(e){}
function say(text,rate=.85){
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang="fr-FR";u.rate=rate;if(frVoice)u.voice=frVoice;
    ttsBusy=true;u.onend=u.onerror=()=>setTimeout(()=>{ttsBusy=false},300);speechSynthesis.speak(u)}
  catch(e){setFeedback("El navegador no pot reproduir l'àudio.","ko")}}
const speakBtn=(text,cls="")=>`<button class="speak ${cls}" data-say="${esc(text)}" aria-label="Escolta: ${esc(text)}">${SPK}<span>Écoute</span></button>`;
document.addEventListener("click",e=>{const b=e.target.closest("[data-say]");if(b)say(b.dataset.say)});
document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.classList&&e.target.classList.contains("ex")){e.preventDefault();say(e.target.dataset.say)}});

/* ---------- speech recognition: one microphone session per activity ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let srBlocked=false,parlaMode="llegeix",micOn=false,recG=null,onHeard=null,nextTimer=null;
function paintMic(){const m=$("#mic");if(m){m.textContent=micOn?"● Micròfon obert · toca per tancar":"🎤 Obre el micròfon";m.style.background=micOn?"var(--ko)":""}}
function startMic(){if(!SR||micOn)return;micOn=true;
  recG=new SR();recG.lang="fr-FR";recG.continuous=true;recG.interimResults=false;recG.maxAlternatives=5;
  recG.onresult=e=>{if(ttsBusy)return;const r=e.results[e.results.length-1];if(!r.isFinal)return;
    const alts=[...r].map(a=>a.transcript.trim()).filter(Boolean);if(alts.length&&onHeard&&act==="parla")onHeard(alts)};
  recG.onerror=e=>{if(["not-allowed","service-not-allowed","audio-capture"].includes(e.error)){srBlocked=true;stopMic();if(act==="parla")RUN.parla()}};
  recG.onend=()=>{if(micOn)setTimeout(()=>{try{micOn&&recG&&recG.start()}catch(e){}},200)};
  try{recG.start()}catch(e){micOn=false}
  paintMic();setFeedback("Micròfon obert. Digues-ho quan vulguis.","")}
function stopMic(){micOn=false;try{recG&&recG.stop()}catch(e){}recG=null;paintMic()}

/* ---------- shared UI bits ---------- */
function setFeedback(msg,kind){const f=$("#fb");if(f){f.textContent=msg;f.className="feedback "+(kind||"")}}
const scoreBar=(extra)=>`<div class="score"><span>${extra||ACTS[act]}</span><span>Encerts: <b id="sc-ok">${score.ok}</b> / <span id="sc-t">${score.total}</span></span></div>`;
function mark(ok){score.total++;if(ok)score.ok++;const a=$("#sc-ok"),b=$("#sc-t");if(a){a.textContent=score.ok;b.textContent=score.total}
  const p=PROG[T.id]||(PROG[T.id]={ok:0,total:0});p.total++;if(ok)p.ok++;p.last=Date.now();PROG._last=T.id;saveProg()}
const nextBtn=()=>`<div class="row" style="margin-top:14px"><button class="btn" id="next">Següent →</button></div>`;
function wireNext(fn){const n=$("#next");if(n)n.onclick=fn}
const gTag=g=>g?`<span class="tag ${g}">${g==="m"?"masc.":g==="f"?"fem.":g==="n"?"sense article":g==="e"?"m = f":"plural"}</span>`:"";
const caLabel=it=>esc(it.ca)+(it.g?" "+gTag(it.g):"");
const sentHTML=f=>esc(f.s).replace(/\s*\(([^)]*)\)/," <span style=\"color:var(--ink-soft);font-weight:400\">($1)</span>").replace("___",'<span class="gap" id="gap">&nbsp;?&nbsp;</span>');
/* Writing form: input and one button side by side (Comprova → Següent), so with the phone keyboard open
   everything fits above it. Tapping the buttons keeps the focus in the input, so the keyboard stays up. */
let kbWanted=false;
const TOUCH=!!(window.matchMedia&&matchMedia("(pointer:coarse)").matches);
const isAns=el=>!!(el&&el.matches&&el.matches("input.answer"));
function kbOpen(){return document.documentElement.classList.contains("kb")}
function kbSet(on){document.documentElement.classList.toggle("kb",on);
  if(on)setTimeout(()=>{const s=$("#stage");if(s)window.scrollTo(0,Math.max(0,s.getBoundingClientRect().top+window.scrollY-6))},80)}
document.addEventListener("focusin",e=>{if(TOUCH&&isAns(e.target))kbSet(true)});
document.addEventListener("focusout",()=>{if(TOUCH)setTimeout(()=>{if(!isAns(document.activeElement))kbSet(false)},150)});
/* Android can hide the keyboard and keep the focus: follow the visible height too */
if(window.visualViewport){let maxH=visualViewport.height;visualViewport.addEventListener("resize",()=>{const h=visualViewport.height;maxH=Math.max(maxH,h);
  const open=h<maxH*.8;if(!open&&kbOpen())kbSet(false);else if(open&&TOUCH&&!kbOpen()&&isAns(document.activeElement))kbSet(true)})}
const writeHTML=(lab,hintLab)=>`<form id="wf" class="wform" autocomplete="off"><label for="ans" class="label">${lab}</label>
  <div class="wrow"><input id="ans" class="answer" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done"><button class="btn" type="submit" id="go">Comprova</button></div>
  ${hintLab?`<button class="link" type="button" id="hint">${hintLab}</button>`:""}</form>
  <p class="feedback" id="fb"></p><p class="why" id="why"></p>`;
function wireWrite(check,next,hint){
  const inp=$("#ans"),go=$("#go"),h=$("#hint");let done=false;
  [go,h].forEach(b=>{if(b){b.addEventListener("mousedown",e=>e.preventDefault());b.addEventListener("pointerdown",e=>{if(document.activeElement===inp)e.preventDefault()})}});
  const keep=()=>{if(document.activeElement===inp||kbOpen())inp.focus()};
  $("#wf").onsubmit=e=>{e.preventDefault();
    if(done){kbWanted=document.activeElement===inp||kbOpen();next();return}
    const v=inp.value.trim().replace(/’/g,"'");if(!v){inp.focus();return}done=true;check(v);go.textContent="Següent →";keep()};
  if(h)h.onclick=()=>{hint();keep()};
  if(kbWanted){kbWanted=false;inp.focus()}}
/* ---------- gender and number of the words (selector of the writing activity) ---------- */
const PL_IRR={"grand-père":"grands-pères","grand-mère":"grands-mères","petit-fils":"petits-fils","petite-fille":"petites-filles",
  "beau-père":"beaux-pères","belle-mère":"belles-mères","beau-frère":"beaux-frères","belle-sœur":"belles-sœurs","demi-frère":"demi-frères","demi-sœur":"demi-sœurs",
  "aide-soignant":"aides-soignants","aide-soignante":"aides-soignantes","micro-ondes":"micro-ondes","lave-vaisselle":"lave-vaisselle","sèche-cheveux":"sèche-cheveux",
  "taille-crayon":"taille-crayons","tire-bouchon":"tire-bouchons","ouvre-boîte":"ouvre-boîtes","grille-pain":"grille-pains","œil":"yeux"};
const PL_S=["bal","carnaval","chacal","festival","récital","régal","bleu","pneu","émeu","landau"];
const PL_X=["bijou","caillou","chou","genou","hibou","joujou","pou"];
const PL_AUX=["travail","vitrail","corail","émail","bail","vantail"];
function plW(w){const l=w.toLowerCase();if(PL_IRR[l])return PL_IRR[l];if(/^[A-Z0-9]{2,}$/.test(w)||/[sxz]$/.test(l))return w;
  if(PL_S.includes(l))return w+"s";if(PL_X.includes(l))return w+"x";if(PL_AUX.includes(l))return w.slice(0,-3)+"aux";
  if(/(eau|au|eu)$/.test(l))return w+"x";if(/al$/.test(l))return w.slice(0,-2)+"aux";return w+"s"}
/* "le tableau interactif" → "les tableaux interactifs" · "un sac à dos" → "des sacs à dos" */
function plurFr(fr){let art="",rest=fr;const a=fr.match(/^(le |la |l'|un |une )(.*)$/i);
  if(a){art=/^(un|une) $/i.test(a[1])?"des ":"les ";rest=a[2]}
  const w=rest.split(" ");let stop=false;
  return art+w.map(x=>{if(stop)return x;if(/^(de|d'.*|du|des|à|au|aux|pour|en)$/.test(x)){stop=true;return x}return plW(x)}).join(" ")}
function formesDe(it){
  if(it.m)return {m:it.m,f:it.f,own:null};
  const o=genOf(it.fr);
  if(o&&(it.g==="m"||it.g==="f"))return it.g==="m"?{m:it.fr,f:o.w,own:"m"}:{m:o.w,f:it.fr,own:"f"};
  if(it.g==="e")return {m:it.fr,f:it.fr,own:"e"};
  return {m:it.g==="m"?it.fr:null,f:it.g==="f"?it.fr:null,own:it.g||null}}
const potPlural=it=>!!(it.g||it.m)&&it.g!=="p"&&T.tipus!=="pays"&&!/^(les|des) /.test(it.fr);
function formesLlista(it,fm){const out=[],add=(g,n,lab,w)=>{if(w&&!out.some(x=>x.lab===lab))out.push({g,n,lab,w})};
  const base=it.fr.split(" / ")[0],fe=fm.m&&fm.f&&fm.m!==fm.f,own=fm.own||"";
  if(fe){add("m","s","Masculí",fm.m);add("f","s","Femení",fm.f)}else if(it.g!=="p")add(own,"s","Singular",fm.m||fm.f||base);else add(own,"p","Plural",base);
  if(potPlural(it)){if(fe){add("m","p","Masculí plural",plurFr(fm.m));add("f","p","Femení plural",plurFr(fm.f))}else add(own,"p","Plural",plurFr(fm.m||fm.f||base))}
  return out}
const totesFormes=(it,fm)=>formesLlista(it,fm).map(x=>({lab:x.lab,w:x.w}));
let CHAIN=null,LAST=null;
/* selector: g = "" com surt · m · f · r a l'atzar; n = "" · s · p · r */
let FORMA={g:"",n:""};try{FORMA=Object.assign(FORMA,JSON.parse(localStorage.getItem("cahier-forma")||"{}"))}catch(e){}
function formaOpts(){const tg=!!T.gen,tn=(T.items||[]).some(potPlural);return {g:tg?FORMA.g:"",n:tn?FORMA.n:"",tg,tn}}
function formaPot(it,F){const fm=formesDe(it);
  if((F.g==="m"||F.g==="f")&&!(fm.m&&fm.f))return false;
  if(F.n==="p"&&!potPlural(it))return false;
  if(F.n==="s"&&it.g==="p")return false;return true}
function formaHTML(F){if(!F.tg&&!F.tn)return "";
  const row=(k,lab,opts)=>`<div class="forma" role="group" aria-label="${lab}"><span>${lab}</span>${opts.map(([v,t])=>`<button type="button" data-fk="${k}" data-fv="${v}" aria-pressed="${FORMA[k]===v}">${t}</button>`).join("")}</div>`;
  return `<div class="formes">${F.tg?row("g","Gènere",[["","Com surt"],["m","Masc."],["f","Fem."],["r","Atzar"]]):""}${F.tn?row("n","Nombre",[["","Com surt"],["s","Sing."],["p","Plural"],["r","Atzar"]]):""}</div>`}
function wireForma(){stage().querySelectorAll("[data-fk]").forEach(b=>{b.addEventListener("mousedown",e=>e.preventDefault());
  b.onclick=()=>{FORMA[b.dataset.fk]=b.dataset.fv;try{localStorage.setItem("cahier-forma",JSON.stringify(FORMA))}catch(e){}
    if(LAST&&formesLlista(LAST.it,formesDe(LAST.it)).length>1){if(!CHAIN||CHAIN.it!==LAST.it)CHAIN={t:T,it:LAST.it,nom:LAST.it.fr,done:new Set([LAST.key]),last:LAST.key};RUN.escriu("chip")}
    else RUN.escriu()}})}
/* other gender: "Femení: vendeuse" */
const altraHTML=x=>x?`<br><span class="altra">${esc(x.lab)}: <b>${esc(x.w)}</b></span>`:"";
function genOf(w){return T&&T.gen?T.gen[w]||T.gen[w.toLowerCase()]:null}
function answerOpts(onDone){stage().querySelectorAll(".opts .opt, .gender .opt").forEach(b=>b.onclick=()=>{
  const ok=b.dataset.ok==="true";stage().querySelectorAll(".opts .opt, .gender .opt").forEach(x=>{x.disabled=true;if(x.dataset.ok==="true")x.classList.add("ok")});
  if(!ok)b.classList.add("ko");mark(ok);onDone(ok)})}
function toks(fr){const out=[];fr.split(" ").forEach(w=>{if(/^[?!:;—]+$/.test(w)&&out.length)out[out.length-1]+=" "+w;else out.push(w)});return out}

/* ---------- answer checking for the writing activities ----------
   Ignores capitals and punctuation spacing (Comment ça va? = Comment ça va ?),
   then tells apart: accents, hyphens, article, small typo, wrong word. */
const punt=s=>s.toLowerCase().replace(/[’`]/g,"'").replace(/[?!.,;:¿¡«»"…]/g," ").replace(/\s+/g," ").trim();
const deacc=w=>w.normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/œ/g,"oe");
const TOK=/[\p{L}\p{N}]+['’]?/gu;
function toksPos(s){return [...s.matchAll(TOK)].map(m=>({w:m[0].toLowerCase().replace(/’/g,"'"),i:m.index,len:m[0].length}))}
function lcsAlign(a,b,eq){const n=a.length,m=b.length,L=Array.from({length:n+1},()=>Array(m+1).fill(0));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=eq(a[i],b[j])?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  const pairs=[];let i=0,j=0;while(i<n&&j<m){if(eq(a[i],b[j])){pairs.push([i,j]);i++;j++}else if(L[i+1][j]>=L[i][j+1])i++;else j++}return pairs}
function corregeix(targets,v){
  if(!Array.isArray(targets))targets=[targets];
  const raw=v.trim();if(!raw)return null;
  const best=targets.slice().sort((x,y)=>lev(norm(x),norm(raw))-lev(norm(y),norm(raw)))[0];
  const nota=/\s[?!:;]/.test(best)&&/\S[?!:;]/.test(raw)?`<br><small>Nota: en francès es deixa un espai abans de ? ! : ; (en català no). No compta com a error.</small>`:"";
  if(targets.some(t=>punt(t)===punt(raw)))return {ok:true,html:`✔ Très bien ! ${esc(best)}${nota}`,cls:"ok"};
  /* word by word, against the closest correct answer, keeping its capitals and signs */
  const T_=toksPos(best),U_=toksPos(raw),tw=T_.map(x=>x.w),uw=U_.map(x=>x.w);
  const pairs=lcsAlign(tw,uw,(x,y)=>deacc(x)===deacc(y));
  const mT=new Map(pairs),mU=new Set(pairs.map(p=>p[1]));
  const accents=pairs.filter(([i,j])=>tw[i]!==uw[j]).map(([i,j])=>`${esc(U_[j].w)} → <b>${esc(T_[i].w)}</b>`);
  const missing=tw.filter((w,i)=>!mT.has(i)),extra=uw.filter((w,j)=>!mU.has(j));
  let html="",pos=0;
  T_.forEach((t,i)=>{html+=esc(best.slice(pos,t.i));const w=best.substr(t.i,t.len);
    html+=!mT.has(i)?`<span class="mk miss">${esc(w)}</span>`:tw[i]!==uw[mT.get(i)]?`<span class="mk acc">${esc(w)}</span>`:esc(w);pos=t.i+t.len});
  html+=esc(best.slice(pos));
  const line=`<br><span class="fbline">${html}</span>`;
  if(!missing.length&&!extra.length){
    if(!accents.length)return {ok:true,html:`✔ Molt bé! Compte només amb els guionets o els apòstrofs:${line}${nota}`,cls:"ok"};
    const gui=deacc(punt(best))!==deacc(punt(raw))?" · i compte amb els guionets o els apòstrofs":"";
    return {ok:true,html:`✔ Gairebé! Revisa els accents: ${accents.join(", ")}${gui}${line}${nota}`,cls:"ok"}}
  const ART=/^(le|la|l'|les|un|une|des)$/;
  const acc=accents.length?`<br>Accents: ${accents.join(", ")}`:"";
  if(missing.every(w=>ART.test(w))&&extra.every(w=>ART.test(w)))
    return {ok:false,html:`✘ ${!extra.length?"Falta l'article.":!missing.length?"Sobra l'article.":"L'article no és el correcte."}${line}${acc}`,cls:"ko"};
  const near=lev(norm(best),norm(raw))<=Math.max(1,Math.round(norm(best).length*.2));
  return {ok:false,html:(near?"✘ Gairebé! Hi ha una errada.":"✘ No és correcte.")+` La resposta és:${line}`+
    (extra.length?`<br>Has escrit: <s>${esc(extra.join(" "))}</s>`:"")+acc,cls:"ko"};
}
function setFeedbackHTML(html,kind){const f=$("#fb");if(f){f.innerHTML=html;f.className="feedback "+(kind||"")}}

/* ---------- spelling (épeler) ---------- */
const LL={a:"a",b:"bé",c:"cé",d:"dé",e:"e",f:"effe",g:"gé",h:"ache",i:"i",j:"ji",k:"ka",l:"elle",m:"emme",n:"enne",o:"o",p:"pé",q:"ku",r:"erre",s:"esse",t:"té",u:"u",v:"vé",w:"double vé",x:"ixe",y:"i grec",z:"zède"};
const LLX={"é":"e accent aigu","è":"e accent grave","ê":"e accent circonflexe","ë":"e tréma","à":"a accent grave","â":"a accent circonflexe","î":"i accent circonflexe",
  "ï":"i tréma","ô":"o accent circonflexe","û":"u accent circonflexe","ù":"u accent grave","ü":"u tréma","ç":"c cédille","œ":"e dans l'o","'":"apostrophe","-":"trait d'union"};
const nomLletra=c=>{const l=c.toLowerCase();return LLX[l]||LL[l]||c};
function epeler(word){const out=[],ch=[...word];
  for(let i=0;i<ch.length;i++){const c=ch[i];if(c===" "){out.push("espace");continue}
    let n=nomLletra(c);if(c!==c.toLowerCase())n+=" majuscule";
    if(ch[i+1]===c&&LL[c]){out.push("deux "+LL[c]);i++;continue}
    out.push(n)}
  return out}
const visLletra=t=>t.replace(/^ku/,"qu");

/* ---------- activities ---------- */
const RUN={
  regla(){stage().innerHTML=`<div class="regla">${T.regla}</div><p class="cahint" style="margin-top:14px">Toca les paraules en francès per escoltar-les.</p>`},
  vocab(){
    const L=items();stage().innerHTML=`<p class="label">Llista · toca 🔊 per escoltar</p><div class="tablewrap"><table class="vocab"><tbody>${
      L.map((it,i)=>(T.estances&&it.r!==(L[i-1]||{}).r?`<tr><td colspan="3" class="label" style="padding-top:14px;font-weight:700;color:var(--violet)">${T.estances[it.r]}</td></tr>`:"")+
        `<tr><td>${esc(it.fr)}${it.abbr?` <span style="color:var(--ink-soft);font-weight:400">(${it.abbr})</span>`:""}</td><td>${caLabel(it)}</td><td style="text-align:right"><button data-say="${esc(spoken(it.fr))}" aria-label="Escolta ${esc(it.fr)}">${SPK}</button></td></tr>`).join("")
    }</tbody></table></div>`},
  cartes(){
    const deck=T.items?shuffle(items()):frDeck();let i=0,flipped=false;
    const draw=()=>{const it=deck[i];
      stage().innerHTML=`<div class="score"><span>Targeta ${i+1} / ${deck.length}</span><span>Toca per girar-la</span></div>
      <div class="flash"><div class="flash-inner" id="card" tabindex="0" role="button" aria-label="Gira la targeta">
        ${flipped?`<div class="ca">${caLabel(it)}</div><div class="fr" style="font-size:1.7rem">${esc(it.fr)}</div>`:`<div class="fr" style="${it.fr.length>22?"font-size:1.9rem":""}">${esc(it.fr)}</div><div class="hint">Què vol dir?</div>`}
      </div></div>
      <div class="row">${speakBtn(spoken(it.fr))}<button class="btn ghost" id="prev">←</button><button class="btn" id="nx">Següent →</button></div>`;
      const flip=()=>{flipped=!flipped;draw()};
      $("#card").onclick=flip;$("#card").onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();flip()}};
      $("#nx").onclick=()=>{i=(i+1)%deck.length;flipped=false;draw()};
      $("#prev").onclick=()=>{i=(i-1+deck.length)%deck.length;flipped=false;draw()}};draw()},
  quiz(){
    const it=pickItem(),dir=rnd(2),opts=shuffle([it,...distract(it)]);
    stage().innerHTML=scoreBar()+`<p class="label">${dir?"Com es diu en francès?":"Què vol dir?"}</p>
      <p class="prompt ${dir||it.fr.length>20?"small":""}">${dir?esc(it.ca):esc(it.fr)}</p>
      ${dir?"":`<div class="row">${speakBtn(spoken(it.fr))}</div>`}
      <div class="opts many">${opts.map(o=>`<button class="opt" data-ok="${o===it}">${esc(dir?o.fr:o.ca)}</button>`).join("")}</div>
      <p class="feedback" id="fb"></p>`+nextBtn();
    answerOpts(ok=>{setFeedback((ok?"✔ Très bien ! ":"✘ Oh non… ")+`${it.fr} = ${it.ca}`,ok?"ok":"ko");say(spoken(it.fr))});wireNext(RUN.quiz)},
  escolta(){
    const it=pickItem(),opts=shuffle([it,...distract(it)]),show=o=>T.tipus==="nombres"?o.ca:o.fr;
    stage().innerHTML=scoreBar()+`<p class="label">Escolta i tria el que has sentit</p>
      <div class="row" style="margin:14px 0 18px">${speakBtn(spoken(it.fr),"big-speak")}<button class="speak" id="slow" aria-label="Escolta a poc a poc">🐢 Lent</button></div>
      <div class="opts many">${opts.map(o=>`<button class="opt" data-ok="${o===it}" style="${T.tipus==="nombres"?"font-size:1.5rem;font-weight:700":""}">${esc(show(o))}</button>`).join("")}</div>
      <p class="feedback" id="fb"></p>`+nextBtn();
    $("#slow").onclick=()=>say(spoken(it.fr),.55);
    answerOpts(ok=>{setFeedback((ok?"✔ Très bien ! ":"✘ Era: ")+`${it.fr} — ${it.ca}`,ok?"ok":"ko");say(spoken(it.fr))});wireNext(RUN.escolta)},
  escriu(mode){
    const F=formaOpts();let it,g,n,avis="",ex=mode==="nova"&&LAST?LAST.it:null;
    if(mode==="nova")CHAIN=null;
    if(CHAIN&&CHAIN.t!==T)CHAIN=null;
    if(CHAIN){ /* mateixa paraula, una altra forma */
      it=CHAIN.it;const L=formesLlista(it,formesDe(it)),key=x=>x.g+x.n;
      const encaixa=x=>(F.g!=="m"&&F.g!=="f"||x.g===F.g)&&(F.n!=="s"&&F.n!=="p"||x.n===F.n);
      const noves=L.filter(x=>!CHAIN.done.has(key(x)));
      let tria=mode==="chip"?(L.filter(encaixa).filter(x=>key(x)!==CHAIN.last)[0]||noves[0]||L.filter(x=>key(x)!==CHAIN.last)[0]):(noves.filter(encaixa)[0]||noves[0]);
      if(!tria){avis=`✔ Has fet totes les formes de «${CHAIN.nom}». Paraula nova!`;ex=CHAIN.it;CHAIN=null}
      else{g=tria.g;n=tria.n}}
    if(!CHAIN){
      let pool=items().filter(x=>formaPot(x,F));if(pool.length>1)pool=pool.filter(x=>x!==ex);
      it=pool.length?(T.genItem&&!F.g&&!F.n&&rnd(2)?T.genItem():any(pool)):pickItem();
      const fm=formesDe(it);
      g=F.g==="r"?(fm.m&&fm.f&&fm.m!==fm.f?(rnd(2)?"f":"m"):fm.own):F.g||(it.m?(rnd(2)?"f":"m"):fm.own);
      if((g==="m"&&!fm.m)||(g==="f"&&!fm.f)||!(fm.m&&fm.f&&fm.m!==fm.f))g=it.m&&fm.m!==fm.f?g:(fm.own||"");
      n=F.n==="r"?(potPlural(it)?(rnd(2)?"p":"s"):"s"):F.n==="p"&&potPlural(it)?"p":it.g==="p"?"p":"s";
      if(!pool.length&&(F.g||F.n))avis="Aquest tema no té paraules en aquesta forma. Tria una altra opció."}
    const fm=formesDe(it);
    const sing=g==="m"&&fm.m?fm.m:g==="f"&&fm.f?fm.f:it.fr;
    let target=(n==="p"&&it.g!=="p"?[plurFr(sing.split(" / ")[0])]:sing.split(" / "));
    const genLab=(g==="m"||g==="f")&&fm.m&&fm.f&&fm.m!==fm.f?(g==="m"?"masculí":"femení"):"";
    const lab=[genLab,(F.n||n==="p"||CHAIN)&&it.g!=="p"&&potPlural(it)?(n==="p"?"plural":"singular"):""].filter(Boolean).join(" ");
    LAST={it,key:g+n};
    if(CHAIN){CHAIN.done.add(g+n);CHAIN.last=g+n}
    /* què es mostra: la paraula en català i, si cal, la forma que es demana */
    let prompt=caLabel(it),canvi=false;
    if(it.m&&genLab){prompt=esc(g==="f"?it.cf:it.cm)+" "+gTag(g);canvi=n==="p"}
    else canvi=(genLab&&g!==fm.own)||(n==="p"&&it.g!=="p");
    if(canvi)prompt+=`<span class="demana">→ en <b>${esc(lab)}</b></span>`;
    const tot=totesFormes(it,fm);
    const cad=CHAIN?`<div class="cadena"><span>🔗 Mateixa paraula · forma ${CHAIN.done.size} de ${formesLlista(it,fm).length}</span><button type="button" class="link" id="nova">🎲 Paraula nova</button></div>`:"";
    stage().innerHTML=scoreBar()+formaHTML(F)+cad+`<p class="label">Escriu-ho en francès${lab?` · <b>${esc(lab)}</b>`:""}</p>
      <p class="prompt small">${T.tipus==="nombres"?`<span style="font-family:var(--f-display);font-size:3.2rem">${esc(it.ca)}</span>`:prompt}</p>`+writeHTML("La teva resposta","Pista");
    if(avis)setFeedback(avis,"");
    wireForma();
    const nv=$("#nova");if(nv){nv.addEventListener("mousedown",e=>e.preventDefault());nv.onclick=()=>RUN.escriu("nova")}
    wireWrite(v=>{
      const altra=tot.find(x=>x.w!==target[0]&&norm(x.w)===norm(v));let r;
      if(altra)r={ok:false,cls:"ko",html:`✘ Has escrit el ${esc(altra.lab.toLowerCase())}. Et demanàvem el ${esc(lab||"que surt")}: <b>${esc(target[0])}</b>`};
      else r=corregeix([...target,...(n==="s"&&!genLab?(it.alt||[]):[])],v);
      mark(r.ok);say(spoken(target[0]));
      setFeedbackHTML(r.html+(tot.length>1?`<br><span class="altra">${tot.map(x=>`${esc(x.lab)}: <b>${esc(x.w)}</b>`).join(" · ")}</span>`:"")
        +(tot.length>1&&!CHAIN?`<br><small>Toca Gènere o Nombre per practicar aquesta mateixa paraula en una altra forma.</small>`:""),r.cls)},
      ()=>RUN.escriu(),()=>setFeedback("Comença per: «"+target[0].slice(0,Math.ceil(target[0].length/3))+"…»",""))},
  parelles(){
    let titol="Uneix cada parella",pairs;
    if(T.parells){const p=typeof T.parells==="function"?T.parells():{pairs:shuffle(T.parells).slice(0,5)};pairs=p.pairs;if(p.titol)titol=p.titol}
    else pairs=shuffle(items()).slice(0,6).map(x=>[x.fr,x.ca]);
    const left=shuffle(pairs),right=shuffle(pairs);let sel=null,found=0,tries=0;
    stage().innerHTML=`<div class="score"><span>${esc(titol)}</span><span id="pc">0 / ${pairs.length}</span></div>
      <div class="match"><div class="col">${left.map(p=>`<button class="opt" data-side="l" data-k="${esc(p[1])}" data-fr="${esc(p[0])}">${esc(p[0])}</button>`).join("")}</div>
      <div class="col">${right.map(p=>`<button class="opt" data-side="r" data-k="${esc(p[1])}">${esc(p[1])}</button>`).join("")}</div></div>
      <p class="feedback" id="fb"></p><div class="row" style="margin-top:8px"><button class="btn" id="next">Nova ronda</button></div>`;
    stage().querySelector(".match").onclick=e=>{const b=e.target.closest(".opt");if(!b||b.classList.contains("done"))return;
      if(b.dataset.side==="l")say(spoken(b.dataset.fr));
      if(!sel||sel.dataset.side===b.dataset.side){if(sel)sel.classList.remove("sel");sel=b;b.classList.add("sel");return}
      tries++;
      if(sel.dataset.k===b.dataset.k){[sel,b].forEach(x=>{x.classList.remove("sel");x.classList.add("done");x.disabled=true});found++;$("#pc").textContent=found+" / "+pairs.length;
        if(found===pairs.length){mark(tries<=pairs.length+1);setFeedback(`Bravo ! Fet en ${tries} intents.`,"ok")}else setFeedback("✔","ok")}
      else{const a=sel;[a,b].forEach(x=>x.classList.add("ko"));setTimeout(()=>[a,b].forEach(x=>x.classList.remove("ko","sel")),600);setFeedback("Torna-ho a provar","ko")}
      sel=null};
    wireNext(RUN.parelles)},
  genre(){
    const pool=items().filter(x=>/^(le|la|un|une) /.test(x.fr)),it=any(pool),noun=it.fr.replace(/^(le|la|une|un) /,""),indef=/^une? /.test(it.fr);
    stage().innerHTML=scoreBar()+`<p class="label">Masculí o femení?</p>
      <p class="prompt">… ${esc(noun)}</p><p class="cahint">${esc(it.ca)}</p>
      <div class="gender"><button class="opt" data-g="m" data-ok="${it.g==="m"}">${indef?"un":"le"}</button><button class="opt" data-g="f" data-ok="${it.g==="f"}">${indef?"une":"la"}</button></div>
      <p class="feedback" id="fb"></p>`+nextBtn();
    answerOpts(ok=>{setFeedback((ok?"✔ Très bien ! ":"✘ Oh non… ")+it.fr,ok?"ok":"ko");say(it.fr)});wireNext(RUN.genre)},
  article(){
    const it=any(items().filter(x=>x.art));
    stage().innerHTML=scoreBar()+`<p class="label">Quin article porta?</p>
      <p class="prompt">… ${esc(it.base)}</p><p class="cahint">${esc(it.ca)}</p>
      <div class="opts">${["le","la","l'","les"].map(a=>`<button class="opt" style="font-family:var(--f-display);font-size:1.9rem;padding:.3rem" data-ok="${a===it.art}">${a}</button>`).join("")}</div>
      <p class="feedback" id="fb"></p>`+nextBtn();
    answerOpts(ok=>{setFeedback((ok?"✔ Très bien ! ":"✘ Era: ")+it.fr+(it.art==="l'"?` (${it.g==="f"?"femení":"masculí"})`:""),ok?"ok":"ko");say(it.fr)});wireNext(RUN.article)},
  femeni(){
    const x=any(T.femenins),m=x.m,f=x.f;
    let c=[m,m+"e",m.replace(/eur$/,"euse"),m.replace(/teur$/,"trice"),m.replace(/eur$/,"rice"),m.replace(/ier$/,"ière"),m.replace(/er$/,"ère"),m.replace(/ien$/,"ienne")];
    if(/e$/.test(m))c.push(m+"sse",m.replace(/e$/,"euse"),m.replace(/e$/,"ienne"));else c.push(m+"ienne",m+"euse");
    const wrong=shuffle(uniq(c).filter(y=>y!==f&&!/ee$/.test(y))).slice(0,3),opts=shuffle([f,...wrong]);
    stage().innerHTML=scoreBar()+`<p class="label">Quin és el femení?</p>
      <p class="prompt">un ${esc(m)}</p><p class="cahint">${esc(x.cm)}</p><div class="row">${speakBtn("un "+m)}</div>
      <div class="opts many">${opts.map(o=>`<button class="opt" data-ok="${o===f}">une ${esc(o)}</button>`).join("")}</div>
      <p class="feedback" id="fb"></p><p class="why" id="why"></p>`+nextBtn();
    answerOpts(ok=>{setFeedback((ok?"✔ Très bien ! ":"✘ Era: ")+`un ${m} → une ${f}`,ok?"ok":"ko");if(x.why)$("#why").textContent="💡 "+x.why;say(`un ${m}, une ${f}`)});
    wireNext(RUN.femeni)},
  ordre(){
    const all=items(),start=T.circular===false?rnd(all.length-3):rnd(all.length),seq=[0,1,2,3].map(k=>all[(start+k)%all.length]);let pos=0,missed=false;const built=[];
    stage().innerHTML=scoreBar()+`<p class="label">Toca en ordre, començant per ${esc(seq[0].fr)}</p>
      <p class="prompt small" id="built" style="min-height:2.2em">…</p>
      <div class="opts">${shuffle(seq).map(o=>`<button class="opt" data-k="${esc(o.fr)}">${esc(o.fr)}</button>`).join("")}</div>
      <p class="feedback" id="fb"></p>`+nextBtn();
    stage().querySelector(".opts").onclick=e=>{const b=e.target.closest(".opt");if(!b||b.disabled)return;say(b.dataset.k);
      if(b.dataset.k===seq[pos].fr){b.classList.add("ok");b.disabled=true;built.push(b.dataset.k);pos++;$("#built").textContent=built.join(" → ");
        if(pos===seq.length){mark(!missed);setFeedback("✔ Parfait !","ok")}}
      else{b.classList.add("ko");setTimeout(()=>b.classList.remove("ko"),500);missed=true;setFeedback("Aquest no toca encara","ko")}};
    wireNext(RUN.ordre)},
  calcul(){
    let a,b,op,r;const lvl=rnd(3);
    do{const m=lvl===0?11:lvl===1?600:500001;const unit=lvl===2&&rnd(2)?1000:1;
      a=rnd(m/unit)*unit;b=rnd(m/unit)*unit;op=rnd(2)?"plus":"moins";if(op==="moins"&&b>a)[a,b]=[b,a];r=op==="plus"?a+b:a-b}while(r>1e6);
    const opts=shuffle([r,...nearNums(r,3)]),sentence=`${frNum(a)} ${op} ${frNum(b)}`;
    stage().innerHTML=scoreBar()+`<p class="label">Calcula i tria la resposta en francès</p>
      <p class="prompt" style="font-size:clamp(1.6rem,6vw,2.6rem)">${esc(sentence)}</p><div class="row">${speakBtn(sentence+" égale combien ?")}</div>
      <div class="opts many">${opts.map(n=>`<button class="opt" data-ok="${n===r}">${esc(frNum(n))}</button>`).join("")}</div>
      <p class="feedback" id="fb"></p>`+nextBtn();
    answerOpts(ok=>{setFeedback((ok?"✔ Très bien ! ":"✘ Oh non… ")+`${fmt(a)} ${op==="plus"?"+":"−"} ${fmt(b)} = ${fmt(r)}`,ok?"ok":"ko");say(`${sentence} égale ${frNum(r)}`)});wireNext(RUN.calcul)},
  buits(){
    const f=pickFrase();
    stage().innerHTML=scoreBar()+`<p class="label">Tria la paraula que falta</p>
      <p class="sent">${sentHTML(f)}</p><p class="cahint">${esc(f.ca)}</p>
      <div class="opts ${f.o.some(x=>x.length>8)?"many":""}">${f.o.map(o=>`<button class="opt" data-ok="${o===f.a}">${esc(o)}</button>`).join("")}</div>
      <p class="feedback" id="fb"></p><p class="why" id="why"></p>`+nextBtn();
    answerOpts(ok=>{$("#gap").textContent=f.a;setFeedback((ok?"✔ Très bien ! ":"✘ Era: ")+f.fr,ok?"ok":"ko");if(f.why)$("#why").textContent="💡 "+f.why;say(f.fr)});
    wireNext(RUN.buits)},
  escriuB(){
    const f=pickFrase(),altra=genOf(f.a);
    stage().innerHTML=scoreBar()+`<p class="label">Escriu la paraula que falta</p>
      <p class="sent">${sentHTML(f)}</p><p class="cahint">${esc(f.ca)}</p>`+writeHTML("La paraula","Opcions");
    wireWrite(v=>{
      let r;if(altra&&norm(v)===norm(altra.w)&&norm(v)!==norm(f.a))
        r={ok:false,cls:"ko",html:`✘ Aquesta és la forma ${/^Masc/.test(altra.lab)?"masculina":"femenina"}. Aquí cal: <b>${esc(f.a)}</b><br>Frase: ${esc(f.fr)}`};
      else{r=corregeix(f.a,v);r.html=r.ok?r.html.replace(esc(f.a),esc(f.fr)):r.html+`<br>Frase: ${esc(f.fr)}`}
      mark(r.ok);$("#gap").textContent=f.a;say(f.fr);if(f.why)$("#why").textContent="💡 "+f.why;
      setFeedbackHTML(r.html+altraHTML(altra),r.cls)},
      RUN.escriuB,()=>setFeedback("Pot ser: "+f.o.join(" · "),""))},
  dictat(){
    const w=pickParaula(),sp=epeler(w);
    stage().innerHTML=scoreBar()+`<p class="label">Escolta com es lletreja i escriu la paraula</p>
      <div class="row" style="margin:12px 0 16px"><button class="speak big-speak" id="sp">${SPK}<span>Lletreja</span></button><button class="speak" id="slow">🐢 Lent</button></div>
      `+writeHTML("La paraula","Pista");
    const play=r=>say(sp.join(", "),r);$("#sp").onclick=()=>play(.8);$("#slow").onclick=()=>play(.55);play(.8);
    wireWrite(v=>{
      const ok=v.replace(/’/g,"'")===w,r=ok?{ok:true,html:"✔ Parfait ! "+esc(w),cls:"ok"}:corregeix(w,v);
      if(!ok&&r.ok&&v.toLowerCase()===w.toLowerCase())r.html=`✔ Molt bé! Compte amb les majúscules: ${esc(w)}`;
      mark(r.ok);setFeedbackHTML(r.html,r.cls);$("#why").textContent=sp.map(visLletra).join(" · ");say(w)},
      RUN.dictat,()=>setFeedback(`Té ${[...w].filter(c=>/\p{L}/u.test(c)).length} lletres i comença per «${w[0]}»`,""))},
  lletreja(){
    const w=pickParaula(),sp=epeler(w);let done=false;
    stage().innerHTML=scoreBar()+`<p class="label">Lletreja aquesta paraula en veu alta</p>
      <p class="prompt">${esc(w)}</p>
      <div class="row"><button class="btn" id="show">Comprova com es lletreja</button></div>
      <p class="why" id="why" style="font-size:1.05rem"></p>
      <div class="row" id="self" hidden style="margin-top:10px"><button class="btn ghost" id="s-ko">Ho he de repetir</button><button class="btn" id="s-ok">Ho he dit bé</button></div>
      <p class="feedback" id="fb"></p>`+nextBtn();
    $("#show").onclick=()=>{$("#why").textContent=sp.map(visLletra).join(" · ");$("#self").hidden=false;say(sp.join(", "),.8)};
    $("#s-ok").onclick=()=>{if(done)return;done=true;mark(true);setFeedback("✔ Très bien !","ok")};
    $("#s-ko").onclick=()=>{if(done)return;done=true;mark(false);setFeedback("Escolta-ho un altre cop i torna-ho a provar.","ko");say(sp.join(", "),.6)};
    wireNext(RUN.lletreja)},
  /* Decisions: the tema gives sets of phrases (optionally with a marked spot _) and a few options.
     Used for liaisons (obligatory or forbidden?) and for "correct or incorrect?" sentences.
     it.diu = what the voice reads after answering (e.g. the corrected sentence). */
  decisio(i){
    const D=T.decisions[i],it=any(D.items),dir=`d${i}`;
    const say_=it.s.replace(/-_|_-/g,"-").replace(/_/g," ");
    const show=esc(it.s).replace(/_/,'<span class="junc" id="junc">?</span>');
    stage().innerHTML=scoreBar(D.nom)+`<p class="label">${esc(D.instr)}</p>
      <p class="sent" style="font-size:1.5rem">${show}</p>${it.ca?`<p class="cahint">${esc(it.ca)}</p>`:""}
      <div class="opts">${D.opcions.map(([k,t])=>`<button class="opt" data-ok="${k===it.r}" style="font-size:1.15rem;font-weight:700">${esc(t)}</button>`).join("")}</div>
      <p class="feedback" id="fb"></p><p class="why" id="why"></p>
      <div class="row" style="margin-top:8px">${speakBtn(say_)}</div>`+nextBtn();
    answerOpts(ok=>{const j=$("#junc");if(j){j.textContent=(D.marca&&D.marca[it.r])||it.r;j.classList.add(it.r==="p"?"no":"si")}
      const lab=(D.opcions.find(o=>o[0]===it.r)||[,""])[1];
      setFeedback((ok?"✔ Très bien ! ":"✘ Era: ")+lab,ok?"ok":"ko");if(it.why)$("#why").textContent="💡 "+it.why;say(it.diu||say_)});
    wireNext(()=>RUN.decisio(i))},
  ordena(){
    let src=null;
    if(T.items&&(!(T.frases||T.genFrase)||rnd(2))){const c=items().filter(x=>toks(spoken(x.fr)).length>=3);if(c.length){const it=any(c);src={fr:spoken(it.fr),ca:it.ca}}}
    if(!src){let g=0;do{src=pickFrase()}while(toks(src.fr).length<3&&g++<30)}
    const words=toks(src.fr);let order=words.map((w,i)=>i),g=0;do{order=shuffle(order)}while(order.every((v,i)=>v===i)&&g++<10);
    const built=[];let done=false;
    stage().innerHTML=scoreBar()+`<p class="label">Ordena les paraules</p><p class="cahint" style="font-size:1.1rem">${esc(src.ca)}</p>
      <div class="built" id="built" aria-live="polite"></div><div class="tiles" id="pool"></div>
      <div class="row" style="margin-top:12px"><button class="btn ghost" id="undo">↶ Desfés</button></div>
      <p class="feedback" id="fb"></p>`+nextBtn();
    const paint=()=>{$("#built").innerHTML=built.map(i=>`<button class="tile" data-i="${i}">${esc(words[i])}</button>`).join("");
      $("#pool").innerHTML=order.filter(i=>!built.includes(i)).map(i=>`<button class="tile" data-i="${i}">${esc(words[i])}</button>`).join("")};
    paint();
    $("#pool").onclick=e=>{const b=e.target.closest(".tile");if(!b||done)return;built.push(+b.dataset.i);paint();
      if(built.length===words.length){done=true;const got=built.map(i=>words[i]).join(" ");const ok=norm(got)===norm(src.fr);mark(ok);
        setFeedback(ok?"✔ Parfait ! "+src.fr:"✘ L'ordre correcte és: "+src.fr,ok?"ok":"ko");say(src.fr)}};
    $("#built").onclick=e=>{const b=e.target.closest(".tile");if(!b||done)return;built.splice(built.indexOf(+b.dataset.i),1);paint()};
    $("#undo").onclick=()=>{if(done)return;built.pop();paint()};
    wireNext(RUN.ordena)},
  parla(){
    clearTimeout(nextTimer);onHeard=null;
    let it;
    if((T.parlaFrases||!T.items)&&(T.frases||T.genFrase)){const f=pickFrase();it={fr:f.fr,ca:f.ca}}else it=pickItem();
    const targets=it.fr.split(" / ").map(t=>t.replace(/ Joan$/,""));
    const accept=[...targets,...it.fr.split(" / "),...(it.alt||[]),...(it.n!=null?[String(it.n)]:[]),...(it.abbr?[it.abbr]:[])];
    const canListen=SR&&!srBlocked;
    const shown=parlaMode==="llegeix"
      ?`<p class="label">Llegeix-ho en veu alta</p><p class="prompt ${it.fr.length>22?"small":""}">${esc(it.fr)}</p>`
      :`<p class="label">Digues-ho en francès (de memòria)</p><p class="prompt small">${T.tipus==="nombres"?`<span style="font-family:var(--f-display);font-size:3.2rem">${esc(it.ca)}</span>`:esc(it.ca)}</p>`;
    stage().innerHTML=scoreBar()+`<div class="row" style="margin-bottom:10px">
        <button class="speak" id="m-l" aria-pressed="${parlaMode==="llegeix"}" style="${parlaMode==="llegeix"?"":"background:transparent"}">Llegir</button>
        <button class="speak" id="m-r" aria-pressed="${parlaMode==="recita"}" style="${parlaMode==="recita"?"":"background:transparent"}">Recitar</button></div>
      ${shown}
      <div class="row" style="margin:6px 0 4px">${canListen?`<button class="btn mic" id="mic">🎤 Obre el micròfon</button>`:""}<span id="model" ${parlaMode==="recita"?"hidden":""}>${speakBtn(spoken(it.fr))}</span></div>
      <p id="heard" style="text-align:center;color:var(--ink-soft);min-height:1.5em;margin:8px 0 0"></p>
      <div class="row" id="self" ${canListen?"hidden":""} style="margin-top:8px">
        <button class="btn ghost" id="s-ko">Ho he de repetir</button><button class="btn" id="s-ok">Ho he dit bé</button></div>
      <p class="feedback" id="fb">${canListen?"":"Aquí no es pot fer servir el micròfon. Digues-ho en veu alta, escolta el model i valora-ho tu mateix."}</p>`+nextBtn();
    $("#m-l").onclick=()=>{parlaMode="llegeix";RUN.parla()};$("#m-r").onclick=()=>{parlaMode="recita";RUN.parla()};
    let done=false;const reveal=()=>{const m=$("#model");if(m)m.hidden=false};
    if(!canListen){
      if(parlaMode==="recita"){$("#self").hidden=true;const r=document.createElement("div");r.className="row";r.innerHTML=`<button class="btn ghost" id="show">Mostra la resposta</button>`;$("#self").before(r);
        $("#show").onclick=()=>{r.remove();reveal();$("#self").hidden=false;$("#heard").textContent=it.fr;say(spoken(it.fr))}}
      $("#s-ok").onclick=()=>{if(done)return;done=true;mark(true);setFeedback("✔ Très bien !","ok")};
      $("#s-ko").onclick=()=>{if(done)return;done=true;mark(false);setFeedback("Escolta el model i torna-ho a provar.","ko");say(spoken(it.fr))};
    } else {
      paintMic();if(micOn)setFeedback("Micròfon obert. Digues-ho quan vulguis.","");
      $("#mic").onclick=()=>micOn?stopMic():startMic();
      onHeard=alts=>{
        let best=alts[0],bestScore=0;
        for(const a of alts)for(const t of accept){const x=snorm(a),y=snorm(t);const s=1-lev(x,y)/Math.max(x.length,y.length,1);if(s>bestScore){bestScore=s;best=a}}
        if(it.n!=null&&alts.some(a=>a.replace(/\D/g,"")===String(it.n))){bestScore=1;best=alts.find(a=>a.replace(/\D/g,"")===String(it.n))}
        $("#heard").innerHTML=`He entès: «<b>${esc(best)}</b>»`;
        const counted=!done;done=true;
        if(bestScore>=.99){if(counted)mark(true);setFeedback("✔ Parfait ! Pronúncia reconeguda.","ok");nextTimer=setTimeout(RUN.parla,1600)}
        else if(bestScore>=.7){if(counted)mark(true);setFeedback("✔ Gairebé! Era: "+it.fr,"ok");reveal();nextTimer=setTimeout(RUN.parla,2600)}
        else{if(counted)mark(false);setFeedback("✘ No ho he reconegut. Era: "+it.fr+" — torna-ho a provar.","ko");reveal();say(spoken(it.fr))}};
    }
    wireNext(RUN.parla)}
};

/* ---------- views ---------- */
const DAY=864e5;
function isNew(t){return t.afegit&&(Date.now()-new Date(t.afegit).getTime())<14*DAY}
function renderIndex(){
  const last=TEMES.find(t=>t.id===PROG._last);
  $("#app").innerHTML=`<div class="in"><header class="hero"><h1>Cahier de français</h1>
    <p class="sub">Francès per a principiants. Tria un tema i practica amb àudio, targetes, jocs i el micròfon.</p>
    ${last?`<a class="resume" href="#${last.id}">Continua → ${esc(last.titol)} <span>· on ho vas deixar</span></a>`:""}</header>
    ${BLOCS.map(b=>{const ts=TEMES.filter(t=>t.bloc===b.id);if(!ts.length)return "";
      return `<section class="bloc"><h2>${b.nom}</h2><div class="cards">${ts.map(t=>{const p=PROG[t.id];const pct=p&&p.total?Math.round(100*p.ok/p.total):0;
        return `<a class="card" href="#${t.id}">${isNew(t)?`<span class="nou">Nou</span>`:""}<span class="chip">${esc(t.mostra||"")}</span>
          <span style="min-width:0"><b>${esc(t.titol)}</b><small>${esc(t.desc||"")}</small>
          ${p&&p.total?`<span class="prog" aria-hidden="true"><i style="width:${pct}%"></i></span><span class="progtxt">${p.ok} encerts de ${p.total} · ${pct}%</span>`:""}</span></a>`}).join("")}</div></section>`}).join("")}
    <div class="foot"><span>El progrés es guarda només en aquest dispositiu.</span><button id="reset">Esborra el meu progrés</button></div></div>`;
  const r=$("#reset");let armed=false;
  r.onclick=()=>{if(!armed){armed=true;r.textContent="Segur? Toca de nou per esborrar";return}PROG={};saveProg();renderIndex()};
}
function renderTema(){
  const A=actsOf(T);
  $("#app").innerHTML=`<div class="top"><a class="back" href="#" aria-label="Torna a l'índex">← Índex</a><h1>${esc(T.titol)}</h1></div>
    <div class="in"><nav class="tabs" id="tabs" aria-label="Activitats">${A.map(a=>`<button aria-pressed="${a===act}" data-a="${a}">${actLabel(a)}</button>`).join("")}</nav>
    ${T.estances?`<div class="rooms" id="rooms">${Object.entries(T.estances).map(([k,v])=>`<button aria-pressed="${k===room}" data-r="${k}">${v}</button>`).join("")}</div>`:""}
    <section class="stage" id="stage" aria-live="polite"></section>
    ${T.consell?`<p class="tip">💡 ${esc(T.consell)}</p>`:""}</div>`;
  $("#tabs").onclick=e=>{const b=e.target.closest("[data-a]");if(!b)return;history.replaceState(null,"","#"+T.id+"."+b.dataset.a);route()};
  if(T.estances)$("#rooms").onclick=e=>{const b=e.target.closest("[data-r]");if(!b)return;room=b.dataset.r;score={ok:0,total:0};renderTema()};
  const cur=$("#tabs [aria-pressed=true]");if(cur)cur.scrollIntoView({block:"nearest",inline:"center"});
  clearTimeout(nextTimer);if(act!=="parla"&&micOn)stopMic();
  const dm=/^d(\d+)$/.exec(act);dm?RUN.decisio(+dm[1]):RUN[act]();
}
function route(){
  const [id,a]=decodeURIComponent(location.hash.slice(1)).split(".");
  const t=TEMES.find(x=>x.id===id);
  clearTimeout(nextTimer);
  if(!t){if(micOn)stopMic();T=null;renderIndex();window.scrollTo(0,0);return}
  const A=actsOf(t);const newT=T!==t;
  if(newT){T=t;room="tot";window.scrollTo(0,0)}
  const na=A.includes(a)?a:A[0];if(na!==act||newT)score={ok:0,total:0};act=na;
  renderTema();
}
/* Gender pairs of a tema: items "espagnol / espagnole", épicènes (g:"e") and t.oposats ([["le père","la mère"],…]).
   T.gen maps each form to the other one, for the corrections; pair items get m, f, cm, cf for the writing prompts. */
function buildGen(t){
  const G={};let any_=false;
  const pl=w=>/[sxz]$/.test(w)?w:w+"s";
  const add=(a,b)=>{if(!a||!b||a===b)return;any_=true;G[a]??={lab:"Femení",w:b};G[b]??={lab:"Masculí",w:a};
    if(!/ /.test(a+b)&&(pl(a)!==a||pl(b)!==b)){G[pl(a)]??={lab:"Femení plural",w:pl(b)};G[pl(b)]??={lab:"Masculí plural",w:pl(a)}}};
  (t.items||[]).forEach(it=>{const p=it.fr.split(" / ");
    if(p.length===2&&!it.noGen){const c=it.ca.split(" / ");it.m=p[0];it.f=p[1];it.cm=it.cm||(c.length===2?c[0]:it.ca);it.cf=it.cf||(c.length===2?c[1]:it.ca);add(p[0],p[1])}
    if(it.g==="e")any_=true});
  const bare=w=>w.replace(/^(le|la|les|l') ?/,"");
  (t.oposats||[]).forEach(([a,b])=>{add(a,b);add(bare(a),bare(b))});
  if(any_)t.gen=G}
function init(){
TEMES.forEach(t=>{
  if(t.items)t.items=t.items.map(normItem);
  if(t.items)t.items.forEach(x=>{if(x.diu)SAYMAP[x.fr]=x.diu});
  if(t.frases&&t.tipus!=="verbes")t.frases=t.frases.map(normFrase);
  if(t.tipus&&BUILD[t.tipus])BUILD[t.tipus](t);
  if(typeof t.init==="function")t.init(t);
  buildGen(t);
  if(t.regla)t.regla=rich(t.regla);
});
/* the "il / elle" inside verb tables should read both pronouns aloud */
TEMES.forEach(t=>{if(t.regla)t.regla=t.regla.replace(/data-say="il \/ elle ([^"]+)"/g,'data-say="il $1. elle $1"').replace(/data-say="ils \/ elles ([^"]+)"/g,'data-say="ils $1. elles $1"')});
  window.addEventListener("hashchange",route);
  route();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
