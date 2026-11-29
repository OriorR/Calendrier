/* Blocs prêts à copier dans content.js, dans la liste "blocks" d'une case.
   Copie tout le bloc, de la ligne « { » jusqu'à la ligne « }, » incluse.
   Ce fichier n'est pas lu par le site : c'est juste ta réserve de blocs. */


/* ===== Case 8 : la lettre de Poudlard =====
   Dans la case, elle voit une enveloppe avec un sceau. En la touchant,
   l'enveloppe s'ouvre et la lettre s'affiche en grand.
   L'énigme se résout directement dans la lettre : la bonne réponse affiche la récompense.
   "answers" = toutes les réponses acceptées (majuscules et accents ne comptent pas).
   La grande animation d'ouverture se joue la première fois ; ensuite la lettre s'affiche
   directement. Ajoute  replay: true,  pour la rejouer à chaque fois. */

{
  type: "hogwarts",
  address: ["Mlle Cristale", "La chambre aux guirlandes rouges", "Quelque part en France"],
  header: "Collège Poudlard\nBureau des admissions (cas particuliers)",
  greeting: "Chère Cristale,",
  lines: [
    "Le Choixpeau a été formel, et pour une fois il n'a même pas eu besoin de réfléchir : tu es admise à Gryffondor. Il a précisé « courageuse, têtue et beaucoup trop drôle ». Nous avons décidé que c'était un compliment.",
    "Merci de prendre note du règlement intérieur :",
    { list: [
      "les hiboux ne livrent pas les sushis, inutile d'insister ;",
      "toute partie de Dead by Daylight après minuit fait perdre 5 points à ta maison (nous savons que tu le feras quand même) ;",
      "le rouge et l'or sont obligatoires : ta garde-robe est déjà conforme."
    ] },
    "Avant ton arrivée, une dernière épreuve t'attend :"
  ],
  riddle: {
    question: "Je suis à gauche sans jamais être de travers,\nje bats sans jamais faire de mal,\net ces temps-ci, il paraît que je suis en feu.\nQui suis-je ?",
    answers: ["cœur", "coeur", "le cœur", "mon cœur", "❤️", "❤", "♥", "❤️‍🔥", "🫀"],
    winTitle: "100 points pour Gryffondor !",
    reward: "Ta récompense : une boîte mystère SKULLPANDA, que je t'apporte le 19.\nOn l'ouvre ensemble : ni toi ni moi ne savons laquelle se cache dedans.",
    retry: "Le Choixpeau fronce les sourcils… Réessaie."
  },
  signature: "Avec nos salutations magiques,\nLa directrice adjointe\n(et non, ce n'est pas Matthieu qui a écrit cette lettre)"
},


/* ===== Case 10 : le quiz musical =====
   "answer" = la position de la bonne réponse dans "options", en comptant à partir de 0.
   Les choix sont mélangés à chaque partie. */

{
  type: "quiz",
  threshold: 7,
  win: "Tu connais tes classiques. Ton prix est débloqué :",
  lose: "Presque ! Tu peux retenter ta chance.",
  prize: "Bon XO : un mois de Spotify Premium offert. Si tu l'as déjà, 15 € pour un poster de ton album préféré.",
  questions: [
    { q: "⏳♾️", options: ["Timeless", "After Hours", "Sacrifice", "Less Than Zero"], answer: 0 },
    { q: "🌃💡😵", options: ["Starboy", "Blinding Lights", "The Hills", "Earned It"], answer: 1 },
    { q: "⭐👦", options: ["Save Your Tears", "Die For You", "Starboy", "Sacrifice"], answer: 2 },
    { q: "💧😢🙅", options: ["Call Out My Name", "Often", "In Your Eyes", "Save Your Tears"], answer: 3 },
    { q: "⛰️⛰️", options: ["The Hills", "Starboy", "Out of Time", "Is There Someone Else?"], answer: 0 },
    { q: "⏰❌", options: ["Save Your Tears", "Out of Time", "Less Than Zero", "Heartless"], answer: 1 },
    { q: "🏊", options: ["Friends", "Into It", "Swim", "Slow Down"], answer: 2 },
    { q: "🔥🪵", options: ["Macarena", "Smog", "Silence", "Feu de bois"], answer: 3 },
    { q: "🌍⭕", options: ["La terre est ronde", "Basique", "Tout va bien", "Jour meilleur"], answer: 0 },
    { q: "🌧️", options: ["Tout va bien", "La pluie", "Défaite de famille", "Christophe"], answer: 1 }
  ]
},


/* ===== Case 13 : les enveloppes « Ouvre quand… » =====
   Dans la case, elle voit les enveloppes fermées. En touchant une enveloppe,
   elle s'ouvre et la lettre s'affiche en grand, avec son dessin.
   "art"   : star, smile, moon, hearts, medal, cup, flower ou gift
   "color" : rose, beurre, blanc, rouge ou creme
   "image" : facultatif, une photo dans la lettre (ex. "assets/nous.jpg"), avec "caption" pour la légende.
   La grande animation se joue à la première ouverture de chaque enveloppe ; ensuite
   la lettre s'affiche directement. Ajoute  replay: true,  (à côté de type) pour la rejouer à chaque fois.
   Remplace les [crochets]. */

{
  type: "envelopes",
  items: [
    { label: "Ouvre quand tu doutes de toi", art: "star", color: "rose",
      text: "Je sais que ta tête est parfois dure avec toi. Alors je te le dis pendant que tu lis : tu es bien plus forte que tu ne le crois. Tu continues même les jours où c'est lourd, et ça, c'est du courage. Si tu doutes, emprunte-moi un peu de ma confiance en toi : j'en ai assez pour deux." },
    { label: "Ouvre quand tu as besoin de rire", art: "smile", color: "beurre",
      text: "[Ta meilleure blague, ou un moment drôle entre vous.] Et si ça ne marche pas, imagine-moi en train de [une chose ridicule]. Voilà. Tu souris, ne mens pas." },
    { label: "Ouvre quand tu n'arrives pas à dormir", art: "moon", color: "blanc",
      text: "Ferme les yeux et respire comme si tu soufflais sur un chocolat trop chaud. Envoie-moi un message si tu veux : même si je dors, il sera là à mon réveil, et moi aussi. Et si le sommeil ne vient toujours pas, relis le conte de la case 9." },
    { label: "Ouvre quand je te manque", art: "hearts", color: "rouge",
      text: "Tu me manques aussi, sûrement au même moment. Regarde la lune ce soir : je la regarderai aussi. [Une chose que tu feras avec elle la prochaine fois que vous vous verrez.]" },
    { label: "Ouvre quand tu es fière de toi", art: "medal", color: "creme",
      text: "Alors moi aussi. Raconte-moi tout, dans les moindres détails : je veux le vivre avec toi. Et garde ce moment en tête pour la prochaine fois que tu douteras. C'est la preuve que tu en es capable." }
  ]
},


/* ===== Case 14 : le programme du séjour =====
   Un petit mot, puis les quatre jours en grandes lignes. */

{ type: "text", text: "Dans cinq jours, on se voit. Voilà le programme, dans les grandes lignes. Rien n'est obligatoire : si on a juste envie de rester sous un plaid, on change tout." },
{
  type: "program",
  days: [
    { day: "Sam 19", emoji: "🫶", name: "Enfin",
      items: ["Les retrouvailles, en prenant tout notre temps", "Notre premier repas ensemble (tu te souviens de ton pronostic ?)", "Une soirée tranquille, à se découvrir en vrai"] },
    { day: "Dim 20", emoji: "🎬", name: "Grand écran",
      items: ["Grasse matinée autorisée", "Une balade dans les illuminations de Noël", "Le ciné du soir : ton ticket est dans la case 20"] },
    { day: "Lun 21", emoji: "🎮", name: "Rien que nous",
      items: ["La revanche de Rocket League, côte à côte cette fois", "Des sushis, évidemment", "Un film Harry Potter, avec ta tablette de chocolat"] },
    { day: "Mar 22", emoji: "📸", name: "À très vite",
      items: ["Une dernière balade, et plein de photos", "On compare nos pronostics", "Ton cadeau de Noël, à ne pas ouvrir avant le 25"] }
  ]
},
{ type: "title", text: "Et plus tard…" },
{ type: "list", items: ["Aller à un concert ensemble", "Partir quelque part, juste tous les deux", "Cuisiner un vrai repas à deux", "[Ton idée à toi]"] },


/* ===== Case 19 : le jour J (« À ton tour ») ===== */

{ type: "emoji", emoji: "🫶" },
{ type: "text", text: "Ça y est. Aujourd'hui, on se voit.\n\nPas de mission compliquée pour cette case : on s'est sûrement déjà envoyé cent messages depuis ce matin, et c'est très bien comme ça.\n\nJe voulais juste te dire, noir sur blanc, que j'ai hâte. Hâte de te voir en vrai, d'entendre ton rire sans le décalage de l'appel, de découvrir toutes les petites choses qu'un écran ne montre pas.\n\nOn a quatre jours devant nous. Ils vont passer trop vite, alors on va les remplir : des fous rires, des bêtises, des moments tout doux, et plein de souvenirs." },
{ type: "note", text: "À ton tour, quand tu veux et sans pression : prends une photo de nous deux. N'importe laquelle, même floue, même ratée. Elle a déjà sa place dans la case 24." },


/* ===== Case 20 : le ticket de cinéma ===== */

{ type: "text", text: "Notre première séance de cinéma, dans la même salle, pour de vrai. Tu choisis le film, je m'occupe du pop-corn." },
{
  type: "ticket",
  kicker: "Entrée pour deux",
  title: "Cinéma",
  rows: [
    ["Film", "Celui que tu choisis"],
    ["Séance", "Pendant notre séjour"],
    ["Places", "Côte à côte"],
    ["Pop-corn", "Un grand, à partager"]
  ],
  names: "Cristale & Matthieu",
  number: "N° 1912",
  stub: "Admis à deux",
  note: "Valable une fois, à présenter à ton voisin de siège."
},


/* ===== Case 21 : la manucure, avec la petite note bien-être ===== */

{ type: "text", text: "[Ton texte pour le bon manucure : le virement arrive aujourd'hui, valable jusqu'au 15 janvier.]" },
{ type: "note", text: "Petit bonus : si tu n'as pas envie de manucure, ce bon marche aussi pour un petit coffret bien-être de ton choix. Une brosse à cheveux, une crème, un rouge à lèvres, un eye-liner… L'idée, c'est juste que tu prennes soin de toi, en te faisant plaisir." },


/* ===== Case 1 : le lancement =====
   Une bande-annonce du calendrier (les chiffres défilent à l'ouverture),
   le compte à rebours jusqu'au 19 (il se calcule tout seul), et le cadeau du jour.
   Ajuste les chiffres si ton plan change. "∞" ne défile pas, c'est voulu. */

{ type: "emoji", emoji: "💌" },
{ type: "text", text: "Bienvenue dans ton calendrier, p'tit cœur.\n\nPendant 24 nuits, une case s'ouvre à minuit. Certaines vont te faire rire, d'autres te faire un peu rougir 👀, et pas mal cachent de vrais cadeaux. Les règles sont simples : une case par jour, pas de triche, et tu peux relire les cases ouvertes quand tu veux." },
{
  type: "teaser",
  title: "Ce qui t'attend",
  items: [["24", "cases"], ["11", "cadeaux"], ["1", "énigme"], ["1", "mot mystère"], ["4", "jours ensemble"], ["∞", "bêtises"]],
  footer: "Et quelques surprises que je garde pour moi."
},
{ type: "countdown", day: 19, text: "jours avant de te voir en vrai" },
{ type: "note", text: "Et pour fêter le premier jour, 10 € viennent d'arriver sur ton compte : un chocolat chaud, un latte de Noël, ce qui te fait envie. C'est le premier, ça se fête." },


/* ===== Case 2 : la playlist de Noël =====
   Une pochette de vinyle, un petit mot sous chaque titre.
   "dance: true" met le titre en avant : celui que vous danserez.
   "url" (facultatif) : le lien du titre sur Spotify (Partager > Copier le lien du titre).
   Garde ton bloc image de la photo juste avant ce bloc. */

{
  type: "playlist",
  side: "Face A",
  title: "Notre premier Noël",
  subtitle: "Dix titres, et un petit mot pour chacun",
  tracks: [
    { title: "Santa Tell Me", artist: "Ariana Grande",
      note: "Elle demande au Père Noël si l'autre sera encore là l'an prochain. Réponse : oui." },
    { title: "Last Christmas", artist: "Wham!",
      note: "Celle qu'on chantera forcément faux, ensemble, au moins une fois. C'est la règle." },
    { title: "Sleigh Ride", artist: "The Ronettes",
      note: "Pour notre balade sous les illuminations. Pas de traîneau, mais l'idée est là." },
    { title: "Holly Jolly Christmas", artist: "Michael Bublé",
      note: "Deux minutes de bonne humeur, pour les matins où tu te lèves du mauvais pied." },
    { title: "A Nonsense Christmas", artist: "Sabrina Carpenter",
      note: "Spécial bêtises de Noël. Je sais que tu en as en réserve 👀" },
    { title: "It's Beginning to Look a Lot like Christmas", artist: "Michael Bublé",
      note: "Le compte à rebours a commencé : dans 17 jours, on se voit." },
    { title: "santa doesn't know you like i do", artist: "Sabrina Carpenter",
      note: "Le Père Noël a ta liste. Moi, je connais tout le reste." },
    { title: "All I Want for Christmas Is You", artist: "Mariah Carey",
      note: "Pas besoin d'expliquer celle-là. Tout est dans le titre." },
    { title: "Mistletoe", artist: "Justin Bieber",
      note: "Le gui, c'est une tradition. Je dis ça, je dis rien." },
    { title: "Let It Snow! Let It Snow! Let It Snow!", artist: "Dean Martin", dance: true,
      note: "Celle-là, c'est pour danser. Comme sur la photo, neige ou pas neige." }
  ]
},


/* ===== Case 7 : ce que j'admire chez toi =====
   Ta lettre, tapée ici, s'affiche à la main (écriture manuscrite) dans une enveloppe
   rouge avec un lycoris. Elle s'ouvre comme les enveloppes du 13.
   Remplace la phrase entre [crochets] par un souvenir à toi. */

{
  type: "envelope",
  kicker: "Pour toi",
  label: "Ce que j'admire chez toi",
  art: "lycoris",
  color: "rouge",
  text: "Cristale,\n\nJe voulais t'écrire ce que je ne te dis peut-être pas assez.\n\nJ'admire ta force. Tu me parles de tes journées difficiles, et tu continues quand même. Je ne sais pas si tu te rends compte du courage que ça demande. Moi, je le vois.\n\nJ'admire ta façon d'être avec moi. Tu oses me confier des choses que tu ne dis à personne, et tu me laisses te confier les miennes. Avec toi, je n'ai pas besoin de faire semblant.\n\nEt j'admire ta personnalité : ta façon de me taquiner, ton rire, ta manière d'aimer à fond ce que tu aimes, que ce soit The Weeknd ou Poudlard.\n\n[Une phrase à toi : un souvenir précis, un message qui t'a marqué.]\n\nDans douze jours, je pourrai te le dire en vrai.",
  signature: "Matthieu"
},



/* ===== Case 6 : la case taquine =====
   Trois enveloppes, une seule à choisir. Ce qu'il y a derrière se passe en privé,
   le site reste sage. Change les phrases comme tu veux. */

{ type: "emoji", emoji: "👀" },
{ type: "text", text: "Dimanche. Le jour idéal pour une case un peu… différente.\n\nJ'ai préparé quelques petites choses rien que pour toi. Pas ici : ce calendrier, lui, reste sage.\n\nLe jeu est simple : choisis une enveloppe, et envoie-moi son numéro. La suite arrive sur ton téléphone." },
{
  type: "envelopes",
  hint: "Une seule compte. (Tu vas toutes les ouvrir, je le sais.)",
  items: [
    { kicker: "Enveloppe n°1", label: "La douce", art: "hearts", color: "rose",
      text: "Option douce. Envoie-moi «\u00a01\u00a0» et un emoji de ton choix. Je te promets que ça vaut le coup." },
    { kicker: "Enveloppe n°2", label: "L'audacieuse", art: "flame", color: "rouge",
      text: "Option audacieuse 👀 Envoie-moi «\u00a02\u00a0», et garde ton téléphone près de toi ce soir." },
    { kicker: "Enveloppe n°3", label: "La mystère", art: "moon", color: "beurre",
      text: "Option mystère. Envoie-moi «\u00a03\u00a0». Même moi, je ne sais pas encore ce qu'il y a dedans… enfin, presque." }
  ]
},
{ type: "note", text: "Règle n°1 : ce qui se passe dans la case taquine reste dans la case taquine." },


/* ===== Case 15 : une journée avec moi, en stories =====
   Pas de montage : prends des photos et de petits clips pendant ta journée,
   mets-les dans assets/, et le site les enchaîne comme des stories.
   - photos : à la verticale, moins de 500 Ko ; chaque photo reste 5 secondes ("duration" pour changer) ;
   - clips : 15 secondes maximum, format .mp4, moins de 5 Mo chacun ;
   - "time" : l'heure affichée en haut, "caption" : ta légende en bas ;
   - "fit": "contain" pour une photo à l'horizontale (sinon elle est recadrée).
   Les fichiers exemple-story-… sont des exemples : remplace-les par les tiens. */

{ type: "text", text: "Tu m'as souvent demandé à quoi ressemblaient mes journées. Alors voilà : une journée avec moi, du réveil au coucher." },
{
  type: "stories",
  title: "Une journée avec moi",
  items: [
    { src: "assets/exemple-story-1.jpg", time: "7h12", caption: "Le réveil. Oui, je suis frais le matin." },
    { src: "assets/exemple-story-2.jpg", time: "8h05", caption: "Le trajet. [Ce que tu vois sur la route]" },
    { src: "assets/exemple-story-clip.mp4", time: "10h30", caption: "[Un petit clip du travail]" },
    { src: "assets/exemple-story-3.jpg", time: "12h30", caption: "La pause déjeuner. [Ce que tu manges]" },
    { src: "assets/exemple-story-4.jpg", time: "23h40", caption: "Et la fin de journée : je t'écris." }
  ],
  end: "Dans quatre jours, tu verras tout ça en vrai."
},


/* ===== Case 17 : soirée cocon et les 22 questions ===== */

{ type: "emoji", emoji: "🧸" },
{ type: "text", text: "Ce soir, c'est soirée cocon. 8 € viennent d'arriver pour un petit plaisir douillet : un chocolat chaud, un masque, une bougie, ce qui te fait du bien.\n\nEt ce soir, on s'appelle. Dans deux jours, on se voit, alors j'ai préparé 22 questions pour apprendre à te connaître encore un peu plus avant. Je ne te dis rien : tu les découvriras en direct." },
