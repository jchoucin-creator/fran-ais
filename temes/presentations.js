/* Presentar persones: c'est o il est?  (nivell A1)
   Per corregir o ampliar aquest tema, edita només aquest fitxer.
   Les frases es generen soles combinant les llistes de sota amb els oficis
   (temes/metiers.js) i les nacionalitats (temes/nationalites.js). */
(function(){
/* Noms: [francès, gènere, català amb article] */
const NOMS=[["Paul","m","en Paul"],["Marc","m","en Marc"],["Hugo","m","en Hugo"],["Jordi","m","en Jordi"],["Thomas","m","en Thomas"],
  ["Léa","f","la Léa"],["Emma","f","l'Emma"],["Laia","f","la Laia"],["Marie","f","la Marie"],["Julie","f","la Julie"]];
/* Parentiu i relacions: [francès, gènere, català, gènere català] */
const REL=[["père","m","pare","m"],["mère","f","mare","f"],["frère","m","germà","m"],["sœur","f","germana","f"],["fils","m","fill","m"],["fille","f","filla","f"],
  ["mari","m","marit","m"],["femme","f","dona","f"],["oncle","m","oncle","m"],["tante","f","tia","f"],["cousin","m","cosí","m"],["cousine","f","cosina","f"],
  ["grand-père","m","avi","m"],["grand-mère","f","àvia","f"],["neveu","m","nebot","m"],["nièce","f","neboda","f"],["ami","m","amic","m"],["amie","f","amiga","f"],
  ["voisin","m","veí","m"],["voisine","f","veïna","f"],["collègue","m","company de feina","m"],["collègue","f","companya de feina","f"]];
/* Plurals: [francès, gènere del grup, català, gènere català] */
const RELP=[["parents","m","pares","m"],["grands-parents","m","avis","m"],["frères","m","germans","m"],["sœurs","f","germanes","f"],["cousins","m","cosins","m"],
  ["cousines","f","cosines","f"],["enfants","m","fills","m"],["amis","m","amics","m"],["amies","f","amigues","f"],["voisins","m","veïns","m"],["collègues","m","companys de feina","m"]];
/* Adjectius per descriure persones: francès [m, f, m pl, f pl] · català [m, f, m pl, f pl] */
const ADJP=[{f:["grand","grande","grands","grandes"],c:["alt","alta","alts","altes"]},{f:["petit","petite","petits","petites"],c:["baix","baixa","baixos","baixes"]},
  {f:["sympa","sympa","sympas","sympas"],c:["simpàtic","simpàtica","simpàtics","simpàtiques"]},{f:["gentil","gentille","gentils","gentilles"],c:["amable","amable","amables","amables"]},
  {f:["drôle","drôle","drôles","drôles"],c:["divertit","divertida","divertits","divertides"]},{f:["timide","timide","timides","timides"],c:["tímid","tímida","tímids","tímides"]},
  {f:["blond","blonde","blonds","blondes"],c:["ros","rossa","rossos","rosses"]},{f:["brun","brune","bruns","brunes"],c:["bru","bruna","bruns","brunes"]},
  {f:["marié","mariée","mariés","mariées"],c:["casat","casada","casats","casades"]},{f:["jeune","jeune","jeunes","jeunes"],c:["jove","jove","joves","joves"]},
  {f:["sérieux","sérieuse","sérieux","sérieuses"],c:["seriós","seriosa","seriosos","serioses"]}];
const EXTRA_MET=[["médecin","médecin","metge / metgessa"],["professeur","professeur","professor / professora"]];

const SG=["C'est","Il est","Elle est"],PL=["Ce sont","Ils sont","Elles sont"];
const I=(g,pl)=>(pl?2:0)+(g==="f"?1:0);
const pron=g=>g==="f"?"Elle est":"Il est";
const vocal=w=>/^[aeiouéèêh]/i.test(w);
const POSS=[["mon","ma","mes"],["ton","ta","tes"],["son","sa","ses"]];
const CPOSS=[["el meu","la meva","els meus","les meves"],["el teu","la teva","els teus","les teves"],["el seu","la seva","els seus","les seves"]];
const poss=(p,r)=>POSS[p][r[1]==="f"&&!vocal(r[0])?1:0];
const cposs=(p,r,pl)=>CPOSS[p][I(r[3],pl)];
const plW=w=>/[sx]$/.test(w)?w:w+"s";
const deCa=n=>n.startsWith("en ")?"d'"+n:n.startsWith("l'")?"de "+n:"de "+n;
function met(){const raw=(TEMES.find(t=>t.id==="metiers")||{}).metiers||[];const x=any([...raw,...EXTRA_MET]);const c=x[2].split(" / ");return {m:x[0],f:x[1],cm:c[0],cf:c[1]||c[0]}}
function nat(){const raw=(TEMES.find(t=>t.id==="nationalites")||{}).nacio||[["italien","italienne","italià / italiana"]];const x=any(raw);const c=x[2].split(" / ");return {m:x[0],f:x[1],cm:c[0],cf:c[1]||c[0]}}
const fem=(x,g)=>g==="f"?x.f:x.m, femC=(x,g)=>g==="f"?x.cf:x.cm;
const nom=g=>any(g?NOMS.filter(n=>n[1]===g):NOMS);
const rel=g=>any(g?REL.filter(r=>r[1]===g):REL);
const unA=g=>g==="f"?"une":"un", unC=g=>g==="f"?"una":"un";

/* ---------- frases per completar: c'est / il est / elle est / ce sont / ils sont / elles sont ---------- */
function genFrase(){
  const k=rnd(13);
  if(k===0){const n=nom();return {s:`Qui est-ce ? — ___ ${n[0]}.`,a:"C'est",o:SG,ca:`Qui és? — És ${n[2]}.`,why:"nom propi → c'est"}}
  if(k===1){const r=rel();return {s:`Qui est-ce ? — ___ ${poss(0,r)} ${r[0]}.`,a:"C'est",o:SG,ca:`Qui és? — És ${cposs(0,r)} ${r[2]}.`,why:"parentiu amb possessiu (mon, ma…) → c'est"}}
  if(k===2){const n=nom(),r=rel(n[1]);return {s:`Je te présente ${n[0]}. ___ ${poss(0,r)} ${r[0]}.`,a:"C'est",o:SG,ca:`Et presento ${n[2]}. És ${cposs(0,r)} ${r[2]}.`,why:"qui és (possessiu + nom) → c'est"}}
  if(k===3){const n=nom(),x=met(),g=n[1];return {s:`C'est ${n[0]}. ___ ${fem(x,g)}.`,a:pron(g),o:SG,ca:`És ${n[2]}. És ${femC(x,g)}.`,why:`professió sense article → ${pron(g).toLowerCase()}`}}
  if(k===4){const r=rel(),x=met(),g=r[1];return {s:`C'est ${poss(0,r)} ${r[0]}. ___ ${fem(x,g)}.`,a:pron(g),o:SG,ca:`És ${cposs(0,r)} ${r[2]}. És ${femC(x,g)}.`,why:`què fa, sense article → ${pron(g).toLowerCase()}`}}
  if(k===5){const r=rel(),x=met(),g=r[1];return {s:`Qu'est-ce qu'${g==="f"?"elle":"il"} fait, ${poss(1,r)} ${r[0]} ? — ___ ${fem(x,g)}.`,a:pron(g),o:SG,
    ca:`A què es dedica ${cposs(1,r)} ${r[2]}? — És ${femC(x,g)}.`,why:`per dir la feina, sense article → ${pron(g).toLowerCase()}`}}
  if(k===6){const n=nom(),x=met(),y=nat(),g=n[1];return {s:`Qui est ${n[0]} ? — ___ ${unA(g)} ${fem(x,g)} ${fem(y,g)}.`,a:"C'est",o:SG,
    ca:`Qui és ${n[2]}? — És ${unC(g)} ${femC(x,g)} ${femC(y,g)}.`,why:`amb article (${unA(g)}) → c'est, encara que hi hagi una professió`}}
  if(k===7){const n=nom(),y=nat(),g=n[1];return {s:`${n[0]} ? ___ ${fem(y,g)}.`,a:pron(g),o:SG,ca:`${cap(n[2])}? És ${femC(y,g)}.`,why:`nacionalitat (sense article) → ${pron(g).toLowerCase()}`}}
  if(k===8){const n=nom(),a=any(ADJP),g=n[1];return {s:`C'est ${n[0]}. ___ très ${a.f[I(g)]}.`,a:pron(g),o:SG,ca:`És ${n[2]}. És molt ${a.c[I(g)]}.`,why:`com és (adjectiu) → ${pron(g).toLowerCase()}`}}
  if(k===9){const n=nom(),x=met(),g=n[1],w=fem(x,g),bon=g==="f"?"bonne":"bon";return {s:`${n[0]} est ${w}. ___ ${unA(g)} très ${bon} ${w}.`,a:"C'est",o:SG,
    ca:`${cap(n[2])} és ${femC(x,g)}. És ${unC(g)} ${femC(x,g)} molt ${g==="f"?"bona":"bo"}.`,why:"article + adjectiu + professió → c'est (mai «il est un…»)"}}
  if(k===10){const r=any(RELP);return {s:`Qui est-ce ? — ___ mes ${r[0]}.`,a:"Ce sont",o:PL,ca:`Qui són? — Són ${CPOSS[0][I(r[3],true)]} ${r[2]}.`,why:"plural, qui són (possessiu + nom) → ce sont"}}
  if(k===11){const r=any(RELP),a=any(ADJP),g=r[1],ans=g==="f"?"Elles sont":"Ils sont";return {s:`Ce sont mes ${r[0]}. ___ ${a.f[I(g,true)]}.`,a:ans,o:PL,
    ca:`Són ${CPOSS[0][I(r[3],true)]} ${r[2]}. Són ${a.c[I(r[3],true)]}.`,why:`${r[0]} és ${g==="f"?"femení":"masculí"} plural; com són → ${ans.toLowerCase()}`}}
  const n1=nom();let n2;do{n2=nom()}while(n2===n1);const g=n1[1]==="f"&&n2[1]==="f"?"f":"m",a=any(ADJP),ans=g==="f"?"Elles sont":"Ils sont";
  return {s:`Ce sont ${n1[0]} et ${n2[0]}. ___ ${a.f[I(g,true)]}.`,a:ans,o:PL,ca:`Són ${n1[2]} i ${n2[2]}. Són ${a.c[I(g,true)]}.`,
    why:g==="f"?"dues noies → elles sont":n1[1]===n2[1]?"dos nois → ils sont":"grup mixt → ils sont"};
}

/* ---------- correcta o incorrecta? (errors típics) ---------- */
function genDecisio(){
  const k=rnd(7),ok=rnd(2)===0;
  const R=(s,good,why,ca)=>({s,r:ok?"c":"i",why:ok?"✔ "+why:`✘ ${why} Correcte: ${good}`,ca,diu:good});
  if(k===0){const n=nom(),x=met(),g=n[1],w=fem(x,g),good=`C'est ${unA(g)} ${w}.`;
    return R(ok?good:`${pron(g)} ${unA(g)} ${w}.`,good,`Amb article (${unA(g)}) cal c'est.`,`És ${unC(g)} ${femC(x,g)}.`)}
  if(k===1){const n=nom(),x=met(),g=n[1],w=fem(x,g),good=`${n[0]} ? ${pron(g)} ${w}.`;
    return R(ok?good:`${n[0]} ? C'est ${w}.`,good,"Professió sense article → il est / elle est.",`${cap(n[2])}? És ${femC(x,g)}.`)}
  if(k===2){const r=rel(),good=`C'est ${poss(0,r)} ${r[0]}.`;
    return R(ok?good:`${pron(r[1])} ${poss(0,r)} ${r[0]}.`,good,"Per dir el parentiu (mon, ma, mes…) es fa servir c'est.",`És ${cposs(0,r)} ${r[2]}.`)}
  if(k===3){const r=any(RELP),good=`Ce sont mes ${r[0]}.`;
    return R(ok?good:`${r[1]==="f"?"Elles":"Ils"} sont mes ${r[0]}.`,good,"Plural amb possessiu → ce sont.",`Són ${CPOSS[0][I(r[3],true)]} ${r[2]}.`)}
  if(k===4){const n=nom(),y=nat(),g=n[1],good=`${n[0]} ? ${pron(g)} ${fem(y,g)}.`;
    return R(ok?good:`${n[0]} ? C'est ${fem(y,g)}.`,good,"Per a una persona, nacionalitat → il est / elle est.",`${cap(n[2])}? És ${femC(y,g)}.`)}
  if(k===5){const n=nom(),x=met(),g=n[1],w=fem(x,g),bon=g==="f"?"bonne":"bon",good=`C'est ${unA(g)} très ${bon} ${w}.`;
    return R(ok?good:`${pron(g)} ${unA(g)} très ${bon} ${w}.`,good,"Article + adjectiu + professió → c'est.",`És ${unC(g)} ${femC(x,g)} molt ${g==="f"?"bona":"bo"}.`)}
  const n=nom(),x=met(),g=n[1],w=fem(x,g),good=`${pron(g)} ${w}.`;
  return R(ok?good:`${pron(g)} ${unA(g)} ${w}.`,good,"Després de il est / elle est, la professió va sense article.",`És ${femC(x,g)}.`);
}

/* ---------- parelles: pregunta ↔ resposta ---------- */
function parells(){
  const r=rel(),g1=rnd(2)?"f":"m",x=met(),g2=rnd(2)?"f":"m",y=nat(),g3=rnd(2)?"f":"m",a=any(ADJP),rp=any(RELP);
  return {titol:"Uneix cada pregunta amb la resposta",pairs:[
    ["Qui est-ce ?",`C'est ${poss(0,r)} ${r[0]}.`],
    [`Qu'est-ce qu'${g1==="f"?"elle":"il"} fait ?`,`${pron(g1)} ${fem(x,g1)}.`],
    [`${g2==="f"?"Elle":"Il"} est de quelle nationalité ?`,`${pron(g2)} ${fem(y,g2)}.`],
    [`Comment est-${g3==="f"?"elle":"il"} ?`,`${pron(g3)} ${a.f[I(g3)]}.`],
    ["Qui sont-ils ?",`Ce sont mes ${rp[0]}.`]]};
}

CAHIER.tema({id:"presentations",bloc:"comunicacio",titol:"Presentar persones",mostra:"c'est · il est",desc:"C'est mon frère. Il est médecin. Quan va cada un (A1)",afegit:"2026-12-14",
 consell:"Mira el que ve darrere: un nom amb article, un possessiu o un nom propi → c'est. Una professió, una nacionalitat o un adjectiu sense article → il est / elle est.",
 regla:`<h3>Presentar algú</h3>
<ul><li>«Je te présente Marc.» (a un amic) · «Je vous présente Madame Roche.» (formal)</li>
<li>«Voici ma sœur, Emma.» · Resposta: «Enchanté !» / «Enchantée !»</li></ul>
<h3>C'est: qui és</h3>
<p>Darrere hi ha un <b>nom</b> amb article, amb possessiu, o un nom propi:</p>
<table><tr><th>Què hi ha darrere</th><th>Exemples</th></tr>
<tr><td>Un nom propi</td><td>«C'est Paul.» «C'est Madame Roche.»</td></tr>
<tr><td>El parentiu, amb possessiu</td><td>«C'est mon frère.» «C'est ma tante.» «C'est mon amie Léa.»</td></tr>
<tr><td>Un nom amb article</td><td>«C'est un ami.» «C'est une collègue.»</td></tr>
<tr><td>Article + professió (+ adjectiu)</td><td>«C'est un professeur.» «C'est une bonne infirmière.» «C'est un cuisinier italien.»</td></tr></table>
<h3>Il est / Elle est: com és, què fa</h3>
<p>Darrere hi ha una paraula <b>sense article</b>:</p>
<table><tr><th>Què hi ha darrere</th><th>Exemples</th></tr>
<tr><td>La professió</td><td>«Il est médecin.» «Elle est infirmière.»</td></tr>
<tr><td>La nacionalitat</td><td>«Il est italien.» «Elle est française.»</td></tr>
<tr><td>Un adjectiu</td><td>«Il est sympa.» «Elle est grande.» «Il est marié.»</td></tr></table>
<h3>La clau: mira l'article</h3>
<table><tr><th>Amb article o possessiu → c'est</th><th>Sense article → il est</th></tr>
<tr><td>«C'est un professeur.»</td><td>«Il est professeur.»</td></tr>
<tr><td>«C'est une actrice française.»</td><td>«Elle est actrice.» «Elle est française.»</td></tr>
<tr><td>«C'est un très bon cuisinier.»</td><td>«Il est cuisinier.»</td></tr></table>
<h3>Al plural</h3>
<ul><li>Qui són: «Ce sont mes parents.» «Ce sont des amies.»</li>
<li>Com són o què fan: «Ils sont médecins.» «Elles sont espagnoles.»</li>
<li>Un grup mixt és masculí: Paul i Léa → «Ils sont sympas.»</li></ul>
<h3>Errors típics</h3>
<table><tr><th>✘ No</th><th>✔ Sí</th></tr>
<tr><td><s>Il est un professeur.</s></td><td>«C'est un professeur.» o «Il est professeur.»</td></tr>
<tr><td><s>Elle est ma sœur.</s></td><td>«C'est ma sœur.»</td></tr>
<tr><td><s>C'est médecin.</s></td><td>«Il est médecin.»</td></tr>
<tr><td><s>Ils sont mes cousins.</s></td><td>«Ce sont mes cousins.»</td></tr>
<tr><td><s>Paul ? C'est italien.</s></td><td>«Il est italien.»</td></tr></table>
<div class="alerta">En català la professió tampoc no porta article («És metge»), però «és un metge» també es pot dir. En francès no: amb article sempre és «c'est».</div>
<h3>Una presentació completa</h3>
<p>«Je te présente Marc. C'est mon cousin. Il est italien. Il est cuisinier. C'est un très bon cuisinier !»</p>`,
 items:[["Je te présente Marc.","Et presento en Marc."],["Je vous présente Madame Roche.","Li presento la senyora Roche."],["Voici ma sœur, Emma.","Aquesta és la meva germana, l'Emma."],
  ["Enchanté !","Encantat!"],["Enchantée !","Encantada!"],["Qui est-ce ?","Qui és?"],["Qu'est-ce qu'il fait ?","A què es dedica?"],["Quel est son métier ?","Quina és la seva feina?"],
  ["Il est de quelle nationalité ?","De quina nacionalitat és?"],["Comment est-elle ?","Com és (ella)?"],["Il s'appelle comment ?","Com es diu?"],["Elle a quel âge ?","Quants anys té?"],
  ["C'est mon meilleur ami.","És el meu millor amic."],["Ce sont mes grands-parents.","Són els meus avis."],["Elle est professeur de français.","És professora de francès."]],
 genFrase,generat:1,parells,parlaFrases:true,
 decisions:[{nom:"Correcta?",instr:"Aquesta frase és correcta?",opcions:[["c","✔ Correcta"],["i","✘ Incorrecta"]],get items(){return [genDecisio()]}}],
 acts:["regla","buits","d0","escriuB","parelles","ordena","cartes","escolta","parla"]});
})();
