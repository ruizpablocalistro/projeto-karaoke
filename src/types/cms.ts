export type AccentColor = "gold" | "cyan" | "white";

export interface SponsorItem {
  id: string;
  name: string;
  /** URL de imagem enviada no CloudMusic (PNG, SVG, WEBP, JPG) */
  logoUrl?: string;
  /** ID opcional de uma das 8 logos vetoriais pré-cadastradas */
  builtinId?: string;
  /** Site opcional do patrocinador ao clicar na logo */
  websiteUrl?: string;
  accent: AccentColor;
  active: boolean;
}

export interface GalleryPhotoItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  aspect: "portrait" | "landscape" | "square";
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  ageOrContext: string;
  rating: number;
  quote: string;
  image: string;
}

export interface InstagramPostItem {
  id: string;
  image: string;
  caption: string;
  likes: string;
  tag: string;
  url?: string;
}

export interface SocialLinksData {
  websiteUrl: string;
  instagram: string;
  instagramHandle: string;
  facebook: string;
  facebookHandle: string;
  whatsappNumber: string;
  whatsappMessage: string;
  email: string;
  phoneDisplay: string;
  location: string;
}

export interface VideoEntry {
  url: string;
  title: string;
  badge: string;
  duration: string;
  description: string;
}

export interface VideosData {
  trailer: VideoEntry;
  fullFilm: VideoEntry;
}

export interface MediaSettings {
  heroBackground: string;
  experienceBanner: string;
  officialLogo: string;
}

export interface SiteContent {
  updatedAt: string;
  socialLinks: SocialLinksData;
  videos: VideosData;
  media: MediaSettings;
  sponsors: SponsorItem[];
  gallery: GalleryPhotoItem[];
  testimonials: TestimonialItem[];
  instagramPosts: InstagramPostItem[];
}

export function extractYouTubeId(input: string): string {
  const trimmed = (input || "").trim();
  if (!trimmed) return "zM77LzDwxlk";
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  try {
    const url = new URL(trimmed);
    if (url.hostname.includes("youtu.be")) {
      return url.pathname.replace("/", "").slice(0, 11) || "zM77LzDwxlk";
    }
    const v = url.searchParams.get("v");
    if (v) return v.slice(0, 11);
    const segments = url.pathname.split("/").filter(Boolean);
    const embedIdx = segments.findIndex((s) =>
      ["embed", "shorts", "live"].includes(s)
    );
    if (embedIdx !== -1 && segments[embedIdx + 1]) {
      return segments[embedIdx + 1].slice(0, 11);
    }
  } catch {
    // Fallback regex
  }

  const match = trimmed.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
  return match?.[1] || "zM77LzDwxlk";
}

export function buildWhatsAppUrl(number: string, message: string): string {
  const cleanDigits = (number || "5511998422026").replace(/\D/g, "");
  const encoded = encodeURIComponent(
    message ||
      "Olá! Vim pelo site do Karaokê da Longevidade e gostaria de saber mais."
  );
  return `https://wa.me/${cleanDigits}?text=${encoded}`;
}
