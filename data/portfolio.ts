export interface PhotoItem {
  id: string;
  title: string;
  location: string;
  category: string;
  src: string;
  alt: string;
  aspect: "portrait" | "landscape" | "tall";
  isSample: boolean;
}

export interface ServiceCategory {
  id: string;
  name: string;
  summary: string;
  image: string;
  alt: string;
  configurable: boolean;
}

export interface VerifiedReview {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  source: "Google";
}

export const BUSINESS_INFO = {
  name: "Me Photography",
  phoneDisplay: "+91 86085 42111",
  whatsappNumber: "918608542111",
  address: "4th Cross, Nellithope, Anna Nagar, Puducherry, 605005",
  instagramUrl: "https://www.instagram.com/mephotography_official_/",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Me+Photography+4th+Cross+Nellithope+Anna+Nagar+Puducherry+605005",
  logoSrc: "/images/logo.jpg",
};

export const HERO_SLIDES: PhotoItem[] = [
  {
    id: "hero-1",
    title: "Promenade at Golden Hour",
    location: "Pondicherry",
    category: "Couples",
    src: "/images/samples/hero-couple-beach.jpg",
    alt: "Indian couple walking hand-in-hand along Pondicherry Promenade Beach at golden hour (sample)",
    aspect: "landscape",
    isSample: true,
  },
  {
    id: "hero-2",
    title: "Sacred Lamps & Jasmine",
    location: "Puducherry",
    category: "Weddings",
    src: "/images/samples/wedding-ceremony.jpg",
    alt: "South Indian wedding ceremony under brass oil lamps and jasmine garlands (sample)",
    aspect: "landscape",
    isSample: true,
  },
  {
    id: "hero-3",
    title: "Dusk by the Bay",
    location: "Rock Beach, Pondicherry",
    category: "Couples",
    src: "/images/samples/couple-editorial.jpg",
    alt: "Romantic Indian couple portrait at dusk by the sea in Pondicherry (sample)",
    aspect: "portrait",
    isSample: true,
  },
];

export const SELECTED_WORKS: PhotoItem[] = [
  {
    id: "work-1",
    title: "White Town Ochre",
    location: "French Quarter, Pondicherry",
    category: "Outdoor Portrait",
    src: "/images/samples/outdoor-portrait.jpg",
    alt: "Editorial portrait of an Indian woman in ivory silk saree beside an ochre wall in Pondicherry (sample)",
    aspect: "portrait",
    isSample: true,
  },
  {
    id: "work-2",
    title: "Morning Tide",
    location: "Serenity Beach",
    category: "Coastal Couple",
    src: "/images/samples/beach-silhouette.jpg",
    alt: "Wide-angle sunrise silhouette of an Indian couple on wet sand at Serenity Beach (sample)",
    aspect: "landscape",
    isSample: true,
  },
  {
    id: "work-3",
    title: "Temple Gold & Silk",
    location: "Puducherry",
    category: "Bridal",
    src: "/images/samples/bridal-detail.jpg",
    alt: "Close-up editorial bridal portrait with temple gold jewelry and jasmine (sample)",
    aspect: "tall",
    isSample: true,
  },
  {
    id: "work-4",
    title: "Evening Shoreline",
    location: "Promenade Beach",
    category: "Couples",
    src: "/images/samples/couple-editorial.jpg",
    alt: "Moody dusk couple portrait along Pondicherry seafront (sample)",
    aspect: "portrait",
    isSample: true,
  },
];

export const PORTFOLIO_FILMSTRIP: PhotoItem[] = [
  ...SELECTED_WORKS,
  HERO_SLIDES[0],
  HERO_SLIDES[1],
];

// Proposed service categories — configurable until confirmed with Me Photography
export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "weddings",
    name: "Weddings",
    summary: "Full-day documentary and fine-art coverage of ceremonies, rituals, and quiet in-between moments.",
    image: "/images/samples/wedding-ceremony.jpg",
    alt: "South Indian wedding ceremony sample photograph",
    configurable: true,
  },
  {
    id: "couples",
    name: "Couples & Pre-Wedding",
    summary: "Unscripted coastal and heritage-quarter sessions shaped around natural light and movement.",
    image: "/images/samples/hero-couple-beach.jpg",
    alt: "Couple walking on Pondicherry beach sample photograph",
    configurable: true,
  },
  {
    id: "portraits",
    name: "Editorial Portraits",
    summary: "Individual and bridal portraiture crafted with medium-format depth and warm film tonality.",
    image: "/images/samples/outdoor-portrait.jpg",
    alt: "Outdoor portrait in Pondicherry French Quarter sample photograph",
    configurable: true,
  },
  {
    id: "coastal",
    name: "Coastal Sessions",
    summary: "Sunrise and dusk sessions along Serenity Beach, Promenade, and Puducherry shorelines.",
    image: "/images/samples/beach-silhouette.jpg",
    alt: "Sunrise silhouette at Serenity Beach sample photograph",
    configurable: true,
  },
];

// Populate exclusively with genuine, verified Google reviews
export const VERIFIED_GOOGLE_REVIEWS: VerifiedReview[] = [];
