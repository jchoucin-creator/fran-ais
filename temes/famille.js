/* La família
   Per corregir o ampliar aquest tema, edita només aquest fitxer.
   Els camps estan explicats a index.html. */
CAHIER.tema({id:"famille",bloc:"vocabulari",titol:"La família",mostra:"la mère",desc:"Le père, la sœur, les grands-parents, le cousin…",afegit:"2026-12-02",
 consell:"La fille vol dir «filla» i també «noia»; la femme vol dir «dona» i també «esposa». A fils la s es pronuncia: [fis].",
 regla:`<h3>La família propera</h3>
<table><tr><th>Masculí</th><th>Femení</th><th>Plural</th></tr>
<tr><td>«le père» (pare)</td><td>«la mère» (mare)</td><td>«les parents»</td></tr>
<tr><td>«le fils» (fill)</td><td>«la fille» (filla)</td><td>«les enfants»</td></tr>
<tr><td>«le frère» (germà)</td><td>«la sœur» (germana)</td><td>«les frères et sœurs»</td></tr>
<tr><td>«le mari» (marit)</td><td>«la femme» (esposa)</td><td></td></tr></table>
<h3>Els avis i els néts</h3>
<table><tr><th>Masculí</th><th>Femení</th><th>Plural</th></tr>
<tr><td>«le grand-père» (avi)</td><td>«la grand-mère» (àvia)</td><td>«les grands-parents»</td></tr>
<tr><td>«le petit-fils» (nét)</td><td>«la petite-fille» (néta)</td><td>«les petits-enfants»</td></tr></table>
<p>Al plural, <b>grand</b> i <b>petit</b> també porten -s: «les grands-pères», «les petits-enfants».</p>
<h3>Els tiets i els cosins</h3>
<table><tr><th>Masculí</th><th>Femení</th></tr>
<tr><td>«l'oncle» (oncle)</td><td>«la tante» (tia)</td></tr>
<tr><td>«le cousin» (cosí)</td><td>«la cousine» (cosina)</td></tr>
<tr><td>«le neveu» (nebot)</td><td>«la nièce» (neboda)</td></tr>
<tr><td>«le parrain» (padrí)</td><td>«la marraine» (padrina)</td></tr></table>
<h3>Beau-, belle-, demi-</h3>
<ul><li>«le beau-père» = el sogre o el padrastre; «la belle-mère» = la sogra o la madrastra.</li>
<li>«le beau-frère» = el cunyat; «la belle-sœur» = la cunyada.</li>
<li>«le demi-frère», «la demi-sœur» = germanastre, germanastra.</li></ul>
<h3>Parlar de la teva família</h3>
<ul><li>«J'ai deux frères et une sœur.»</li>
<li>«Je n'ai pas de frères et sœurs. Je suis fils unique.» (una noia: «fille unique»)</li>
<li>«Ma sœur s'appelle Emma.» «Mes parents sont catalans.»</li></ul>
<div class="alerta">Recorda els possessius: «mon père», «ma mère», «mes parents». Davant de vocal, sempre <b>mon</b>: «mon oncle», «mon amie».</div>`,
 items:[["le père","el pare","m"],["la mère","la mare","f"],["les parents","els pares","p"],["le papa","el papa","m"],["la maman","la mama","f"],
  ["le fils","el fill","m"],["la fille","la filla","f"],["l'enfant","el fill / la filla; el nen / la nena","e"],["les enfants","els fills","p"],
  ["le frère","el germà","m"],["la sœur","la germana","f"],["les jumeaux","els bessons","p"],["le demi-frère","el germanastre","m"],["la demi-sœur","la germanastra","f"],
  ["le grand-père","l'avi","m"],["la grand-mère","l'àvia","f"],["les grands-parents","els avis","p"],["le papi","l'avi (familiar)","m"],["la mamie","l'àvia (familiar)","f"],
  ["le petit-fils","el nét","m"],["la petite-fille","la néta","f"],["les petits-enfants","els néts","p"],
  ["l'oncle","l'oncle","m"],["la tante","la tia","f"],["le cousin","el cosí","m"],["la cousine","la cosina","f"],["le neveu","el nebot","m"],["la nièce","la neboda","f"],
  ["le mari","el marit","m"],["la femme","la dona / l'esposa","f"],["le beau-père","el sogre / el padrastre","m"],["la belle-mère","la sogra / la madrastra","f"],
  ["le beau-frère","el cunyat","m"],["la belle-sœur","la cunyada","f"],["le parrain","el padrí","m"],["la marraine","la padrina","f"],["le bébé","el nadó","m"]],
 /* parelles masculí ↔ femení: les correccions recorden l'altra forma */
 oposats:[["le père","la mère"],["le papa","la maman"],["le frère","la sœur"],["le fils","la fille"],["le grand-père","la grand-mère"],["le papi","la mamie"],
  ["l'oncle","la tante"],["le cousin","la cousine"],["le neveu","la nièce"],["le mari","la femme"],["le petit-fils","la petite-fille"],["le parrain","la marraine"],
  ["le beau-père","la belle-mère"],["le beau-frère","la belle-sœur"],["le demi-frère","la demi-sœur"],["les jumeaux","les jumelles"]],
 parells:[["le père","la mère"],["le frère","la sœur"],["le fils","la fille"],["le grand-père","la grand-mère"],["l'oncle","la tante"],["le cousin","la cousine"],
  ["le neveu","la nièce"],["le mari","la femme"],["le petit-fils","la petite-fille"],["le parrain","la marraine"],["le beau-père","la belle-mère"],["le demi-frère","la demi-sœur"]],
 frases:[
  ["Le père de mon père, c'est mon ___.","grand-père",["grand-père","oncle","cousin","beau-père"],"El pare del meu pare és el meu avi.","el pare del pare → le grand-père"],
  ["La mère de ma mère, c'est ma ___.","grand-mère",["grand-mère","tante","belle-mère","cousine"],"La mare de la meva mare és la meva àvia.","la mare de la mare → la grand-mère"],
  ["Le frère de mon père, c'est mon ___.","oncle",["oncle","cousin","neveu","grand-père"],"El germà del meu pare és el meu oncle.","el germà del pare o de la mare → l'oncle (i diem mon oncle)"],
  ["La sœur de ma mère, c'est ma ___.","tante",["tante","cousine","nièce","grand-mère"],"La germana de la meva mare és la meva tia.","la germana del pare o de la mare → la tante"],
  ["Le fils de mon oncle, c'est mon ___.","cousin",["cousin","neveu","frère","petit-fils"],"El fill del meu oncle és el meu cosí.","el fill de l'oncle → le cousin"],
  ["La fille de ma tante, c'est ma ___.","cousine",["cousine","nièce","sœur","tante"],"La filla de la meva tia és la meva cosina.","femení: cousin + e → cousine"],
  ["Le fils de ma sœur, c'est mon ___.","neveu",["neveu","cousin","petit-fils","oncle"],"El fill de la meva germana és el meu nebot.","el fill del germà o de la germana → le neveu"],
  ["La fille de mon frère, c'est ma ___.","nièce",["nièce","cousine","tante","petite-fille"],"La filla del meu germà és la meva neboda.","la filla del germà o de la germana → la nièce"],
  ["Les parents de mes parents sont mes ___.","grands-parents",["grands-parents","parents","petits-enfants","oncles"],"Els pares dels meus pares són els meus avis.","plural: les grands-parents (grand també porta -s)"],
  ["Pour mon grand-père, je suis son ___. (un noi)","petit-fils",["petit-fils","fils","neveu","cousin"],"Per al meu avi, sóc el seu nét.","→ le petit-fils"],
  ["Pour ma grand-mère, je suis sa ___. (una noia)","petite-fille",["petite-fille","fille","nièce","cousine"],"Per a la meva àvia, sóc la seva néta.","→ la petite-fille (petit també fa el femení)"],
  ["La mère de mon mari, c'est ma ___.","belle-mère",["belle-mère","grand-mère","tante","mère"],"La mare del meu marit és la meva sogra.","→ la belle-mère"],
  ["C'est ___ sœur. (à moi)","ma",["mon","ma","mes","ta"],"És la meva germana.","sœur és femení → ma"],
  ["Ce sont ___ parents. (à moi)","mes",["mon","ma","mes","tes"],"Són els meus pares.","parents és plural → mes"],
  ["Voici ___ oncle Pierre. (à moi)","mon",["mon","ma","mes","l'"],"Aquí tens el meu oncle Pierre.","oncle és masculí → mon"],
  ["J'___ deux frères et une sœur. (avoir)","ai",["ai","as","a","suis"],"Tinc dos germans i una germana.","avoir: j'ai"],
  ["Je n'ai pas de frères et sœurs. Je suis ___ unique. (una noia)","fille",["fille","fils","sœur","femme"],"No tinc germans. Sóc filla única.","una noia → fille unique; un noi → fils unique"],
  ["Mon frère et ma sœur ont le même âge : ils sont ___.","jumeaux",["jumeaux","cousins","parents","enfants"],"El meu germà i la meva germana tenen la mateixa edat: són bessons.","grup mixt → masculí plural: jumeaux"],
  ["___ de frères et sœurs as-tu ?","Combien",["Combien","Comment","Quel","Qui"],"Quants germans tens?","Combien de… = quants"]]});
