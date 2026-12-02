/* Els oficis (les métiers)
   Per corregir o ampliar aquest tema, edita només aquest fitxer.
   Els camps estan explicats a index.html. Les frases es generen soles a partir de la llista d'oficis. */
CAHIER.tema({id:"metiers",bloc:"vocabulari",titol:"Els oficis",mostra:"-eur · -euse",desc:"Les métiers: masculí, femení i epicens",afegit:"2026-12-02",
 consell:"La professió va sense article després de il est / elle est: Elle est infirmière. Si hi poses article, fes servir c'est: C'est une infirmière.",
 regla:`<h3>Masculí i femení</h3>
<table><tr><th>Masculí</th><th>Femení</th><th>Exemples</th></tr>
<tr><td>consonant o -é</td><td><b>+ e</b></td><td>«un étudiant» → «une étudiante»<br>«un employé» → «une employée»</td></tr>
<tr><td>-eur</td><td><b>-euse</b></td><td>«un vendeur» → «une vendeuse»<br>«un serveur» → «une serveuse»</td></tr>
<tr><td>-teur</td><td><b>-trice</b></td><td>«un acteur» → «une actrice»<br>«un directeur» → «une directrice»</td></tr>
<tr><td>-ier / -er</td><td><b>-ière / -ère</b></td><td>«un infirmier» → «une infirmière»<br>«un boulanger» → «une boulangère»</td></tr>
<tr><td>-ien</td><td><b>-ienne</b></td><td>«un musicien» → «une musicienne»</td></tr></table>
<p>Compte: alguns oficis en -teur fan <b>-euse</b> perquè vénen d'un verb en -er: «chanteur» → «chanteuse» (de «chanter»).</p>
<h3>Els epicens: una sola forma</h3>
<p>Les paraules acabades en <b>-e</b> no canvien. Només canvia l'article o el pronom:</p>
<ul><li>«un journaliste» → «une journaliste»</li>
<li>«Il est dentiste.» → «Elle est dentiste.»</li>
<li>També: «architecte», «secrétaire», «photographe», «pianiste», «peintre», «pilote»…</li></ul>
<div class="alerta">«médecin» i «professeur» tradicionalment no canvien: «Elle est médecin.» Avui també es diu «une professeure».</div>
<h3>Com sonen</h3>
<ul><li>Sonen diferent: «vendeur» / «vendeuse», «musicien» / «musicienne», «acteur» / «actrice».</li>
<li>Sonen igual: «employé» / «employée» i tots els epicens («dentiste», «pianiste»…).</li></ul>
<h3>Dir la professió</h3>
<ul><li>Sense article: «Il est vendeur.» «Elle est infirmière.» «Je suis étudiant.»</li>
<li>Amb article, sempre c'est: «C'est un bon vendeur.» «C'est une infirmière.»</li>
<li>Preguntar: «Qu'est-ce que tu fais ?» «Quel est ton métier ?» «Qu'est-ce qu'il fait, ton père ?»</li></ul>`,
 metiers:[
  ["vendeur","vendeuse","venedor / venedora"],["coiffeur","coiffeuse","perruquer / perruquera"],["serveur","serveuse","cambrer / cambrera"],
  ["chanteur","chanteuse","cantant"],["danseur","danseuse","ballarí / ballarina"],
  ["acteur","actrice","actor / actriu"],["directeur","directrice","director / directora"],["agriculteur","agricultrice","agricultor / agricultora"],
  ["instituteur","institutrice","mestre / mestra"],["facteur","factrice","carter / cartera"],
  ["infirmier","infirmière","infermer / infermera"],["cuisinier","cuisinière","cuiner / cuinera"],["pâtissier","pâtissière","pastisser / pastissera"],
  ["policier","policière","policia"],["ouvrier","ouvrière","obrer / obrera"],["boulanger","boulangère","forner / fornera"],["boucher","bouchère","carnisser / carnissera"],
  ["musicien","musicienne","músic / música"],["informaticien","informaticienne","informàtic / informàtica"],["pharmacien","pharmacienne","farmacèutic / farmacèutica"],
  ["électricien","électricienne","electricista"],["mécanicien","mécanicienne","mecànic / mecànica"],
  ["étudiant","étudiante","estudiant"],["avocat","avocate","advocat / advocada"],["employé","employée","empleat / empleada"],["commerçant","commerçante","comerciant"],
  ["journaliste","journaliste","periodista"],["architecte","architecte","arquitecte / arquitecta"],["dentiste","dentiste","dentista"],
  ["secrétaire","secrétaire","secretari / secretària"],["photographe","photographe","fotògraf / fotògrafa"],["pianiste","pianiste","pianista"],
  ["fleuriste","fleuriste","florista"],["peintre","peintre","pintor / pintora"],["pilote","pilote","pilot"],["juge","juge","jutge / jutgessa"],
  ["vétérinaire","vétérinaire","veterinari / veterinària"],["libraire","libraire","llibreter / llibretera"],["comptable","comptable","comptable"],
  ["guide","guide","guia"],["interprète","interprète","intèrpret"]],
 frases:[
  ["Mon père est ___. (forner)","boulanger",["boulanger","boulangère","boulangerie","un boulanger"],"El meu pare és forner.","després de «il est» la professió va sense article"],
  ["Ma mère est ___. (infermera)","infirmière",["infirmière","infirmier","une infirmière","infirmerie"],"La meva mare és infermera.","femení: -ier → -ière, i sense article"],
  ["Elle est ___. (actriu)","actrice",["actrice","acteuse","acteur","acteure"],"És actriu.","-teur → -trice"],
  ["Il est ___. (perruquer)","coiffeur",["coiffeur","coiffeuse","coiffure","coiffier"],"És perruquer.","masculí: coiffeur (la coiffure és el pentinat)"],
  ["Laia est ___. (música)","musicienne",["musicienne","musicien","musiciène","musique"],"La Laia és música.","-ien → -ienne (doble n)"],
  ["Ma tante est ___. (periodista)","journaliste",["journaliste","journalistesse","journalisteuse","journal"],"La meva tia és periodista.","epicè: acaba en -e i no canvia"],
  ["Emma est ___. (cantant)","chanteuse",["chanteuse","chantrice","chanteur","chanteure"],"L'Emma és cantant.","chanteur → chanteuse (ve de chanter)"],
  ["C'est ___ excellente vendeuse.","une",["une","un","la","des"],"És una venedora excel·lent.","amb article → c'est; vendeuse és femení → une"],
  ["Mes sœurs sont ___. (estudiants)","étudiantes",["étudiantes","étudiants","étudiante","étudiant"],"Les meves germanes són estudiants.","femení plural: + e + s"],
  ["Qu'est-ce que tu ___ ? — Je suis étudiant.","fais",["fais","es","as","vas"],"A què et dediques? — Sóc estudiant.","Qu'est-ce que tu fais ? = a què et dediques?"]],
 /* oficis: masculí, femení, català. Si masculí = femení, és epicè */
 init(t){
  const regla=(m,f)=>m===f?"epicè: masculí i femení són iguals, només canvia l'article (un / une)"
   :/eur$/.test(m)&&/euse$/.test(f)?"-eur → -euse":/teur$/.test(m)&&/trice$/.test(f)?"-teur → -trice"
   :/ier$/.test(m)&&/ière$/.test(f)?"-ier → -ière":/er$/.test(m)&&/ère$/.test(f)?"-er → -ère"
   :/ien$/.test(m)&&/ienne$/.test(f)?"-ien → -ienne":f===m+"e"?"femení = masculí + e":"forma irregular";
  const M=t.metiers.map(([m,f,ca])=>{const c=ca.split(" / ");return {m,f,cm:c[0],cf:c[1]||c[0],ca,why:regla(m,f)}});
  t.femenins=M;
  t.items=M.map(x=>({fr:x.m===x.f?x.m:x.m+" / "+x.f,ca:x.ca,g:x.m===x.f?"e":undefined}));
  const VAR=M.filter(x=>x.m!==x.f),EPI=M.filter(x=>x.m===x.f);
  const NM=[["Paul","en Paul"],["Marc","en Marc"],["Jordi","en Jordi"],["Hugo","en Hugo"]],NF=[["Marie","la Marie"],["Léa","la Léa"],["Laia","la Laia"],["Emma","l'Emma"]];
  t.genFrase=()=>{const k=rnd(4),fem=rnd(2)===1;
   if(k===0){const x=any(VAR),[n,nc]=any(fem?NF:NM),a=fem?x.f:x.m;
    return {s:`${n} est ___.`,a,o:[x.m,x.f],ca:`${cap(nc)} és ${fem?x.cf:x.cm}.`,
     why:fem?`${n} és una noia → ${x.f} (${x.why})`:`${n} és un noi → masculí: ${x.m}`}}
   if(k===1){const x=any(EPI),[n,nc]=any(fem?NF:NM),a=fem?"une":"un";
    return {s:`Qui est ${n} ? — C'est ___ ${x.m}.`,a,o:["un","une"],ca:`Qui és ${nc}? — És ${fem?"una "+x.cf:"un "+x.cm}.`,
     why:`${x.m} és igual en masculí i femení; només canvia l'article → ${a}`}}
   const x=any(VAR),w=fem?x.f:x.m;
   if(k===2){const a=fem?"Elle":"Il";
    return {s:`___ est ${w}.`,a,o:["Il","Elle"],ca:`(${fem?"Ella":"Ell"}) és ${fem?x.cf:x.cm}.`,why:`${w} és ${fem?"femení":"masculí"} → ${a.toLowerCase()} est`}}
   const a=fem?"une":"un";
   return {s:`C'est ___ ${w}.`,a,o:["un","une"],ca:`És ${fem?"una "+x.cf:"un "+x.cm}.`,why:`${w} és ${fem?"femení":"masculí"} → ${a}`}};
  t.parells=()=>({titol:"Uneix el masculí amb el femení",pairs:shuffle(VAR).slice(0,5).map(x=>[x.m,x.f])});
  t.parlaFrases=true;
  t.acts=["regla","vocab","cartes","femeni","buits","escriuB","parelles","quiz","escolta","escriu","parla"];
 }});
