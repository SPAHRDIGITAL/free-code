export type ProfileType = "person" | "haustier" | "erinnerung";

export type ExternalLink = {
  label: string;
  href: string;
};

export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
};

export type Profile = {
  id: string;
  type: ProfileType;
  name: string;
  birth: string;
  subtitle?: string;
  description: string[];
  avatarSrc: string;
  tags?: string[];
  links?: ExternalLink[];
  gallery?: GalleryImage[];
};

const avatar = (seed: string) =>
  `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodeURIComponent(
    `Minimalist studio photograph of a symbolic portrait, no identifiable face, soft shadow, neutral background, modern editorial style, high detail, seed ${seed}`
  )}&image_size=square`;

const photo = (seed: string, subject: string) =>
  `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodeURIComponent(
    `Realistic photograph of ${subject}, natural light, candid moment, shallow depth of field, cinematic color grading, high detail, seed ${seed}`
  )}&image_size=landscape_4_3`;

export const profiles: Profile[] = [
  {
    id: "fraenzi",
    type: "person",
    name: "Fränzi",
    birth: "27. März 1972",
    subtitle: "Aufgewachsen in Bolligen, wohnhaft in Niederwangen (Köniz).",
    description: [
      "Fränzi ist aktiv in einer Reitbeteiligung und geht zweimal in der Woche auf einen Ausritt oder auf den Reitplatz.",
      "Sie pflegt auch ihre niedlichen Nager (Hausratten) und ist immer irgendwie aktiv.",
      "Sportlich nimmt sie seit vielen Jahren ab und zu an Laufveranstaltungen teil, unter anderem am Schweizer Frauenlauf in Bern.",
    ],
    avatarSrc: avatar("fraenzi"),
    tags: ["Reiten", "Laufsport", "Tierpflege"],
    links: [
      {
        label: "Gemeinde Bolligen",
        href: "https://m.bolligen.ch/index.php?apid=7261003&jsr=1",
      },
    ],
    gallery: [
      { id: "fraenzi-1", src: photo("fraenzi-1", "a rider with a horse in a quiet forest trail"), alt: "Reiten" },
      { id: "fraenzi-2", src: photo("fraenzi-2", "a city running event in an old european town center"), alt: "Laufsport" },
    ],
  },
  {
    id: "martin",
    type: "person",
    name: "Martin",
    birth: "21. März 1960",
    subtitle: "Aufgewachsen im Liebefeld, wohnhaft in Niederwangen (Köniz).",
    description: [
      "Martin widmet sich seinen Süsswasseraquarien und geht regelmäßig ins Fitnesscenter.",
      "Neben Sport beschäftigt er sich als Drohnenpilot, mit 3D-Druck respektive mit Laser- und Plotterdruck.",
      "Ende 2025 hat er sich einen kleinen Traum erfüllt und ein Baritonhorn gekauft, das er seither im Selbststudium übt.",
    ],
    avatarSrc: avatar("martin"),
    tags: ["Aquaristik", "Drohnen", "3D-Druck", "Musik"],
    links: [{ label: "Gemeinde Köniz", href: "https://www.koeniz.ch/" }],
    gallery: [
      { id: "martin-1", src: photo("martin-1", "a person practicing a brass instrument at home, warm light"), alt: "Musik" },
      { id: "martin-2", src: photo("martin-2", "a close up of a freshwater aquarium with plants and fish"), alt: "Aquarium" },
    ],
  },
  {
    id: "freya",
    type: "haustier",
    name: "Freya",
    birth: "17. Juli 2024",
    subtitle: 'Katzendame, Rasse "Russisch Blau".',
    description: [
      'Freya ist sehr verspielt und hat ein zartes Wesen. Nobel in ihrem Aussehen mit sehr dickem Fell, das nahezu nicht haart.',
      "Sie ist aufmerksam, klettert auf fast alles und liebt es, versteckt zu sein, um Samir zum Mitspielen aufzufordern.",
    ],
    avatarSrc: photo("freya-avatar", "a russian blue cat portrait, soft daylight, neutral background"),
    tags: ["Verspielt", "Aufmerksam", "Kletterfreudig"],
    gallery: [
      { id: "freya-1", src: photo("freya-1", "a gray cat relaxing on a glass dining table, gentle reflections"), alt: "Relax" },
      { id: "freya-2", src: photo("freya-2", "a gray cat staring attentively, close portrait, soft bokeh"), alt: "Portrait" },
    ],
  },
  {
    id: "samir",
    type: "haustier",
    name: "Samir",
    birth: "06. Mai 2025",
    subtitle: 'Italian Sighthound (Piccolo Levriero Italiano), Zucht "Once Upon", Schweiz.',
    description: [
      "Italian Sighthounds sind kleine Windhunde aus Italien und bekannt für ihre anhängliche, liebevolle Natur und ihre enge Bindung zu Menschen.",
      'Samir liebt es, seine Mitbewohnerin Freya zu necken und ihr nachzurennen. Er ist intelligent, lernfähig und meist schneller als andere Hunde.',
      "Die Nacht verbringt er gerne im Bett und kuschelt sich unter das Duvet, bis ihm zu warm wird.",
    ],
    avatarSrc: photo("samir-avatar", "an italian greyhound dog portrait, soft studio light, neutral background"),
    tags: ["Menschenbezogen", "Schnell", "Verschmust"],
    links: [{ label: "Quelle: italian-sighthound.be", href: "https://spahr.clicksitepages.com/italian-sighthound" }],
    gallery: [
      { id: "samir-1", src: photo("samir-1", "a small italian greyhound curled up among plush toys, cozy mood"), alt: "Ausruhen" },
      { id: "samir-2", src: photo("samir-2", "an italian greyhound looking curious, close portrait, shallow depth of field"), alt: "Portrait" },
    ],
  },
  {
    id: "cinni",
    type: "erinnerung",
    name: "Cinni",
    birth: "15. Oktober 2003",
    subtitle: "† 10. August 2019",
    description: ["Cinni war Teil der ersten Generation unserer Haustiere. Wir behalten sie in sehr guter Erinnerung."],
    avatarSrc: avatar("cinni"),
    tags: ["Erinnerung"],
  },
  {
    id: "merlin",
    type: "erinnerung",
    name: "Merlin",
    birth: "11. Dezember 2008",
    subtitle: "† 08. Januar 2024",
    description: ["Merlin war Teil der ersten Generation unserer Haustiere. Wir behalten ihn in sehr guter Erinnerung."],
    avatarSrc: avatar("merlin"),
    tags: ["Erinnerung"],
  },
  {
    id: "mosquito",
    type: "erinnerung",
    name: "Mosquito",
    birth: "30. Juni 2008",
    subtitle: "† 13. Mai 2025",
    description: ["Mosquito war Teil der ersten Generation unserer Haustiere. Wir behalten ihn in sehr guter Erinnerung."],
    avatarSrc: avatar("mosquito"),
    tags: ["Erinnerung"],
  },
  {
    id: "michelangelo",
    type: "erinnerung",
    name: "Michelangelo",
    birth: "29. April 2006",
    subtitle: "† 18. Mai 2025",
    description: ["Michelangelo war Teil der ersten Generation unserer Haustiere. Wir behalten ihn in sehr guter Erinnerung."],
    avatarSrc: avatar("michelangelo"),
    tags: ["Erinnerung"],
  },
];

export const profileTypes: { id: ProfileType; label: string }[] = [
  { id: "person", label: "Familie" },
  { id: "haustier", label: "Haustiere" },
  { id: "erinnerung", label: "Erinnerung" },
];

