/* ==========================================================================
   CONTENU DU CALENDRIER : c'est le seul fichier à modifier pour les textes.
   - Chaque case a un titre et une liste de "blocs" affichés dans l'ordre.
   - Les photos, vocaux et vidéos se mettent dans le dossier "assets/".
   - Les textes entre [crochets] sont des notes pour toi : remplace-les.

   Types de blocs disponibles :
   { type: "title",   text: "Un sous-titre" }
   { type: "text",    text: "Un paragraphe.\nAvec retour à la ligne." }
   { type: "emoji",   emoji: "💅🏻" }
   { type: "image",   src: "assets/photo.jpg", caption: "Légende", tilt: true }
   { type: "link",    label: "Écouter", url: "https://..." }
   { type: "qr",      url: "https://...", label: "Scanne-moi" }
   { type: "audio",   src: "assets/vocal.mp3", label: "Écoute-moi" }
   { type: "video",   src: "assets/video.mp4", poster: "assets/miniature.jpg" }
   { type: "list",    items: ["Première idée", "Deuxième idée"] }
   { type: "quote",   text: "Une phrase qui te ressemble." }
   { type: "letter",  letter: "C", index: 0 }   // lettre du mot mystère
   { type: "divider" }
   ========================================================================== */

window.CALENDAR = {
  config: {
    title: "Pour la meilleure,",
    subtitle: "Cricri",
    year: 2026,
    mysteryWord: "CERISE",
    signature: "XO",   // petite signature en bas de chaque carte ("" pour l'enlever)
    finalMessage: "Tu as ouvert toutes les cases ! Joyeux Noël !"
  },

  cards: [
    {
      day: 1,
      title: "Lettre d'ouverture",
      blocks: [
        { type: "emoji", emoji: "💌" },
{ type: "quote", text: "Bienvenue dans ton calendrier chou ^^\n\nPendant 24 nuits, une case s'ouvre à minuit. Certaines te feront rire, d'autres pourront te faire un peu rougir, et pas mal cachent de vrais cadeaux. Les règles sont simples : une case par jour, pas de triche, et tu peux relire les cases ouvertes quand tu veux !" },
{ type: "countdown", day: 19, text: "jours avant de se voir" },
{ type: "note", text: "Et sans oublier, un petit Bon de 10€ pour : une boisson chaude, un Dragon mango (avec citronnade évidemment), ou ce qui te fait envie ! C'est le premier jour, ça se fête !" },
      ]
    },
    {
      day: 2,
      title: "Playlist de Noël",
      blocks: [
        { type: "quote", text: "Aujourd'hui je te laisse découvrir une petite playlist de Noël rien que pour toi, profites bien !!" },
        { type: "image",   src: "assets/photo-1.jpg", caption: "", tilt: false },
        {
  type: "playlist",
  side: "Playlist",
  title: "Notre premier Noël",
  subtitle: "Dix titres, un petit mot pour chacun",
  tracks: [
    { title: "Santa Tell Me", artist: "Ariana Grande",
      note: "Elle demande au Père Noël si l'autre sera encore là l'an prochain. Réponse : oui" },
    { title: "Last Christmas", artist: "Wham!",
      note: "Celle qu'on chantera forcément faux" },
    { title: "Sleigh Ride", artist: "The Ronettes",
      note: "Pour notre petite balade" },
    { title: "Holly Jolly Christmas", artist: "Michael Bublé",
      note: "Deux minutes pour chill, pour les jours où tu te lèves du mauvais pied" },
    { title: "A Nonsense Christmas", artist: "Sabrina Carpenter",
      note: "Spécial bêtises de Noël" },
    { title: "It's Beginning to Look a Lot like Christmas", artist: "Michael Bublé",
      note: "On va bientôt se voir !" },
    { title: "santa doesn't know you like i do", artist: "Sabrina Carpenter",
      note: "Le Père Noël a ta liste, moi je connais tout le reste ^^" },
    { title: "All I Want for Christmas Is You", artist: "Mariah Carey",
      note: "Pas besoin d'expliquer celle-là, tout est dans le titre... (Mais franchement la musique m'énerve mdr)" },
    { title: "Carol of the Bells", artist: "Anne Chmelewsky",
      note: "Noël mais ça fait presque peur" },
    { title: "Let It Snow! Let It Snow! Let It Snow!", artist: "Dean Martin", dance: true,
      note: "Celle-là, ça mérite une petite danse !" }
  ]
},
        { type: "link", label: "Écouter la playlist !", url: "https://open.spotify.com/playlist/1QLRb1ANmGxng3HtLIQM3f?si=8414212ebc934a80" },
        { type: "qr", url: "https://open.spotify.com/playlist/1QLRb1ANmGxng3HtLIQM3f?si=8414212ebc934a80", label: "Ou scanne ce code ^^" }
      ]
    },
    {
      day: 3,
      title: "Une petite surprise",
      blocks: [
        { type: "emoji",   emoji: "🎁​" },
        { type: "image",   src: "assets/skullpanda3.png", caption: "(La photo est un exemple, même si je sais que tu adores celle-là eheh)" },
        { type: "quote", text: "Un Bon « SKULLPANDA » : Je t'en offre pas une mais DEUX de ton choix ! On cherche ensemble si tu veux, fais-toi plaisir chou <3" }
      ]
    },
    {
      day: 4,
      title: "Sushis ce soir",
      blocks: [
        { type: "emoji", emoji: "🍣" },
        { type: "quote", text: "Un Bon « Sushis » de 30€ : tu commande ce que tu veux, quand tu veux, je te fais le virement :)" },
        { type: "letter", letter: "E", index: 5 }
      ]
    },
    {
      day: 5,
      title: "Tout à toi",
      blocks: [
        { type: "quote", text: "Aujourd'hui c'est un Bon « Je suis tout à toi sur le jeu de ton choix » : DbD, LoL, Valorant, Rocket ou ce que tu veux" },
        { type: "note",   text: "Et en bonus je t'envoie 10€ en cadeau pour le jeu de ton choix, skin LoL, DbD,... ^^" }
      ]
    },
    {
      day: 6,
      title: "Case spéciale",
      blocks: [
        { type: "emoji", emoji: "👀" },
{ type: "text", text: "Dimanche, le jour idéal pour une case un peu… différente.\n\nJ'ai préparé quelques petites choses rien que pour toi.\n\nLe jeu est simple : choisis une enveloppe, et envoie-moi son numéro ! La suite arrive en mp ^^" },
{
  type: "envelopes",
  hint: "Une seule compte (Tu vas toutes les ouvrir, je le sais)",
  items: [
    { kicker: "Enveloppe n°1", label: "La douce", art: "hearts", color: "rose",
      text: "Option douce. Envoie-moi «\u00a01\u00a0» et un emoji de ton choix. Je te promets que ça vaut le coup" },
    { kicker: "Enveloppe n°2", label: "L'audacieuse", art: "flame", color: "rouge",
      text: "Option audacieuse 👀 Envoie-moi «\u00a02\u00a0», et garde ton téléphone près de toi" },
    { kicker: "Enveloppe n°3", label: "La mystère", art: "moon", color: "beurre",
      text: "Option mystère. Envoie-moi «\u00a03\u00a0». Même moi, je ne sais pas encore ce qu'il y a dedans… enfin, presque" }
  ]
},
{ type: "note", text: "Règle n°1 : ce qui se passe dans cette case reste dans cette case" },
      ]
    },
    {
      day: 7,
      title: "Ce que j'admire (beaucoup) chez toi",
      blocks: [
        {
  type: "envelope",
  kicker: "Pour toi",
  label: "Ce que j'admire chez toi",
  art: "lycoris",
  color: "rouge",
  text: "Cristale,\n\nIl y a des mots que je ne te dis peut-être pas assez.\n\nJ'admire ton écoute. Tu es toujours là pour m'écouter peu importe le sujet, et tu essaie tout le temps de m'apporter quelque chose, même quand c'est difficile. Tu ne le vois peut-être pas assez mais c'est vraiment agréable.\n\nJ'admire ta façon d'être avec moi. Tu oses me confier des choses que tu ne dis à personne, et tu me laisses te confier les miennes. Avec toi, je n'ai pas besoin de faire semblant, je peux vraiment être moi-même.\n\nJ'admire ta personnalité : ta façon de me taquiner, ton rire autant que ton sourire, ta manière de voir le monde, tes goûts et ton originalité, que ce soit la musique, les films, les séries, et même toutes les petites choses que tu aimes. Tu as aussi beaucoup de charme, tu ne t'en rends pas assez compte.\n\nEt j'admire ton authenticité, tu n'as pas besoin de porter de masque pour qu'on s'attache à toi. Je t'assure tu es tellement humaine, et ça fait un bien fou de t'avoir dans ma vie. Je n'ai peut-être pas vu les plus sombre recoin de ton âme, mais même sans les avoir vus, je peux assurément dire que tu mérites d'être aimée, comme personne ne t'a aimée.\n\nUn dernier petit mot, tu n'as pas besoin de douter, je te le dis, tu es excellente pour moi. Je remercie chaque jour l'univers de m'avoir fait croiser ta route. Et comme toi je ne crois pas au hasard, alors j'attends patiemment de voir ce que la suite nous réserve…\n\nJe t'adore chou <3",
  signature: "Matthieu"
},
      ]
    },
    {
      day: 8,
      title: "Ta lettre de Poudlard",
      blocks: [
        { type: "quote", text: "Collège Poudlard, bureau des admissions" },
        {
  type: "hogwarts",
  address: ["Mlle Cristale", "La chambre aux lumières rouges", "Quelque part en France"],
  header: "Collège Poudlard\nBureau des admissions",
  greeting: "Chère Cristale,",
  lines: [
    "Le Choixpeau a été clair, et pour une fois il n'a même pas eu besoin de réfléchir : tu es admise à Gryffondor. Il a précisé « courageuse, têtue et beaucoup trop drôle ». Nous avons décidé que c'était un compliment.",
    "Merci de prendre note du règlement intérieur :",
    { list: [
      "les hiboux ne livrent pas les sushis, inutile d'insister ;",
      "toute partie de DbD après minuit fait perdre 5 points à ta maison (nous savons que tu le feras quand même ^^) ;",
      "le rouge et l'or sont obligatoires : ta garde-robe est déjà conforme."
    ] },
    "Avant ton arrivée, une dernière épreuve t'attend :"
  ],
  riddle: {
    question: "Je suis à gauche sans jamais être de travers,\nje bats sans jamais faire de mal,\net ces temps-ci, il paraît que je suis en feu.\nQui suis-je ?",
    answers: ["cœur", "coeur", "le cœur", "mon cœur", "❤️", "❤", "♥", "❤️‍🔥", "🫀"],
    winTitle: "100 points pour Gryffondor !",
    reward: "Ta récompense : un article de ton choix de la boutique discord\nEt si tu as du mal à te décider, je viens t'aider à faire ton profil !",
    retry: "Le Choixpeau fronce les sourcils… Réessaie."
  },
  signature: "Avec nos salutations magiques,\nLa directrice adjointe\n(et non, ce n'est pas Matthieu qui a écrit cette lettre)"
},
        { type: "letter", letter: "S", index: 4 }
      ]
    },
    {
      day: 9,
      title: "Une histoire pour t'endormir",
      blocks: [
        { type: "quote", text: "Je t'ai préparé une petite histoire spécialement pour toi, pour t'aider à t'endormir, tu peux l'écouter si tu veux :)" },
        { type: "audio", src: "assets/conte_final_feu_mobile.mp3", label: "" },
        { type: "quote", text: "Si tu préfères lire plutôt qu'écouter, voici la transcription : " },
        { type: "title", text: "La lanterne rouge" },
        { type: "text", text: "Au bord d'une forêt sombre, un petit village où la nuit tombait plus tôt qu'ailleurs.\n\nDans ce village vivait une jeune femme qu'on appelait la Gardienne. Chaque soir, quand le ciel devenait violet, elle prenait une lanterne rouge et marchait jusqu'à la lisière du bois. Là, elle allumait une flamme, une seule, et la posait sur une vieille pierre couverte de mousse.\n\nPersonne ne savait vraiment pourquoi. On disait seulement que, tant que la lanterne brillait, les ombres de la forêt restaient à leur place.\n\nLa Gardienne n'avait pas peur de l'obscurité. Elle aimait le silence des arbres, l'odeur de la terre mouillée, le bruit de ses pas sur les feuilles. Elle s'asseyait près de la pierre, enroulée dans sa cape, et elle écoutait la forêt respirer.\n\nUne nuit d'hiver, alors que la neige commençait à tomber, elle entendit quelque chose de nouveau. Pas un loup. Pas le vent. Une voix.\n\n« Ta lumière est magnifique », disait la voix, quelque part entre les arbres.\n\nLa Gardienne leva sa lanterne. Elle ne vit rien. Seulement les troncs noirs, et la neige qui tombait doucement.\n\n« Qui est là ? »\n\n« Quelqu'un qui vit de l'autre côté. Là où les arbres sont si serrés que la lumière n'arrive jamais. Ça fait longtemps que je regarde ta lanterne. Chaque soir, c'est la seule chose que je vois. »\n\nLa voix n'était pas effrayante. Elle était grave, calme, un peu timide.\n\n« Pourquoi tu ne t'approches pas ? »\n\nUn silence. Puis : « Parce que je ne sais pas si tu aimerais ce que tu verrais. »\n\nLa Gardienne ne répondit pas tout de suite. Elle posa la lanterne sur la pierre, s'assit, et dit simplement : « Alors reste là. On peut parler comme ça. »\n\nEt ils parlèrent. Ce soir-là, puis le soir suivant, puis tous les soirs d'après.\n\nIl lui racontait la forêt profonde : les rivières qui coulent sans bruit, les cerfs aux bois couverts de givre, les fleurs pâles qui ne s'ouvrent que la nuit. Elle lui racontait le village, ses journées, les choses qui lui pesaient sur le cœur, et celles qui la faisaient rire.\n\nIl l'écoutait toujours jusqu'au bout. Il ne lui disait jamais ce qu'elle devait faire. Il disait seulement : « Je suis là. »\n\nPeu à peu, la Gardienne se surprit à attendre la nuit. Elle marchait plus vite vers la lisière. Elle restait plus longtemps près de la pierre. Et quand elle rentrait chez elle, tard, les joues froides, elle avait l'impression d'emporter un peu de cette voix avec elle, comme une braise au creux de ses mains.\n\nUne nuit, la neige était si épaisse que tout s'était tu, même la forêt.\n\n« Demain, c'est la nuit la plus longue de l'année, dit la voix. Cette nuit-là, un chemin s'ouvre à travers les arbres. Juste une fois. »\n\nLa Gardienne serra sa cape contre elle.\n\n« Et si je venais ? »\n\n« Tu n'es pas obligée. »\n\n« Je sais. »\n\nElle regarda la flamme. Et l'espace d'un instant, elle crut voir, tout au fond des arbres, deux yeux qui brillaient doucement. Pas des yeux de monstre. Des yeux qui attendaient.\n\nLe lendemain soir, elle alluma la lanterne, comme toujours. Mais cette fois, elle ne la posa pas sur la pierre. Elle la garda dans sa main.\n\nEntre deux grands arbres noirs, un sentier était apparu. Il était étroit, couvert de neige fraîche, et on ne voyait pas où il menait. Tout au bout, très loin, une petite lumière répondait à la sienne.\n\nLa Gardienne respira profondément. Le froid lui piquait le nez. Son cœur battait fort, mais ce n'était pas de la peur. Pas vraiment.\n\nElle fit un pas sur le sentier. Puis un autre.\n\nDerrière elle, le village s'endormait. Devant elle, la forêt retenait son souffle. Et la petite lumière, au bout du chemin, se rapprochait doucement.\n\nCe qu'elle trouva là-bas… c'est à toi de l'imaginer, les yeux fermés.\n\nBonne nuit, bisous" },
      ]
    },
    {
      day: 10,
      title: "Quiz musical",
      blocks: [
        { type: "quote", text: "Dix questions, tu associe les Emojis avec le titre de la musique !" },
        { type: "text", text: "Si tu trouves au moins 7 sons sur les 10, il y a une surprise ^^" },
        {
  type: "quiz",
  threshold: 7,
  win: "Tu connais tes classiques. Ton prix est débloqué :",
  lose: "Presque ! Tu peux retenter ta chance.",
  prize: "Bon XO : un mois de Spotify Premium offert. Sinon si tu préfères, on cherche ensemble pour un « produit dérivé » de ton artiste préféré (merch,etc…)",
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
}
        ]
    },
    {
      day: 11,
      title: "Manucure",
      blocks: [
        { type: "emoji",   emoji: "💅🏻" },
        { type: "quote", text: "Un Bon « Manucure » à activer quand tu veux ! Tu prends rendez-vous, je m'occupe du reste ^^" },
        { type: "note", text: "Petit bonus : si tu n'as pas envie de manucure, ce bon marche aussi pour un petit coffret bien-être de ton choix. Une brosse à cheveux, une crème, un rouge à lèvres, un eye-liner… L'idée, c'est juste que tu prennes soin de toi, en te faisant plaisir." },
      ]
    },
    {
      day: 12,
      title: "Le match des champions",
      blocks: [
        { type: "quote", text: "Trois parties de Rocket en 1 vs 1. À chaque fin de manche, le perdant choisit un numéro de 1 à 3 et se voit un gage aléatoire à faire" },
        { type: "letter", letter: "R", index: 2 }
      ]
    },
    {
      day: 13,
      title: "Ouvre quand…",
      blocks: [
        { type: "quote", text: "Voici 6 lettres qui vont t'accompagner quand tu en auras besoin, je t'adore chou !" },
        {
  type: "envelopes",
  items: [
    { label: "Ouvre quand tu doutes de toi", art: "star", color: "rose",
      text: "Je sais que ta tête est parfois dure avec toi. Alors je te le dis : tu es bien plus forte que tu ne le crois. Tu continues même les jours où c'est compliqué et qu'on te sollicite beaucoup, même si ça te demande beaucoup d'énergie, c'est vraiment admirable. Si tu doutes, emprunte-moi un peu de ma confiance en toi : j'en ai assez pour deux ^^" },
    { label: "Ouvre quand tu as besoin de rire", art: "smile", color: "beurre",
      text: "Tu te souviens quand j'ai découvert avec toi les soundboards de ton serveur, c'était un moment vraiment drôle dans mes souvenirs. Et si ça ne marche pas, imagine-moi juste en train de me faire chase sur Dbd avec mon super niveau évidemment, c'est très rapide du coup mais drôle j'espère MDR. Voilà. Tu souris, ne mens pas :)" },
    { label: "Ouvre quand tu n'arrives pas à dormir", art: "moon", color: "blanc",
      text: "Ferme les yeux et respire calmement, tout va bien. Envoie-moi un message si tu veux : même si je dors, il sera là à mon réveil, et moi aussi. Et si le sommeil ne vient toujours pas, il y a toujours la case 9…" },
    { label: "Ouvre quand je te manque", art: "hearts", color: "rouge",
      text: "Tu me manques aussi, sûrement au même moment. Regarde la lune ce soir, je la regarderai aussi. On a encore tellement de choses à faire tout les deux, pleins de jeux à découvrir ensemble, des voyages, et aussi des moments simple ensemble, promis ça arrive vite !" },
    { label: "Ouvre quand tu es fière de toi", art: "medal", color: "creme",
      text: "Alors moi aussi ! Raconte-moi tout, dans les moindres détails : je veux le vivre avec toi !! Et garde ce moment en tête pour la prochaine fois que tu douteras. C'est la preuve que tu en es capable <3" }
  ]
}
      ]
    },
    {
      day: 14,
      title: "La suite…",
      blocks: [
        { type: "text", text: "On se voit dans cinq jours… Voilà une petite idée de programme, dans les grandes lignes ^^. Rien n'est obligatoire, si on a juste envie de chill, on change tout !" },
{
  type: "program",
  days: [
    { day: "Sam 19", emoji: "🫶🏻", name: "Enfin",
      items: ["On se rencontre en vrai", "Notre premier petit repas ensemble", "Une soirée chill à parler de tout et de rien"] },
    { day: "Dim 20", emoji: "🎬", name: "Cinéma",
      items: ["Grasse matinée évidemment", "Une balade au marché de Noël", "Le ciné du soir ^^"] },
    { day: "Lun 21", emoji: "✨", name: "Rien que nous",
      items: ["Une journée pour faire ce qu'on veux", "Petit tour de la ville et des boutiques", "Un film tranquille, avec une bonne commande évidemment"] },
    { day: "Mar 22", emoji: "📸", name: "Le départ",
      items: ["Plein de souvenirs", "Tu te prépares pour les fêtes", "Tu me manqueras déjà"] }
  ]
},
{ type: "title", text: "Et plus tard…" },
{ type: "list", items: ["Aller à un concert ensemble", "Partir quelque part, juste tous les deux", "Cuisiner un vrai repas ensemble", "Un parc d'attraction (Par exemple Disney…)"] },
      ]
    },
    {
      day: 15,
      title: "Un peu de moi",
      blocks: [
        { type: "quote", text: "Tu te demandes probablement à quoi ressemblent mes journées. Alors voilà : une journée avec moi, du réveil au coucher !" },
{
  type: "stories",
  title: "Une journée avec moi",
  items: [
    { src: "assets/story0.jpeg", time: "6h18", caption: "Le réveil. Oui, c'est pas facile le matin" },
    { src: "assets/story1.jpeg", time: "6h30", caption: "On démarre la journée avec un peu d'énergie quand même" },
    { src: "assets/story2.jpeg", time: "6h45", caption: "Enfin prêt à partir !" },
    { src: "assets/story3.mp4", time: "6h50", caption: "On sort !" },
    { src: "assets/story4.jpeg", time: "6h51", caption: "Il fait pas très chaud" },
    { src: "assets/story5.mp4", time: "7h25", caption: "Arrivé au boulot" },
    { src: "assets/story6.jpeg", time: "7h35", caption: "Mon petit bureau de travail" },
    { src: "assets/story7.jpeg", time: "9h30", caption: "La pause café évidemment" },
    { src: "assets/story8.jpeg", time: "11h30", caption: "Miam Miam" },
    { src: "assets/story9.jpg", time: "17h00", caption: "Fini !" },
    { src: "assets/story10.mp4", time: "17h05", caption: "Direction la maison" },
    { src: "assets/story11.mp4", time: "17h50", caption: "Enfin chez moi" },
    { src: "assets/story12.jpg", time: "18h00", caption: "Je retrouve mon setup, il m'a manqué" },
    { src: "assets/story13.jpeg", time: "18h10", caption: "Mon magnifique pc" },
    { src: "assets/story14.mp4", time: "19h40", caption: "Pour éviter de puer un peu trop" },
    { src: "assets/story15.mp4", time: "23h00", caption: "Dodo !!" },
  ],
  end: "Bon évidemment toutes les journées ne se ressemblent pas, mais ça donne une idée !"
},
      ]
    },
    {
      day: 16,
      title: "Les pronostics",
      blocks: [
        { type: "quote", text: "Huit pronostics légers, sans pression : tu les remplis de ton côté, moi du mien, et on compare plus tard ^^" },
        { type: "list", items: ["Notre premier fou rire, à cause de quoi ?", "Qui fera la première blague nulle ?", "La première chose qu'on mangera ensemble ?", "La première chose qu'on achètera ensemble ?", "La première chanson qu'on écoutera ensemble ?", "Qui aura le plus froid dehors ?", "Le premier film ou la première série qu'on regardera ?", "Qui sera le premier à dire « c'est bizarre de te voir en vrai » ?"] },
        { type: "letter", letter: "C", index: 0 }
      ]
    },
    {
      day: 17,
      title: "Un peu de réconfort",
      blocks: [
        { type: "emoji", emoji: "🧸" },
{ type: "quote", text: "10 € viennent d'arriver pour te réconforter comme tu le souhaites : un chocolat chaud, un masque, une bougie, ce qui te fait du bien.\n\nEt ce soir, on s'appelle. Dans deux jours, on se voit, alors j'ai préparé 22 petites questions pour qu'on en apprenne encore un peu plus sur nous deux avant de se voir. Je ne te dis rien, tu les découvriras en appel, mais fais moi confiance rien de compliqué, pas de pression ^^" },

      ]
    },
    {
      day: 18,
      title: "Soirée chill",
      blocks: [
        { type: "quote", text: "Un Bon « Soirée chill à deux » à activer quand tu veux : film en stream, ou petit jeu tranquille. Avec un petit repas évidemment !" },
        { type: "image",   src: "assets/chillevening.jpg", caption: "", tilt: true }
      ]
    },
    {
      day: 19,
      title: "À ton tour",
      blocks: [
        { type: "emoji", emoji: "🫶🏻" },
        { type: "text", text: "Ça y est. Aujourd'hui, on se voit.\n\nPas de mission compliquée pour cette case : on s'est sûrement déjà envoyé cent messages depuis ce matin, et c'est très bien comme ça.\n\nJe voulais juste te dire, noir sur blanc, que j'ai hâte. Hâte de te voir en vrai, d'entendre ton rire sans le décalage de l'appel, de découvrir toutes les petites choses qu'un écran ne montre pas.\n\nOn a trois jours devant nous. Ils vont passer trop vite, alors on va les remplir : des fous rires, des bêtises, des moments tout doux, et plein de souvenirs." },
        { type: "note", text: "À ton tour, quand tu veux et sans pression : envoie moi une photo et un message !" },
      ]
    },
    {
      day: 20,
      title: "Un ciné, un jour",
      blocks: [
        { type: "quote", text: "Notre première séance de cinéma, dans la même salle, pour de vrai. Tu choisis le film, je m'occupe du pop-corn." },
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
{ type: "letter", letter: "I", index: 3 }
      ]
    },
    {
      day: 21,
      title: "Surprise pour nous deux",
      blocks: [
        { type: "emoji", emoji: "🎉​" },
        { type: "image", src: "assets/portecle.png", caption: "(L'image est un exemple, je n'ai encore rien confirmé)" },
        { type: "quote", text: "Aujourd'hui, la case est pour nous deux !\n\nJe te propose qu'on s'achète des portes-clés : un pour toi, un pour moi. Pour qu'on est un petit truc de l'autre, tous les jours, même quand on est loin.\n\nJ'ai déjà des petites idées !" },
      ]
    },
    {
      day: 22,
      title: "Avant le concert",
      blocks: [
        { type: "text", text: "Demain tu as une grosse journée qui t'attends ! Alors voici une playlist d'Orelsan avec tes titres préférés. Je te laisse aussi la possibilité d'aller écouter ma petite playlist de son qui me font penser à toi <3" },
        { type: "quote", text: "Et sans oublier 15€ pour un petit souvenir là-bas !" },
        { type: "link", label: "Playlist Orelsan", url: "https://open.spotify.com/" },
        { type: "link", label: "Playlist de son pour toi", url: "https://open.spotify.com/playlist/3GS4QT9MM7VGFOVLpbyBUx?si=4fe2f9cb134b4a5d" }
      ]
    },
    {
      day: 23,
      title: "Jour de concert",
      blocks: [
        { type: "quote", text: "Amuse-toi bien !!! Profites un maximum du concert et raconte-moi tout en rentrant !! Je pense fort à toi bisouusssss" }
      ]
    },
    {
      day: 24,
      title: "La dernière case",
      blocks: [
        { type: "quote", text: "C'est la dernière case que tu ouvres aujourd'hui..." },
        { type: "letter", letter: "E", index: 1 }
      ]
    }
  ]
};
