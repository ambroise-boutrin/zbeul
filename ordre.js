/* ZBEUL : « Dans l'ordre ! » — chacun un chiffre secret de 1 à 10, une réponse dosée selon le thème,
   et le capitaine remet tout le monde dans l'ordre. Jeu coopératif : l'équipe gagne ou perd ensemble.
   Chargé après jeux.js : réutilise sa collecte des réponses secrètes (window.ZX_KIT). */
(function(){
"use strict";
const K=window.ZX_KIT;if(!K)return;
const {collect,btn,row,bump,needPlayers,zxClear}=K;

/* ================= THÈMES =================
   [ce qu'on cherche, ce que vaut 1, ce que vaut 10] */
const OR={
chill:[
["Un cadeau d'anniversaire","la grosse déception","le cadeau de rêve"],
["Un plat à la cantine","immangeable","on en reprend trois fois"],
["Un super-pouvoir","complètement inutile","tu domines le monde"],
["Un animal de compagnie","tu le revends demain","le meilleur ami de ta vie"],
["Un endroit pour partir en vacances","la pire galère","le paradis sur terre"],
["Un truc qui fait peur","même un bébé rigole","tu dors avec la lumière"],
["Un métier","le job dont personne ne veut","le métier de rêve"],
["Un film à regarder un dimanche soir","tu t'endors en 5 minutes","chef-d'œuvre absolu"],
["Une excuse pour être en retard","personne n'y croit","imparable, on te plaint"],
["Une odeur","tu vomis","tu veux la mettre en parfum"],
["Un truc à manger à 3 h du matin","tu le regrettes à vie","le meilleur repas de l'année"],
["Un objet à emporter sur une île déserte","ne sert à rien","te sauve la vie"],
["Une phrase pour draguer","on appelle la sécurité","coup de foudre immédiat"],
["Une célébrité à inviter à dîner","la soirée la plus gênante","le dîner de ta vie"],
["Un bruit","doux comme un câlin","insupportable, tu deviens fou"],
["Un sport","tranquille, même mamie y joue","le plus dangereux du monde"],
["Une boisson","imbuvable","nectar des dieux"],
["Un moyen de transport","le plus lent de la Terre","le plus rapide de la Terre"],
["Un truc qu'on trouve dans un frigo","rien de plus banal","personne ne doit voir ça"],
["Un prénom pour un bébé","pauvre enfant","prénom parfait"],
["Une activité un samedi après-midi","ennui mortel","la meilleure journée possible"],
["Un dessert","tu le donnes au chien","tu tuerais pour la dernière part"],
["Une tenue pour un mariage","tu te fais refouler à l'entrée","la star de la soirée"],
["Un talent caché","vraiment pas impressionnant","tout le monde applaudit"],
["Un truc qu'on fait quand on s'ennuie","complètement normal","franchement inquiétant"],
["Un jeu de société","tu ranges la boîte au bout de 2 minutes","on y joue jusqu'à l'aube"],
["Un objet de la maison","tu pourrais t'en passer","impossible de vivre sans"],
["Une chanson pour danser","tout le monde va s'asseoir","la piste explose"],
["Un repas de Noël","on commande des pizzas","festin de roi"],
["Un mot de la langue française","tout moche","magnifique à prononcer"],
["Une matière à l'école","torture absolue","tu en redemandes"],
["Un personnage de dessin animé","tu ne lui confierais pas ton chat","héros de ton enfance"],
["Une appli sur ton téléphone","tu ne l'as jamais ouverte","tu y passes ta vie"],
["Une ville de France","on ne s'y arrête pas","tu y déménages demain"],
["Un truc que tu peux acheter avec 10 €","arnaque totale","l'affaire du siècle"],
["Un monstre de film d'horreur","ridicule","cauchemars pendant un mois"],
["Une émission de télé","on zappe direct","on ne rate aucun épisode"],
["Une invention","aurait dû rester dans un tiroir","a changé l'humanité"],
["Un fruit ou un légume","tu le recraches","tu en mangerais tous les jours"],
["Un truc à dire en entretien d'embauche","dehors tout de suite","embauché sur le champ"],
["Un lieu pour un premier rendez-vous","il n'y aura pas de deuxième","rendez-vous parfait"],
["Un truc qu'on garde dans son sac","léger comme une plume","pèse une tonne"],
["Un animal","tout mignon","terrifiant"],
["Un animal","minuscule","gigantesque"],
["Une couleur pour repeindre sa chambre","tu ne dormiras plus jamais","pure sérénité"],
["Un sandwich","sec et triste","le meilleur de ta vie"],
["Une façon de se réveiller le matin","la pire journée commence","tu te lèves en chantant"],
["Une tâche ménagère","presque agréable","la corvée ultime"],
["Un pays","il fait un froid glacial","il fait une chaleur infernale"],
["Un objet","léger comme tout","impossible à soulever"],
["Un truc qui coûte cher","un peu cher","hors de prix"],
["Une phrase de prof","rassurante","angoissante"],
["Une soirée","on rentre à 22 h","on en parle encore dans 10 ans"],
["Une odeur de cuisine","on ouvre les fenêtres","l'eau à la bouche"],
["Un truc qu'on fait en vacances","reposant","épuisant"],
["Une star de la musique","personne ne la connaît","connue sur toute la planète"],
["Un truc qui colle","à peine","impossible à enlever"],
["Un objet à offrir à ta belle-mère","elle te déteste à vie","elle t'adopte"],
["Un repas au restaurant","tu pars sans payer","une étoile au guide"],
["Une raison de pleurer","pour pas grand-chose","déchirant"],
["Un dinosaure, un monstre ou une bête","tu le caresses","tu cours"],
["Un loisir","ultra calme","adrénaline pure"],
["Un truc pour faire rire un bébé","il pleure","fou rire"],
["Une boisson chaude","tiède et triste","réconfort absolu"],
["Un plat à partager entre potes","personne n'y touche","plat vide en 3 minutes"],
["Un costume d'Halloween","on ne sait pas ce que tu es","tout le monde veut une photo"],
["Un truc qu'on fait le dimanche","on oublie tout de suite","le moment de la semaine"],
["Un endroit pour dormir","nuit blanche garantie","dodo de bébé"],
["Une qualité chez un ami","sympa mais bon","indispensable"],
["Un défaut chez un coloc","on fait avec","tu déménages"],
["Un truc qui fait du bruit","un murmure","les voisins appellent la police"],
["Un aliment","complètement fade","ça arrache la bouche"],
["Un jeu vidéo","tu t'ennuies","tu y joues toute la nuit"],
["Une boutique","tu n'y entres jamais","tu y laisses ton salaire"],
["Un personnage historique","un héros","un vrai méchant"],
["Une façon de se déplacer en ville","ultra pratique","la galère totale"],
["Un objet pour se défendre contre des zombies","tu meurs en premier","tu survis à tout"],
["Un truc à faire avant 30 ans","pas indispensable","tu dois absolument le faire"],
["Une série","abandonnée après un épisode","regardée trois fois"],
["Un truc que les parents disent","on ne l'entend plus","on le répète à nos enfants"],
["Un job d'été","le pire été de ta vie","tu voudrais y retourner"],
["Une glace","parfum raté","parfum culte"],
["Un truc qu'on trouve au fond d'une piscine","rien de grave","on évacue la piscine"],
["Une marque","personne ne la porte","tout le monde la veut"],
["Un truc qu'on poste sur les réseaux","zéro like","ça devient viral"],
["Un objet trouvé dans le grenier de mamie","à jeter","trésor inestimable"],
["Un nom de groupe de musique","jamais de concert","stade plein"],
["Une recette de pâtes","crime contre l'Italie","digne d'une nonna"],
["Un truc qu'on dit au téléphone","appel normal","on raccroche direct"],
["Un sport à regarder à la télé","on change de chaîne","on hurle devant l'écran"],
["Une vue depuis ta fenêtre","un mur gris","carte postale"],
["Un pouvoir d'un objet magique","bof","l'objet le plus puissant du monde"],
["Une chose à faire pendant une coupure d'électricité","on s'ennuie","meilleure soirée de l'année"],
["Une fête","on y va par politesse","on attend toute l'année"],
["Un truc qui pique","ça chatouille","on hurle"],
["Un mot pour décrire le temps qu'il fait","grand soleil","tempête apocalyptique"],
["Un compliment","presque une insulte","tu fonds en larmes de joie"],
["Une manie bizarre","tout le monde la fait","on t'enferme"],
["Une chose qu'on trouve dans l'espace","rassurante","terrifiante"],
["Une façon de fêter une victoire","discrète","les voisins s'en souviennent"],
["Une bonne résolution","tenue une heure","tenue toute l'année"],
["Un mot que dit un bébé","adorable","très gênant devant la famille"],
["Un endroit pour se cacher à cache-cache","trouvé en 2 secondes","on te cherche encore"],
["Un aliment à mettre sur une pizza","hérésie","garniture parfaite"],
["Un conseil de vie","catastrophique","à graver dans le marbre"],
["Un truc qu'on fait dans les embouteillages","normal","on t'appelle la police"],
["Un talent pour passer à la télé","éliminé direct","gagnant de la saison"]
],
piquant:[
["Une phrase à dire à son ex","tout à fait poli","plus jamais vous ne vous parlez"],
["Un message à envoyer à 2 h du matin","innocent","tu changes de pays le lendemain"],
["Un truc à faire à un premier rendez-vous","parfait","catastrophe totale"],
["Un mensonge à ses parents","tout petit","s'ils l'apprennent, tu es renié"],
["Une recherche dans ton historique","rien à cacher","tu jettes ton téléphone"],
["Un truc qu'on fait en soirée","sage comme une image","on en parle encore dans 10 ans"],
["Une raison de rompre","compréhensible","complètement absurde"],
["Un surnom pour son ou sa chéri·e","mignon","on appelle un psy"],
["Un truc à avouer au groupe","rien de grave","on ne te regarde plus pareil"],
["Un endroit pour s'embrasser","romantique","franchement risqué"],
["Une phrase à dire au patron","tu passes pour un pro","tu es viré sur le champ"],
["Une excuse pour ne pas venir à une soirée","crédible","personne n'est dupe"],
["Une réaction en découvrant que ton crush est en couple","tu restes digne","scène de théâtre"],
["Une chose à faire après avoir trop bu","sage","légendaire"],
["Un truc qu'on fait quand on est seul chez soi","totalement normal","on ne le dit à personne"],
["Un tatouage","discret et classe","tu regrettes toute ta vie"],
["Une photo à mettre en story","propre","ta famille te bloque"],
["Une phrase à dire à la belle-famille","tu deviens le chouchou","plus jamais invité"],
["Un défaut chez un date","acceptable","tu fuis par la fenêtre"],
["Un cadeau pour la Saint-Valentin","romantique","ça sent la rupture"],
["Une raison d'être en garde à vue","malentendu","on t'enferme à vie"],
["Une bêtise d'ado","mignonne","tes parents ne s'en sont jamais remis"],
["Un truc à dire dans un vocal envoyé au mauvais groupe","rien de grave","fin de ta vie sociale"],
["Une boisson à commander au bar","raisonnable","tu finis sur le dancefloor torse nu"],
["Un comportement en boîte de nuit","discret","sorti par la sécurité"],
["Un truc qu'on fait pour séduire","efficace","humiliant"],
["Une rumeur sur quelqu'un","crédible","personne n'y croirait"],
["Un secret de couple","adorable","tu ne le répéteras jamais"],
["Un truc pour se venger d'un ex","mesquin mais drôle","ça finit au tribunal"],
["Une phrase sur une appli de rencontre","match assuré","bloqué direct"],
["Un lendemain de soirée","frais comme un gardon","tu ne te souviens de rien"],
["Une chose à faire nu","banal","très mauvaise idée"],
["Un talent au lit","bof","légendaire"],
["Un truc à faire dans un ascenseur avec un inconnu","normal","il porte plainte"],
["Une confession au confessionnal","péché véniel","le curé démissionne"],
["Un message à ton crush","subtil","déclaration enflammée"],
["Une tenue pour une soirée","sobre","on voit absolument tout"],
["Une phrase à dire en arrivant chez quelqu'un pour la première fois","parfait invité","on ne t'invitera plus"],
["Un truc qu'on fait quand on a le cœur brisé","sain","dramatique"],
["Une raison de se disputer en couple","grave","ridicule"],
["Un truc qu'on ne dit jamais à sa mère","presque rien","elle fait une crise cardiaque"],
["Une manière de quitter une soirée","à la française, discret","tout le monde s'en souvient"],
["Une chose qui s'est passée en vacances entre potes","tranquille","ce qui se passe là-bas reste là-bas"],
["Un mensonge sur un CV","tout petit","tu es grillé dès le premier jour"],
["Un jeu à boire","on boit à peine","on finit aux urgences"],
["Un truc qu'on fait en cachette au boulot","innocent","faute grave"],
["Une phrase à dire à un enterrement","de circonstance","scandale"],
["Un truc à dire pour annuler un date à la dernière minute","honnête","pur ghosting"],
["Un endroit pour une nuit improvisée","confortable","tu dors dans une benne"],
["Un geste romantique","tout simple","dans un film hollywoodien"]
]
};
OR.mix=OR.chill.concat(OR.piquant);

/* ================= STYLES ================= */
const css=`
body[data-game=or]{--ground:#FF6B35;--on-ground:#FFF8EE;--paper:#FFF8EE;--ink:#1E0E3E;--pink:#FF2E7E;--blue:#2B4BFF;--mint:#22DD8E;--violet:#8C5CFF;--muted:#6B5A7E;--shadow:#1E0E3E;
  background-image:repeating-linear-gradient(135deg,rgba(255,255,255,.09) 0 14px,transparent 14px 28px),radial-gradient(circle at 50% -10%,rgba(255,210,63,.6),transparent 55%)}
.tile[data-g=or]{background:#FF6B35;color:#FFF8EE;transform:rotate(-1deg);box-shadow:5px 5px 0 #1E0E3E}
#home .tile[data-g=or]{animation-delay:.77s}
.ortheme{display:flex;flex-direction:column;gap:8px}
.ortheme .q{font-family:var(--display);font-size:clamp(24px,7vw,34px);line-height:1.08;text-wrap:balance;overflow-wrap:anywhere}
.orends{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.orends>div{border:2px solid var(--ink);border-radius:12px;padding:8px 10px;background:var(--paper);color:var(--ink);font-weight:700;font-size:14px;line-height:1.25;min-width:0;overflow-wrap:anywhere}
.orends b{display:block;font-family:var(--display);font-size:22px;line-height:1}
.orends>div:last-child{text-align:right;background:#FFE58A}
.orgrad{height:10px;border-radius:99px;border:2px solid var(--ink);background:linear-gradient(90deg,#22DD8E,#FFD23F,#FF2E7E)}
.orhearts{display:flex;flex-wrap:wrap;gap:4px;align-items:center;justify-content:center}
.orhearts i{width:22px;height:20px;display:inline-block;background:var(--pink);-webkit-mask:var(--hm) center/contain no-repeat;mask:var(--hm) center/contain no-repeat;
  --hm:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 22'%3E%3Cpath d='M12 21.5 1.8 11.6A6 6 0 0 1 12 3.2a6 6 0 0 1 10.2 8.4z'/%3E%3C/svg%3E")}
.orhearts i.off{background:rgba(30,14,62,.18)}
.orhearts i.lost{animation:orLost .7s ease-out both}
@keyframes orLost{0%{transform:scale(1.4);background:var(--pink)}100%{transform:scale(1);background:rgba(30,14,62,.18)}}
.orslots{display:flex;flex-direction:column;gap:6px}
.orslot{display:grid;grid-template-columns:38px 1fr auto;gap:10px;align-items:center;border:3px solid var(--ink);border-radius:14px;background:var(--paper);color:var(--ink);padding:8px 10px;min-height:52px;text-align:left;width:100%;font:inherit}
.orslot.empty{border-style:dashed;opacity:.55}
.orslot .rk{font-family:var(--display);font-size:20px;text-align:center}
.orslot .tx{font-weight:800;font-size:16px;line-height:1.2;overflow-wrap:anywhere;min-width:0}
.orslot .tx small{display:block;font-weight:600;font-size:12px;color:var(--muted)}
.orslot .x{font-size:16px;font-weight:800;color:var(--muted);width:28px;height:28px;display:grid;place-items:center;border:2px solid var(--muted);border-radius:99px}
.orpool{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px}
.orcard{border:3px solid var(--ink);border-radius:14px;background:#fff;color:var(--ink);padding:10px;text-align:left;font:inherit;display:flex;flex-direction:column;gap:4px;box-shadow:3px 3px 0 var(--ink);touch-action:manipulation;min-width:0}
.orcard:active{transform:translate(2px,2px);box-shadow:1px 1px 0 var(--ink)}
.orcard b{font-size:16px;line-height:1.2;overflow-wrap:anywhere}.orcard small{color:var(--muted);font-weight:600;font-size:12px}
.orrev .orslot{animation:orIn .45s cubic-bezier(.2,1.4,.4,1) both}
.orrev .orslot.ok{background:var(--mint)}.orrev .orslot.ko{background:#FFD0DC}
.orrev .num{font-family:var(--display);font-size:22px;min-width:44px;text-align:center;border:2px solid var(--ink);border-radius:10px;padding:2px 6px;background:#fff}
@keyframes orIn{0%{opacity:0;transform:translateY(14px) scale(.96)}100%{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.orrev .orslot,.orhearts i.lost{animation:none}}
@media (min-width:900px){.orpool{grid-template-columns:repeat(3,minmax(0,1fr))}}
`;
document.head.appendChild(Object.assign(document.createElement("style"),{textContent:css}));

/* ================= ÉCRANS ================= */
const html=`
<section id="or-setup" class="scr" hidden>
  <button class="back" type="button" data-go="home">← Menu</button>
  <div class="card">
    <h2>Dans l'ordre !</h2>
    <p class="hint">Chacun reçoit un chiffre secret de 1 à 10 et répond au thème en visant son chiffre. Le capitaine doit remettre toutes les réponses dans l'ordre. Vous gagnez ou perdez tous ensemble.</p>
    <div class="label">Ambiance</div>
    <div class="seg" id="orMode"><button type="button" data-m="chill" aria-pressed="true">Chill</button><button type="button" data-m="piquant">Piquant</button><button type="button" data-m="mix">Mix</button></div>
    <div class="label">Manches</div>
    <div class="seg" id="orRounds"><button type="button" data-n="5" aria-pressed="true">5</button><button type="button" data-n="8">8</button><button type="button" data-n="0">1 par capitaine</button></div>
    <div class="label">Cœurs de l'équipe</div>
    <div class="seg" id="orLives"><button type="button" data-n="10">Cool · 10</button><button type="button" data-n="7" aria-pressed="true">Normal · 7</button><button type="button" data-n="4">Hardcore · 4</button></div>
    <div class="setting"><div><b>Mode gorgées</b><small>Réponse mal rangée : son auteur boit. Ordre parfait : le capitaine distribue 3 gorgées.</small></div><button type="button" class="toggle" id="orDrink" aria-pressed="false" aria-label="Activer le mode gorgées"></button></div>
    <p id="orErr" class="err" hidden></p>
    <button id="orStart" class="btn" type="button">C'est parti</button>
    <details class="rules"><summary class="label" style="cursor:pointer">Les règles en 20 secondes</summary><ol>
      <li>Un capitaine est tiré au sort. Un thème tombe, par exemple « Un cadeau d'anniversaire, de 1 = la grosse déception à 10 = le cadeau de rêve ».</li>
      <li>Tous les autres reçoivent un chiffre secret, chacun le sien, et écrivent une réponse qui vaut ce chiffre.</li>
      <li>Chacun lit (ou joue) sa réponse à voix haute. Interdit de dire son chiffre !</li>
      <li>Le capitaine range les réponses de la plus petite à la plus grande.</li>
      <li>Chaque réponse mal rangée coûte un cœur à l'équipe. Un ordre parfait en rend un. Survivez à toutes les manches pour gagner.</li>
    </ol></details>
  </div>
</section>
<section id="or-play" class="scr" hidden><button class="back" type="button" data-go="or-setup">← Réglages</button><div class="card" id="orBox"></div></section>`;
const foot=document.querySelector(".wrap > .foot");
if(foot)foot.insertAdjacentHTML("beforebegin",html);else document.querySelector(".wrap").insertAdjacentHTML("beforeend",html);
SCREENS.push($("or-setup"),$("or-play"));
{const b=el("button","tile");b.type="button";b.dataset.g="or";b.dataset.go="or-setup";
  b.append(el("span","t","Dans l'ordre !"),el("span","d","Un chiffre secret chacun. Le capitaine range tout le monde."),el("span","m","3+ joueurs · coopératif"));$("tiles").appendChild(b)}

THEMES.or="de 1 à 10, en équipe";TITLES.or=["DANS","L'ORDRE !"];INTROS.or="Chacun son chiffre. Un seul ordre.";
if(typeof GNAMES==="object")GNAMES.or="Dans l'ordre !";
GAMES.or=["Dans l'ordre !",3];
MULTI_GAMES.splice(Math.max(0,MULTI_GAMES.length-1),0,["or","Dans l'ordre !","📱 chiffre secret + réponse"]);
TITLES_DEF.push(["capitaine","Le capitaine en or","classement parfait","classements parfaits"]);
if(!store.get("or_tour_added",false)){if(!tourPick.includes("or")){tourPick=tourPick.concat("or");store.set("tour_games",tourPick)}store.set("or_tour_added",true)}

/* ================= JEU ================= */
const orMode=bindSeg($("orMode"),"or_mode","m"),orRounds=bindSeg($("orRounds"),"or_rounds","n"),orLives=bindSeg($("orLives"),"or_lives","n");
bindToggle($("orDrink"),"or_drink");
let G=null;

function hearts(lost){const w=el("div","orhearts");w.setAttribute("aria-label",`${G.lives} cœur${G.lives>1?"s":""} sur ${G.max}`);
  for(let i=0;i<G.max;i++){const h=el("i");if(i>=G.lives)h.className=(lost&&i<G.lives+lost)?"lost":"off";if(lost&&h.className==="lost")h.style.animationDelay=(.15*(i-G.lives))+"s";w.appendChild(h)}return w}
function themeBlock(withHearts){
  const [q,lo,hi]=G.theme;const w=el("div","ortheme");
  w.append(el("div","label",`Manche ${G.round} / ${G.total} · capitaine ${G.captain}`),el("div","q",q));
  const ends=el("div","orends");const a=el("div"),b=el("div");a.append(el("b",null,"1"),document.createTextNode(lo));b.append(el("b",null,"10"),document.createTextNode(hi));ends.append(a,b);
  w.append(ends,el("div","orgrad"));if(withHearts)w.appendChild(hearts(0));return w}
function nums(k){const out=[];let bag=[];while(out.length<k){if(!bag.length)bag=shuffle([1,2,3,4,5,6,7,8,9,10]);out.push(bag.pop())}return out}

$("orStart").onclick=()=>{if(!needPlayers("orErr",3))return;
  const r=+orRounds();const max=+orLives()||7;
  G={round:0,total:r||names.length,max,lives:max,perfect:0,d:deck(OR[orMode()]||OR.chill),drink:isOn($("orDrink")),first:Math.floor(Math.random()*names.length)};
  show("or-play");
  const go=()=>next();
  if(typeof window.zbWheel==="function"&&names.length>1){
    const segs=names.map((n,i)=>{let ph=null,pr={e:"★"};try{ph=(profiles[n]&&profiles[n].ph)||null}catch(e){}try{pr=prof(n)}catch(e){}return{img:ph||null,text:ph?null:pr.e,label:n}});
    try{window.zbWheel({title:"Qui est capitaine ?",sub:"Le capitaine change à chaque manche",segs,idx:G.first,cta:"C'est parti",hub:"?",onDone:go});return}catch(e){}
  }
  go();
};

function next(){
  G.round++;G.captain=names[(G.first+G.round-1)%names.length];G.theme=G.d();
  G.players=names.filter(n=>n!==G.captain);
  const ns=nums(G.players.length);G.num={};G.players.forEach((n,i)=>G.num[n]=ns[i]);
  const box=$("orBox");box.innerHTML="";bump(box);
  box.append(themeBlock(true),
    el("p","cardtxt",`🎙️ Capitaine : ${G.captain}`),
    el("p","hint",`${G.captain} n'a pas de chiffre : c'est lui ou elle qui rangera. Les ${G.players.length} autres reçoivent chacun un chiffre secret et écrivent une réponse qui vaut ce chiffre.`),
    row(btn("Distribuer les chiffres","",ask),btn("Autre thème","alt",()=>{G.round--;next()})));
}

function ask(){
  const [q,lo,hi]=G.theme;
  collect({box:$("orBox"),players:G.players,minAnswers:2,
    spec:n=>({title:`Dans l'ordre ! · capitaine ${G.captain}`,text:q,big:`${G.num[n]} / 10`,kind:"text",placeholder:"Ta réponse",
      note:`1 = ${lo} · 10 = ${hi}. Écris une réponse qui vaut ${G.num[n]}. Ne dis jamais ton chiffre !`}),
    head:()=>[themeBlock(false)],
    onDone:ans=>{G.ans=ans;order()}});
}

function order(){
  zxClear();
  const ids=Object.keys(G.ans).filter(n=>G.num[n]!=null);
  G.cards=shuffle(ids.map(n=>({n,txt:String(G.ans[n]).trim()||"…",v:G.num[n]})));G.pick=[];
  const box=$("orBox");box.innerHTML="";bump(box);
  box.append(el("div","label","Passe le tel au capitaine"),el("div","big",pn(G.captain)),
    el("p","hint center","Chacun lit sa réponse à voix haute, ou la joue. Le capitaine peut poser des questions, mais personne ne dit son chiffre."),
    btn("C'est moi, je range","",drawOrder));
}
function drawOrder(){
  const box=$("orBox");box.innerHTML="";const [q,lo,hi]=G.theme;
  box.append(themeBlock(false));
  const left=G.cards.filter(c=>!G.pick.includes(c));
  box.appendChild(el("p","hint",left.length?`${G.captain}, touche les réponses dans l'ordre : d'abord la plus proche de 1 (${lo}), en dernier la plus proche de 10 (${hi}). Touche une place pour la libérer.`:"Ton classement est prêt. Sûr de toi ?"));
  const slots=el("div","orslots");
  G.cards.forEach((c,i)=>{const p=G.pick[i];const s=el("button","orslot"+(p?"":" empty"));s.type="button";
    s.appendChild(el("span","rk",String(i+1)));
    if(p){const t=el("span","tx",p.txt);t.appendChild(el("small",null,p.n));s.append(t,el("span","x","✕"));s.setAttribute("aria-label",`Place ${i+1} : ${p.txt}, de ${p.n}. Toucher pour retirer.`);
      s.onclick=()=>{G.pick.splice(i,1);drawOrder()}}
    else{s.append(el("span","tx",i===0?"la plus petite…":i===G.cards.length-1?"…la plus grande":""),el("span"));s.disabled=true}
    slots.appendChild(s)});
  box.appendChild(slots);
  if(left.length){box.appendChild(el("div","label","Réponses à ranger"));const pool=el("div","orpool");
    left.forEach(c=>{const b=el("button","orcard");b.type="button";b.append(el("b",null,c.txt),el("small",null,c.n));b.onclick=()=>{G.pick.push(c);drawOrder()};pool.appendChild(b)});
    box.appendChild(pool)}
  else box.appendChild(btn("Valider l'ordre","mint",reveal));
  if(G.pick.length)box.appendChild(btn("Tout recommencer","alt",()=>{G.pick=[];drawOrder()}));
}

function reveal(){
  const box=$("orBox");box.innerHTML="";bump(box);
  const sorted=G.pick.map(c=>c.v).sort((a,b)=>a-b);
  const res=G.pick.map((c,i)=>({c,ok:c.v===sorted[i]}));
  const errors=res.filter(r=>!r.ok).length;
  const before=G.lives;
  if(!errors){G.perfect++;G.lives=Math.min(G.max,G.lives+1)}else G.lives=Math.max(0,G.lives-errors);
  const lost=Math.max(0,before-G.lives);
  box.append(themeBlock(false));
  const list=el("div","orslots orrev");
  res.forEach((r,i)=>{const s=el("div","orslot "+(r.ok?"ok":"ko"));s.style.animationDelay=(i*.28)+"s";
    s.appendChild(el("span","rk",String(i+1)));const t=el("span","tx",r.c.txt);t.appendChild(el("small",null,r.c.n+(r.ok?"":" · mal rangé")));
    s.append(t,el("span","num",String(r.c.v)));list.appendChild(s)});
  box.appendChild(list);
  const ban=el("div","banner pop");ban.style.background=errors?"#FFD0DC":"var(--mint)";
  ban.append(el("div","label",errors?`${errors} erreur${errors>1?"s":""}`:"Ordre parfait !"),
    el("div","big",errors?`−${lost} cœur${lost>1?"s":""}`:(before<G.max?"+1 cœur":"Sans faute")));
  box.appendChild(ban);
  const h=hearts(lost);box.appendChild(h);
  if(!errors){stat(G.captain,"capitaine");addPts(G.captain,3,"or");confetti(["#FF6B35","#FFD23F","#22DD8E","#FF2E7E","#fff"])}
  if(G.drink){
    const bad=res.filter(r=>!r.ok).map(r=>r.c.n);
    if(bad.length){bad.forEach(n=>stat(n,"gorgees"));box.appendChild(el("p","drink",`${bad.join(", ")} : 1 gorgée chacun, réponse mal rangée.`))}
    else box.appendChild(el("p","drink",`${G.captain} distribue 3 gorgées.`));
  }
  if(G.lives<=0)box.appendChild(btn("Voir le verdict","",()=>end(false)));
  else if(G.round>=G.total)box.appendChild(btn("Voir le verdict","",()=>end(true)));
  else box.appendChild(btn(`Manche suivante · capitaine ${names[(G.first+G.round)%names.length]}`,"",next));
}

function end(won){
  zxClear();const box=$("orBox");box.innerHTML="";bump(box);
  const ban=el("div","banner pop");ban.style.background=won?"var(--mint)":"#FFD0DC";
  ban.append(el("div","label",won?"Fin de partie · l'équipe a gagné":"Fin de partie · plus de cœurs"),
    el("div","big",won?"Victoire !":"Perdu…"),
    el("div","score",won?`${G.lives} cœur${G.lives>1?"s":""} restant${G.lives>1?"s":""} · ${G.perfect} ordre${G.perfect>1?"s":""} parfait${G.perfect>1?"s":""}`:`Tombés à la manche ${G.round} sur ${G.total}`));
  box.appendChild(ban);
  if(won){names.forEach(n=>addPts(n,2,"or"));box.appendChild(el("p","hint center","+2 points au classement de la soirée pour tout le monde."));confetti(["#FFC93C","#FFE14D","#FF3D8B","#fff","#22DD8E"])}
  else box.appendChild(el("p","hint center","Retentez votre chance, avec plus de cœurs si besoin."));
  box.append(row(btn("Rejouer","",()=>$("orStart").click()),btn("Menu","alt",()=>show("home"))));
}
$("or-setup").querySelector(".back").addEventListener("click",()=>{G=null});

/* quitter la partie : on retire les questions en cours sur les téléphones */
const _show=show;
show=function(id){if(id!=="or-play"&&!["remote","pass"].includes(id)&&G)zxClear();_show(id)};

/* lien direct vers les réglages (#or-setup) */
if(location.hash==="#or-setup"&&!document.body.dataset.guest)show("or-setup");
})();
