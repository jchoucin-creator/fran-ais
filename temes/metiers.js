/* Els oficis (les métiers)
   Per corregir o ampliar aquest tema, edita només aquest fitxer.
   Els camps estan explicats a index.html. Les frases es generen soles a partir de la llista d'oficis. */
CAHIER.tema({id:"metiers",bloc:"vocabulari",titol:"Els oficis",mostra:"-eur · -euse",desc:"Més de 100 oficis: masculí, femení i epicens",afegit:"2026-12-02",
 consell:"La professió va sense article després de il est / elle est: Elle est infirmière. Si hi poses article, fes servir c'est: C'est une infirmière.",
 regla:`<h3>Masculí i femení</h3>
<table><tr><th>Masculí</th><th>Femení</th><th>Exemples</th></tr>
<tr><td>consonant o -é</td><td><b>+ e</b></td><td>«un étudiant» → «une étudiante»<br>«un employé» → «une employée»</td></tr>
<tr><td>-eur</td><td><b>-euse</b></td><td>«un vendeur» → «une vendeuse»<br>«un serveur» → «une serveuse»</td></tr>
<tr><td>-teur</td><td><b>-trice</b></td><td>«un acteur» → «une actrice»<br>«un directeur» → «une directrice»</td></tr>
<tr><td>-ier / -er</td><td><b>-ière / -ère</b></td><td>«un infirmier» → «une infirmière»<br>«un boulanger» → «une boulangère»</td></tr>
<tr><td>-ien</td><td><b>-ienne</b></td><td>«un musicien» → «une musicienne»</td></tr>
<tr><td>-on</td><td><b>-onne</b></td><td>«un vigneron» → «une vigneronne»</td></tr></table>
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
  /* Salut */
  ["médecin","médecin","metge / metgessa","sal"],["infirmier","infirmière","infermer / infermera","sal"],["dentiste","dentiste","dentista","sal"],
  ["pharmacien","pharmacienne","farmacèutic / farmacèutica","sal"],["chirurgien","chirurgienne","cirurgià / cirurgiana","sal"],["pédiatre","pédiatre","pediatre / pediatra","sal"],
  ["psychologue","psychologue","psicòleg / psicòloga","sal"],["kinésithérapeute","kinésithérapeute","fisioterapeuta","sal"],["opticien","opticienne","òptic / òptica","sal"],
  ["aide-soignant","aide-soignante","auxiliar d'infermeria","sal"],["ambulancier","ambulancière","tècnic / tècnica d'ambulància","sal"],["vétérinaire","vétérinaire","veterinari / veterinària","sal"],["orthophoniste","orthophoniste","logopeda","sal"],
  /* Educació i ciència */
  ["professeur","professeur","professor / professora","edu"],["instituteur","institutrice","mestre / mestra","edu"],["directeur","directrice","director / directora","edu"],
  ["bibliothécaire","bibliothécaire","bibliotecari / bibliotecària","edu"],["chercheur","chercheuse","investigador / investigadora","edu"],["scientifique","scientifique","científic / científica","edu"],
  ["biologiste","biologiste","biòleg / biòloga","edu"],["chimiste","chimiste","químic / química","edu"],["mathématicien","mathématicienne","matemàtic / matemàtica","edu"],
  ["historien","historienne","historiador / historiadora","edu"],["ingénieur","ingénieure","enginyer / enginyera","edu"],["informaticien","informaticienne","informàtic / informàtica","edu"],
  ["programmeur","programmeuse","programador / programadora","edu"],["astronaute","astronaute","astronauta","edu"],["éducateur","éducatrice","educador / educadora","edu"],
  /* Comerç i alimentació */
  ["vendeur","vendeuse","venedor / venedora","com"],["commerçant","commerçante","comerciant","com"],["caissier","caissière","caixer / caixera","com"],
  ["boulanger","boulangère","forner / fornera","com"],["boucher","bouchère","carnisser / carnissera","com"],["charcutier","charcutière","xarcuter / xarcutera","com"],
  ["poissonnier","poissonnière","peixater / peixatera","com"],["épicier","épicière","botiguer / botiguera","com"],["pâtissier","pâtissière","pastisser / pastissera","com"],
  ["cuisinier","cuisinière","cuiner / cuinera","com"],["serveur","serveuse","cambrer / cambrera","com"],["fleuriste","fleuriste","florista","com"],
  ["libraire","libraire","llibreter / llibretera","com"],["agriculteur","agricultrice","agricultor / agricultora","com"],["fermier","fermière","pagès / pagesa","com"],
  ["éleveur","éleveuse","ramader / ramadera","com"],["pêcheur","pêcheuse","pescador / pescadora","com"],["vigneron","vigneronne","viticultor / viticultora","com"],["marchand","marchande","marxant","com"],
  /* Arts, esport i comunicació */
  ["chanteur","chanteuse","cantant","art"],["musicien","musicienne","músic / música","art"],["pianiste","pianiste","pianista","art"],["danseur","danseuse","ballarí / ballarina","art"],
  ["acteur","actrice","actor / actriu","art"],["comédien","comédienne","actor / actriu de teatre","art"],["réalisateur","réalisatrice","director / directora de cinema","art"],
  ["peintre","peintre","pintor / pintora","art"],["sculpteur","sculptrice","escultor / escultora","art"],["dessinateur","dessinatrice","dibuixant","art"],
  ["photographe","photographe","fotògraf / fotògrafa","art"],["graphiste","graphiste","dissenyador gràfic / dissenyadora gràfica","art"],["styliste","styliste","dissenyador / dissenyadora de moda","art"],
  ["écrivain","écrivaine","escriptor / escriptora","art"],["journaliste","journaliste","periodista","art"],["présentateur","présentatrice","presentador / presentadora","art"],
  ["éditeur","éditrice","editor / editora","art"],["traducteur","traductrice","traductor / traductora","art"],["interprète","interprète","intèrpret","art"],
  ["footballeur","footballeuse","futbolista","art"],["nageur","nageuse","nedador / nedadora","art"],["auteur","autrice","autor / autora","art"],["violoniste","violoniste","violinista","art"],["guitariste","guitariste","guitarrista","art"],
  /* Oficis i tècnica */
  ["électricien","électricienne","electricista","ofi"],["mécanicien","mécanicienne","mecànic / mecànica","ofi"],["technicien","technicienne","tècnic / tècnica","ofi"],
  ["plombier","plombière","lampista","ofi"],["menuisier","menuisière","fuster / fustera","ofi"],["jardinier","jardinière","jardiner / jardinera","ofi"],
  ["ouvrier","ouvrière","obrer / obrera","ofi"],["architecte","architecte","arquitecte / arquitecta","ofi"],["coiffeur","coiffeuse","perruquer / perruquera","ofi"],
  ["esthéticien","esthéticienne","esteticista","ofi"],["chauffeur","chauffeuse","conductor / conductora","ofi"],["pilote","pilote","pilot","ofi"],["couturier","couturière","sastre / modista","ofi"],
  /* Serveis i oficines */
  ["policier","policière","policia","ser"],["pompier","pompière","bomber / bombera","ser"],["militaire","militaire","militar","ser"],
  ["avocat","avocate","advocat / advocada","ser"],["juge","juge","jutge / jutgessa","ser"],["notaire","notaire","notari / notària","ser"],
  ["employé","employée","empleat / empleada","ser"],["secrétaire","secrétaire","secretari / secretària","ser"],["comptable","comptable","comptable","ser"],
  ["banquier","banquière","banquer / banquera","ser"],["facteur","factrice","carter / cartera","ser"],["guide","guide","guia","ser"],["concierge","concierge","porter / portera","ser"],["hôtelier","hôtelière","hoteler / hotelera","ser"],["réceptionniste","réceptionniste","recepcionista","ser"],
  /* Estudis i situació */
  ["étudiant","étudiante","estudiant","sit"],["élève","élève","alumne / alumna","sit"],["lycéen","lycéenne","alumne / alumna d'institut","sit"],
  ["retraité","retraitée","jubilat / jubilada","sit"],["chômeur","chômeuse","aturat / aturada","sit"],["apprenti","apprentie","aprenent / aprenenta","sit"],["stagiaire","stagiaire","persona en pràctiques","sit"]],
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
 /* oficis: [masculí, femení, català, àmbit]. Si masculí = femení, és epicè.
    Àmbits: sal salut · edu educació i ciència · com comerç i alimentació · art arts, esport i comunicació
            ofi oficis i tècnica · ser serveis i oficines · sit estudis i situació */
 estances:{tot:"Tots",sal:"Salut",edu:"Educació i ciència",com:"Comerç i alimentació",art:"Arts i comunicació",ofi:"Oficis i tècnica",ser:"Serveis",sit:"Estudis i situació"},
 init(t){
  const regla=(m,f)=>m===f?"epicè: masculí i femení són iguals, només canvia l'article (un / une)"
   :/eur$/.test(m)&&/euse$/.test(f)?"-eur → -euse":/teur$/.test(m)&&/trice$/.test(f)?"-teur → -trice"
   :/ier$/.test(m)&&/ière$/.test(f)?"-ier → -ière":/er$/.test(m)&&/ère$/.test(f)?"-er → -ère"
   :/ien$/.test(m)&&/ienne$/.test(f)?"-ien → -ienne":/on$/.test(m)&&/onne$/.test(f)?"-on → -onne":/en$/.test(m)&&/enne$/.test(f)?"-en → -enne":f===m+"e"?"femení = masculí + e":"forma irregular";
  const M=t.metiers.map(([m,f,ca,r])=>{const c=ca.split(" / ");return {m,f,cm:c[0],cf:c[1]||c[0],ca,r,why:regla(m,f)}});
  t.femenins=M;
  t.items=M.map(x=>({fr:x.m===x.f?x.m:x.m+" / "+x.f,ca:x.ca,g:x.m===x.f?"e":undefined,r:x.r}));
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
