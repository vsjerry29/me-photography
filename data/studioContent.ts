export type AlbumCategory = "All" | "Portraits" | "Couples" | "Pre-wedding";

export interface StudioPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: Exclude<AlbumCategory, "All">;
  objectPosition?: string;
  size?: "large" | "wide" | "tall" | "standard";
}

export interface StoryScene {
  id: string;
  label: string;
  caption: string;
  src: string;
  alt: string;
  objectPosition: string;
}

export interface ServiceConcept {
  id: string;
  label: string;
  shootTypeValue: string;
  image: string;
  alt: string;
  objectPosition: string;
}

export interface PondicherryLocation {
  id: string;
  name: string;
  area: string;
  description: string;
  bestLight: string;
  image: string;
  alt: string;
  objectPosition: string;
}

export interface BehindTheLensStep {
  id: string;
  step: string;
  title: string;
  detail: string;
  image: string;
  alt: string;
  filterClass: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const STUDIO_INFO = {
  brand: "Me Photography",
  shortMark: "ME",
  city: "Pondicherry, India",
  phone: "+91 86085 42111",
  whatsappDigits: "918608542111",
  address: "4th Cross, Nellithope, Anna Nagar, Puducherry, 605005",
  instagramUrl: "https://www.instagram.com/mephotography_official_/",
  mapsUrl:
    "https://www.google.com/maps/place/Me+Photography/@11.9330558,79.8088163,18.8z/data=!4m6!3m5!1s0x3a53616a345002b7:0x11df452750a690a8!8m2!3d11.9330017!4d79.8095055!16s%2Fg%2F11yls2m_58?entry=ttu",
  logoSrc: "/images/me-photography/logo.jpg",
  googleRating: {
    score: "5.0",
    count: 4,
    recordedDate: "17 Dec 2026",
  },
  demoDisclaimer: "Private demo. Sample AI photographs.",
};

export const STORY_SCENES: StoryScene[] = [
  {
    id: "story-sea",
    label: "By the sea.",
    caption: "Outdoor couple concept",
    src: "/images/me-photography/coastal-couple.jpg",
    alt: "Candid Indian couple laughing together by the rocky Pondicherry coastline (sample)",
    objectPosition: "50% 40%",
  },
  {
    id: "story-portrait",
    label: "A quiet portrait.",
    caption: "Bridal portrait concept",
    src: "/images/me-photography/bridal-portrait.jpg",
    alt: "Intimate editorial bridal portrait in warm red silk sari and gold jewelry (sample)",
    objectPosition: "50% 35%",
  },
  {
    id: "story-whitetown",
    label: "White Town.",
    caption: "Outdoor editorial concept",
    src: "/images/me-photography/white-town-couple.jpg",
    alt: "Couple walking in a sunlit yellow-walled lane in White Town, Pondicherry (sample)",
    objectPosition: "50% 35%",
  },
];

export const ALBUM_CATEGORIES: AlbumCategory[] = [
  "All",
  "Couples",
  "Pre-wedding",
  "Portraits",
];

export const ALBUM_PHOTOS: StudioPhoto[] = [
  {
    id: "coastal-couple",
    src: "/images/me-photography/coastal-couple.jpg",
    alt: "Candid Indian couple laughing together by the rocky Pondicherry coastline (sample)",
    caption: "Coastal couple",
    category: "Couples",
    objectPosition: "50% 40%",
    size: "large",
  },
  {
    id: "white-town-wide",
    src: "/images/me-photography/white-town-wide.jpg",
    alt: "Wide environmental portrait framed by ochre colonial architecture in White Town (sample)",
    caption: "White Town",
    category: "Pre-wedding",
    objectPosition: "50% 45%",
    size: "wide",
  },
  {
    id: "bridal-portrait",
    src: "/images/me-photography/bridal-portrait.jpg",
    alt: "Intimate editorial bridal portrait in warm red silk sari (sample)",
    caption: "Bridal portrait",
    category: "Portraits",
    objectPosition: "50% 35%",
    size: "tall",
  },
  {
    id: "white-town-couple",
    src: "/images/me-photography/white-town-couple.jpg",
    alt: "Couple walking in sunlit yellow-walled White Town lane (sample)",
    caption: "Heritage lane",
    category: "Pre-wedding",
    objectPosition: "50% 35%",
    size: "standard",
  },
  {
    id: "monochrome-candid",
    src: "/images/me-photography/monochrome-candid.jpg",
    alt: "Black-and-white candid close-up of a laughing couple (sample)",
    caption: "Monochrome",
    category: "Couples",
    objectPosition: "50% 40%",
    size: "standard",
  },
  {
    id: "sunset-silhouette",
    src: "/images/me-photography/sunset-silhouette.jpg",
    alt: "Two backlit silhouettes watching an amber sunset by the sea (sample)",
    caption: "Sunset",
    category: "Couples",
    objectPosition: "50% 50%",
    size: "wide",
  },
  {
    id: "hero-couple-beach",
    src: "/images/samples/hero-couple-beach.jpg",
    alt: "Couple walking hand-in-hand along Promenade Beach at golden hour (sample)",
    caption: "Promenade walk",
    category: "Pre-wedding",
    objectPosition: "50% 40%",
    size: "large",
  },
  {
    id: "outdoor-portrait",
    src: "/images/samples/outdoor-portrait.jpg",
    alt: "Outdoor portrait in ivory silk saree beside ochre wall and bougainvillea (sample)",
    caption: "Ochre & silk",
    category: "Portraits",
    objectPosition: "50% 35%",
    size: "tall",
  },
  {
    id: "couple-editorial",
    src: "/images/samples/couple-editorial.jpg",
    alt: "Moody dusk couple portrait along Pondicherry seafront (sample)",
    caption: "Dusk shoreline",
    category: "Couples",
    objectPosition: "50% 40%",
    size: "standard",
  },
  {
    id: "wedding-ceremony",
    src: "/images/samples/wedding-ceremony.jpg",
    alt: "Intimate South Indian wedding ceremony under brass oil lamps (sample)",
    caption: "Sacred lamps",
    category: "Pre-wedding",
    objectPosition: "50% 40%",
    size: "wide",
  },
];

export const PONDICHERRY_LOCATIONS: PondicherryLocation[] = [
  {
    id: "coastal",
    name: "Coastal",
    area: "Promenade & Serenity Beach",
    description:
      "Open horizon, wet reflective sand, and salt-mist light at sunrise or dusk.",
    bestLight: "5:45 AM – 7:00 AM",
    image: "/images/samples/hero-couple-beach.jpg",
    alt: "Couple walking along Pondicherry Promenade Beach at golden hour (sample)",
    objectPosition: "50% 40%",
  },
  {
    id: "whitetown",
    name: "White Town",
    area: "French Quarter",
    description:
      "Ochre colonial facades, bougainvillea-draped walls, and quiet cobblestone lanes.",
    bestLight: "4:15 PM – 5:45 PM",
    image: "/images/me-photography/white-town-wide.jpg",
    alt: "Wide environmental portrait in Pondicherry White Town (sample)",
    objectPosition: "50% 45%",
  },
  {
    id: "outdoor",
    name: "Outdoor",
    area: "Botanical & Heritage",
    description:
      "Dappled banyan shade, warm courtyard architecture, and intimate natural framing.",
    bestLight: "3:30 PM – 5:15 PM",
    image: "/images/samples/outdoor-portrait.jpg",
    alt: "Outdoor portrait beside ochre wall and bougainvillea (sample)",
    objectPosition: "50% 35%",
  },
];

export const BEHIND_THE_LENS_STEPS: BehindTheLensStep[] = [
  {
    id: "composition",
    step: "01",
    title: "Composition",
    detail: "Framing natural movement and architectural lines before the shutter clicks.",
    image: "/images/samples/couple-editorial.jpg",
    alt: "Composition study of a couple by the sea (sample)",
    filterClass: "grayscale contrast-90",
  },
  {
    id: "lighting",
    step: "02",
    title: "Lighting",
    detail: "Reading directional coastal sun and balancing shadow depth.",
    image: "/images/samples/couple-editorial.jpg",
    alt: "Lighting study of a couple by the sea (sample)",
    filterClass: "saturate-75 contrast-105 brightness-95",
  },
  {
    id: "final-grade",
    step: "03",
    title: "Final Sample",
    detail: "Warm filmic colour grading—illustrative AI sample demonstrating the studio direction.",
    image: "/images/samples/couple-editorial.jpg",
    alt: "Final colour-graded sample photograph (sample)",
    filterClass: "saturate-110 contrast-105",
  },
];

export const SERVICE_CONCEPTS: ServiceConcept[] = [
  {
    id: "couple-shoots",
    label: "Couple shoots",
    shootTypeValue: "Couple shoot",
    image: "/images/me-photography/coastal-couple.jpg",
    alt: "Couple laughing by the Pondicherry coastline (sample)",
    objectPosition: "50% 40%",
  },
  {
    id: "pre-wedding",
    label: "Pre-wedding",
    shootTypeValue: "Pre-wedding",
    image: "/images/me-photography/white-town-couple.jpg",
    alt: "Couple walking in White Town, Pondicherry (sample)",
    objectPosition: "50% 35%",
  },
  {
    id: "portraits",
    label: "Portraits",
    shootTypeValue: "Portraits",
    image: "/images/me-photography/bridal-portrait.jpg",
    alt: "Editorial bridal portrait (sample)",
    objectPosition: "50% 35%",
  },
];

export const SHOOT_TYPE_OPTIONS = [
  "Couple shoot",
  "Pre-wedding",
  "Portraits",
  "Not sure yet",
];

export const PHOTOGRAPHY_STYLES = [
  "Editorial & Candid",
  "Warm Film",
  "Monochrome",
  "Coastal Golden Hour",
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: "How do I enquire or check date availability?",
    answer:
      "Use the enquiry form below to prepare a WhatsApp message with your shoot type, preferred location, and date. Availability is confirmed directly with Me Photography.",
  },
  {
    id: "faq-2",
    question: "Are the photographs on this page real client shoots?",
    answer:
      "No. This is a private design demo—all photographs shown are AI-generated sample imagery illustrating visual direction and colour grading.",
  },
  {
    id: "faq-3",
    question: "Which Pondicherry locations work best?",
    answer:
      "Promenade Beach and Serenity Beach are ideal at sunrise, while White Town and outdoor heritage courtyards offer rich late-afternoon light.",
  },
];
