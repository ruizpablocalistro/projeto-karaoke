import { promises as fs } from "fs";
import path from "path";
import { list, put } from "@vercel/blob";
import {
  GALLERY_PHOTOS,
  INSTAGRAM_POSTS,
  SOCIAL_LINKS,
  TESTIMONIALS,
  VIDEOS,
} from "@/data/site-data";
import type { SiteContent, SponsorItem } from "@/types/cms";

const BLOB_CONTENT_KEY = "cloudmusic/site-content.json";
const LOCAL_DATA_PATH = path.join(
  process.cwd(),
  ".cloudmusic-data",
  "site-content.json"
);
const LOCAL_UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

const DEFAULT_SPONSORS: SponsorItem[] = [
  {
    id: "instituto-viver-mais",
    name: "Instituto Viver+",
    builtinId: "instituto-viver-mais",
    accent: "gold",
    active: true,
  },
  {
    id: "longevtech",
    name: "LongevTech",
    builtinId: "longevtech",
    accent: "cyan",
    active: true,
  },
  {
    id: "harmonia-social",
    name: "Harmonia Social",
    builtinId: "harmonia-social",
    accent: "white",
    active: true,
  },
  {
    id: "futuro-ativo",
    name: "Futuro Ativo",
    builtinId: "futuro-ativo",
    accent: "gold",
    active: true,
  },
  {
    id: "vida-em-movimento",
    name: "Vida em Movimento",
    builtinId: "vida-em-movimento",
    accent: "cyan",
    active: true,
  },
  {
    id: "nexus-saude",
    name: "Nexus Saúde",
    builtinId: "nexus-saude",
    accent: "cyan",
    active: true,
  },
  {
    id: "golden-age-group",
    name: "Golden Age Group",
    builtinId: "golden-age-group",
    accent: "gold",
    active: true,
  },
  {
    id: "viva-bem-saude",
    name: "Viva Bem Saúde",
    builtinId: "viva-bem-saude",
    accent: "white",
    active: true,
  },
];

export function getDefaultSiteContent(): SiteContent {
  return {
    updatedAt: new Date().toISOString(),
    socialLinks: {
      websiteUrl: "https://karaokedalongevidade.com.br",
      instagram: SOCIAL_LINKS.instagram,
      instagramHandle: SOCIAL_LINKS.instagramHandle,
      facebook: SOCIAL_LINKS.facebook,
      facebookHandle: SOCIAL_LINKS.facebookHandle,
      whatsappNumber: "5511998422026",
      whatsappMessage:
        "Olá! Vim pelo site do Karaokê da Longevidade e gostaria de saber mais.",
      email: SOCIAL_LINKS.email,
      phoneDisplay: SOCIAL_LINKS.phoneDisplay,
      location: SOCIAL_LINKS.location,
    },
    videos: {
      trailer: {
        url: VIDEOS.trailer.url,
        title: VIDEOS.trailer.title,
        badge: VIDEOS.trailer.badge,
        duration: VIDEOS.trailer.duration,
        description: VIDEOS.trailer.description,
      },
      fullFilm: {
        url: VIDEOS.fullFilm.url,
        title: VIDEOS.fullFilm.title,
        badge: VIDEOS.fullFilm.badge,
        duration: VIDEOS.fullFilm.duration,
        description: VIDEOS.fullFilm.description,
      },
    },
    media: {
      heroBackground: "/images/hero-stage.jpg",
      experienceBanner: "/images/experience-stage.jpg",
      officialLogo: "/images/logo-oficial.jpg",
    },
    sponsors: DEFAULT_SPONSORS,
    gallery: GALLERY_PHOTOS.map((g) => ({ ...g })),
    testimonials: TESTIMONIALS.map((t) => ({ ...t })),
    instagramPosts: INSTAGRAM_POSTS.map((p) => ({ ...p })),
  };
}

export function isBlobConfigured(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim());
}

export function getStorageMode(): "vercel-blob" | "local-fallback" {
  return isBlobConfigured() ? "vercel-blob" : "local-fallback";
}

function mergeWithDefaults(partial: Partial<SiteContent> | null): SiteContent {
  const defaults = getDefaultSiteContent();
  if (!partial || typeof partial !== "object") return defaults;

  return {
    updatedAt: partial.updatedAt || defaults.updatedAt,
    socialLinks: {
      ...defaults.socialLinks,
      ...(partial.socialLinks || {}),
    },
    videos: {
      trailer: {
        ...defaults.videos.trailer,
        ...(partial.videos?.trailer || {}),
      },
      fullFilm: {
        ...defaults.videos.fullFilm,
        ...(partial.videos?.fullFilm || {}),
      },
    },
    media: {
      ...defaults.media,
      ...(partial.media || {}),
    },
    sponsors: Array.isArray(partial.sponsors)
      ? partial.sponsors
      : defaults.sponsors,
    gallery: Array.isArray(partial.gallery)
      ? partial.gallery
      : defaults.gallery,
    testimonials: Array.isArray(partial.testimonials)
      ? partial.testimonials
      : defaults.testimonials,
    instagramPosts: Array.isArray(partial.instagramPosts)
      ? partial.instagramPosts
      : defaults.instagramPosts,
  };
}

export async function getSiteContent(): Promise<SiteContent> {
  if (isBlobConfigured()) {
    try {
      const { blobs } = await list({ prefix: BLOB_CONTENT_KEY, limit: 5 });
      const exact =
        blobs.find((b) => b.pathname === BLOB_CONTENT_KEY) || blobs[0];
      if (exact?.url) {
        const res = await fetch(exact.url, { cache: "no-store" });
        if (res.ok) {
          const parsed = (await res.json()) as Partial<SiteContent>;
          return mergeWithDefaults(parsed);
        }
      }
    } catch (err) {
      console.error("[CloudMusic] Erro ao ler Vercel Blob:", err);
    }
    return getDefaultSiteContent();
  }

  // Fallback local em desenvolvimento (antes de ativar Vercel Blob)
  try {
    const raw = await fs.readFile(LOCAL_DATA_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<SiteContent>;
    return mergeWithDefaults(parsed);
  } catch {
    return getDefaultSiteContent();
  }
}

export async function saveSiteContent(
  input: SiteContent
): Promise<SiteContent> {
  const normalized: SiteContent = mergeWithDefaults({
    ...input,
    updatedAt: new Date().toISOString(),
  });

  if (isBlobConfigured()) {
    await put(BLOB_CONTENT_KEY, JSON.stringify(normalized, null, 2), {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json; charset=utf-8",
    });
    return normalized;
  }

  // Em produção na Vercel sem BLOB_READ_WRITE_TOKEN, orienta claramente
  if (process.env.VERCEL === "1") {
    throw new Error(
      "Vercel Blob ainda não está conectado. Ative o Vercel Blob no painel da Vercel (Storage > Blob) para salvar alterações em produção."
    );
  }

  await fs.mkdir(path.dirname(LOCAL_DATA_PATH), { recursive: true });
  await fs.writeFile(
    LOCAL_DATA_PATH,
    JSON.stringify(normalized, null, 2),
    "utf-8"
  );
  return normalized;
}

const ALLOWED_MIME_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
  "image/svg+xml",
  "image/avif",
  "image/gif",
]);

const MAX_UPLOAD_BYTES = 8 * 1024 * 1024; // 8 MB

function sanitizeFilename(name: string): string {
  const ext = path.extname(name).toLowerCase() || ".png";
  const base = path
    .basename(name, ext)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9-_]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return `${Date.now()}-${base || "imagem"}${ext}`;
}

export async function uploadMediaFile(
  file: File,
  folder = "media"
): Promise<{ url: string; storage: "vercel-blob" | "local-fallback" }> {
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    throw new Error(
      "Formato não suportado. Envie imagens PNG, JPG, WEBP, SVG ou AVIF."
    );
  }

  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error("A imagem excede o limite máximo de 8 MB.");
  }

  const safeFolder = folder.replace(/[^a-z0-9-_]/gi, "") || "media";
  const filename = sanitizeFilename(file.name);

  if (isBlobConfigured()) {
    const blob = await put(`cloudmusic/${safeFolder}/${filename}`, file, {
      access: "public",
      contentType: file.type,
    });
    return { url: blob.url, storage: "vercel-blob" };
  }

  if (process.env.VERCEL === "1") {
    throw new Error(
      "Vercel Blob não configurado. Conecte o storage Blob na Vercel para fazer upload de imagens."
    );
  }

  const targetDir = path.join(LOCAL_UPLOADS_DIR, safeFolder);
  await fs.mkdir(targetDir, { recursive: true });
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(targetDir, filename), buffer);

  return {
    url: `/uploads/${safeFolder}/${filename}`,
    storage: "local-fallback",
  };
}
