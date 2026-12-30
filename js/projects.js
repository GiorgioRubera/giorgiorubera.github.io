// Tutti i contenuti del sito stanno qui.
// Per aggiungere un progetto copia un blocco { ... } e cambia i dati.
//   videos: id è il codice del video caricato su Behance; per YouTube scrivi yt:"CODICE". wide:true se è orizzontale.
//   images: file dentro assets/img
//   size: spazio nella griglia. full = tutta la riga, large + small = una riga, half + half = una riga
//   clip: video muto di 5-8 secondi in assets/video (MP4), parte passando sopra la copertina

const n = (prefix, count) => Array.from({ length: count }, (_, i) => `${prefix}-${String(i + 1).padStart(2, "0")}.jpg`);

// Contatti
const LINKS = [
  { label: { it: "Profilo lavorativo", en: "Work profile" }, text: "@rby.visuals", url: "https://www.instagram.com/rby.visuals" },
  { label: { it: "Profilo personale", en: "Personal profile" }, text: "@untappoemezzo", url: "https://www.instagram.com/untappoemezzo" },
  { label: { it: "Scrivimi un'email", en: "Send me an email" }, text: "rbyvisuals@gmail.com", mail: true, subject: { it: "Richiesta di collaborazione", en: "Project enquiry" } },
];

// Worked With: name è la didascalia, img il file in assets/img.
// Finché img è vuoto compare uno spazio libero.
const TEAMS = [
  { name: "APU Udine", img: "logo-apu-udine.png" },
  { name: "Lega Basket", img: "logo-lega-basket.png" },
  { name: "LBA Next Gen", img: "logo-lba-next-gen.png" },
  { name: "Atlas Tournament", img: "logo-atlas-tournament.png" },
  { name: "Reyer School Cup", img: "logo-reyer-school-cup.png" },
  { name: "Youth Elite Basketball", img: "logo-youth-elite-basketball.png" },
  { name: "UEB Cividale", img: "logo-ueb-cividale.png" },
];

// Chi sono: voci a scomparsa, tranne quelle con always: true. intro è il paragrafo iniziale, items sono le voci sotto.
const ABOUT = [
  {
    title: { it: "La mia visione", en: "My Vision" },
    intro: {
      it: "Sono sempre alla ricerca del miglioramento. Ogni esperienza che questo lavoro mi permette di vivere è un mattone in più nel mio bagaglio tecnico: lo costruisco un passo alla volta, per essere versatile e rispondere al meglio a ogni richiesta.",
      en: "I am always looking to improve. Every experience this work gives me is another brick in my technical foundation. I build it one step at a time, so I can be versatile and meet the needs of every project.",
    },
    items: [],
    always: true, // sempre visibile, non a scomparsa
  },
  {
    title: { it: "Competenze personali", en: "Personal Skills" },
    intro: {
      it: "Seguo ogni contenuto dalla ripresa alla consegna. Lavoro soprattutto per i social, dove conta uscire subito: consegno in fretta anche nella confusione di una partita o di un evento, senza rinunciare alla qualità.",
      en: "I take each piece of content from filming to delivery. I work mainly for social media, where timing is everything: I deliver fast even in the chaos of a game or an event, without giving up quality.",
    },
    items: [
      { title: { it: "Video", en: "Videography" }, text: { it: "Riprese a bordo campo, montaggio e motion graphics con Adobe Premiere Pro e After Effects.", en: "Courtside filming, editing and motion graphics with Adobe Premiere Pro and After Effects." } },
      { title: { it: "Foto e grafica", en: "Photography and graphics" }, text: { it: "Foto sportiva, post-produzione e thumbnail con Adobe Lightroom e Photoshop.", en: "Sports photography, post-production and thumbnails with Adobe Lightroom and Photoshop." } },
      { title: { it: "Consegna rapida", en: "Rapid turnaround" }, text: { it: "Contenuti pronti per i social in tempi stretti, anche mentre l'evento è in corso.", en: "Social-ready content on tight deadlines, even while the event is still on." } },
      { title: { it: "Adattabilità", en: "Adaptability" }, text: { it: "Mi muovo tra club, leghe, tornei e singoli atleti, adattando il racconto a chi ho davanti.", en: "I move between clubs, leagues, tournaments and individual athletes, shaping the story around each one." } },
    ],
  },
  {
    title: { it: "La mia formazione", en: "My Education" },
    intro: {
      it: "Ho iniziato durante la pandemia: messi da parte i videogiochi, ho cominciato a sperimentare prima con la grafica e poi con il videomaking. Quando ho capito cosa mi appassionava davvero, ho scelto di approfondire l'ambito sportivo.",
      en: "I started during the pandemic: I put video games aside and began experimenting, first with graphic design and then with videomaking. Once I understood what I really enjoyed, I chose to focus on sport.",
    },
    items: [
      { title: { it: "Laurea triennale in Graphic Design", en: "Bachelor's Degree in Graphic Design" }, text: { it: "Accademia di Belle Arti di Udine (ABA UD). In corso, secondo anno.", en: "Academy of Fine Arts of Udine (ABA UD). In progress, second year." } },
      { title: { it: "Diploma in Costruzioni Aeronautiche", en: "High School Diploma in Aeronautical Construction" }, text: { it: "Istituto tecnico Malignani, Udine.", en: "Malignani Technical Institute, Udine." } },
    ],
  },
];

const PROJECTS = [
  {
    id: "apu-udine", title: "APU Udine", cover: "cover-apu.jpg", size: "full", clip: "",
    kind: { it: "Video per Instagram", en: "Instagram videos" },
    behance: "https://www.behance.net/gallery/258284595/APU-UDINE-INSTAGRAM-VIDEOS",
    videos: [
      "ReLnbA8DLUk", "9R9vUry2jt4", "2EgQ8qrbQEp", "Ei4LTQSPJP7", "2kzYeNUYwYE", "Lj4nrtcN3Cz",
      "M97dITLvzs-", "LVRj85H_tHX", "7tW_V9StrLw", "6awJjC6IBWW", "LyNZDgjktK9", "IMgwrv2psYx",
      "F4hv6d24p7-", "4quEXgp_J5_", "HxXQuZvgXD9", "CFDUKD7Ssbh", "RhEspbv-Qcf", "CLj86cMYzSD",
    ].map(id => ({ id })),
  },
  {
    id: "atleti", title: { it: "Atleti", en: "Athletes" }, cover: "cover-atleti.jpg", size: "large", clip: "",
    kind: { it: "Video, 2024-2026", en: "Videos, 2024-2026" },
    behance: "https://www.behance.net/gallery/239015839/ATHLETES-VIDEO",
    videos: [
      { id: "6qXuavgJ9T5", caption: "Cedi Osman, 2026" },
      { id: "DD_SBCdsR8_", caption: "Pietro Aradori, 2024" },
      { id: "9WWEn3iwFAW", caption: "Riccardo Visconti, 2026" },
      { id: "RE8gCL-yxjZ", caption: "Giacomo Dell'Agnello, 2025" },
      { id: "VcjrJrVZB5c", wide: true, caption: "Davide Pittioni, Matteo Natali, Riccardo Gozo, 2025" },
      { id: "2feZtENEaYp", wide: true, caption: "Leonardo Marangon, 2025" },
      { id: "8VonRSQanPw", caption: "Francesco Ferrari, 2026" },
      { id: "FIIb_RB6Pq3", caption: "Andrea Calzava, 2026" },
      { id: "CshuBKfRo6k", caption: "Alessandro Giannino, Next Gen 2026" },
      { id: "I78zdvQd2Xi", caption: "Igor Stjepanovic, Next Gen 2026" },
      { id: "Bk3AML42H9i", caption: "Francesca Scola, CDA Talmassons 2026" },
      { id: "5eTfxwizB9a", caption: "Yordan Minchev, 2026" },
      { id: "4ZhiFoWad_Z", caption: "Aljami Durham, 2026" },
    ],
  },
  {
    id: "foto", title: { it: "Foto", en: "Photos" }, cover: "cover-foto.jpg", size: "small", clip: "",
    kind: { it: "Basket e volley", en: "Basketball and volleyball" },
    behance: "https://www.behance.net/gallery/258220141/SPORTS-PHOTOS",
    photos: n("foto", 50),
    tall: [1, 3, 4, 6, 7, 10, 12, 14, 16, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50], // numeri delle foto in formato 2:3, le altre sono 4:5
  },
  {
    id: "leonardo-marangon", title: "Leonardo Marangon", cover: "cover-marangon.jpg", size: "small", clip: "",
    kind: { it: "YouTube e personal brand", en: "YouTube and personal brand" },
    intro: {
      it: "Lavoro con Leo dall'inizio del suo percorso sui social. Seguo i contenuti lunghi per YouTube: ogni giorno ragioniamo insieme sulle idee e produco ogni video da zero fino alla pubblicazione.",
      en: "I have worked with Leo since the start of his social media career. I manage his long-form YouTube content: we work on ideas daily and I produce every video from scratch to finish.",
    },
    behance: "https://www.behance.net/gallery/258220147/Leonardo-Marangon-Personal-Brand",
    images: n("marangon", 16),
  },
  {
    id: "ueb-cividale", title: "UEB Gesteco Cividale", cover: "cover-cividale.jpg", size: "large", clip: "",
    kind: { it: "Produzione video, tre stagioni", en: "Video production, three seasons" },
    intro: {
      it: "Per tre stagioni ho gestito la produzione video del club dall'inizio alla fine: idea, riprese e post-produzione. Il centro del lavoro era YouTube, insieme ai contenuti per Instagram e ai video per il palazzetto.",
      en: "For three seasons I managed the club's video production end to end: concept, filming and post-production. YouTube was the main focus, alongside Instagram content and in-game video.",
    },
    behance: "https://www.behance.net/gallery/250996949/UEB-CIVIDALE-INSTAGRAM-VIDEOS",
    videos: [
      { id: "7AXuHrxc984" }, { id: "Dd3Bfk_t9zs" }, { id: "2ed2Fw7T_Z4" },
      { id: "FB-4d8xcB7G", wide: true }, { id: "4DEd9RGmwKS", wide: true },
    ],
  },
  {
    id: "luca-cesana", title: "Luca Cesana", cover: "cover-cesana.jpg", size: "half", clip: "",
    kind: { it: "YouTube e personal brand", en: "YouTube and personal brand" },
    behance: "https://www.behance.net/gallery/251015423/LUCA-CESANA-PERSONAL-BRAND",
    images: n("cesana", 10),
  },
  {
    id: "thumbnail", title: { it: "Thumbnail YouTube", en: "YouTube thumbnails" }, cover: "cover-thumbnail.jpg", size: "half", clip: "",
    kind: { it: "Grafica", en: "Graphic design" },
    behance: "https://www.behance.net/gallery/241586799/YOUTUBE-THUMBMNAILS",
    images: n("thumbnail", 5),
  },
];
