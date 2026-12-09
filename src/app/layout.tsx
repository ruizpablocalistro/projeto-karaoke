import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Sora } from "next/font/google";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import "./globals.css";

/**
 * SISTEMA TIPOGRÁFICO OFICIAL
 * 1. Headlines Principais (Hero, Impacto, Grandes Chamadas): Clash Display (600, 700/800)
 * 2. Títulos Secundários (Seções, Cards, Blocos, Depoimentos): Sora (500, 600, 700)
 * 3. Textos e Conteúdo (Parágrafos, Descrições, Formulários, Rodapé): General Sans (400, 500, 600)
 */
const clashDisplay = localFont({
  src: [
    {
      path: "./fonts/ClashDisplay-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/ClashDisplay-Semibold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/ClashDisplay-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-clash",
  display: "swap",
  preload: true,
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-sora",
  display: "swap",
});

const generalSans = localFont({
  src: [
    {
      path: "./fonts/GeneralSans-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/GeneralSans-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/GeneralSans-Semibold.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-general",
  display: "swap",
  preload: true,
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://karaokedalongevidade.com.br";

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Karaokê da Longevidade | A música que conecta gerações",
    template: "%s | Karaokê da Longevidade",
  },
  description:
    "Experiências que unem entretenimento, desenvolvimento humano, alegria e longevidade ativa. Conheça o movimento cultural que transforma vidas através da música.",
  keywords: [
    "Karaokê da Longevidade",
    "longevidade ativa",
    "música e gerações",
    "eventos intergeracionais",
    "entretenimento 50+",
    "inclusão social",
    "eventos corporativos",
    "oficinas musicais",
    "bem-estar e música",
  ],
  authors: [{ name: "Karaokê da Longevidade" }],
  creator: "Karaokê da Longevidade",
  publisher: "Karaokê da Longevidade",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "Karaokê da Longevidade",
    title:
      "Karaokê da Longevidade — A música que conecta gerações e transforma vidas",
    description:
      "Experiências que unem entretenimento, desenvolvimento humano, alegria e longevidade ativa.",
    images: [
      {
        url: "/images/hero-stage.jpg",
        width: 1200,
        height: 630,
        alt: "Karaokê da Longevidade — Palco iluminado conectando gerações",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Karaokê da Longevidade | A música que conecta gerações",
    description:
      "Experiências que unem entretenimento, desenvolvimento humano, alegria e longevidade ativa.",
    images: ["/images/hero-stage.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Karaokê da Longevidade",
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo-oficial.jpg`,
    sameAs: [
      "https://www.instagram.com/karaokedalongevidade",
      "https://www.facebook.com/karaokedalongevidade",
      "https://youtu.be/zM77LzDwxlk",
      "https://youtu.be/-uRUqiVKI2I",
    ],
    description:
      "Experiências que unem entretenimento, desenvolvimento humano, alegria e longevidade ativa.",
  };

  const themeInitScript = `
    (function() {
      try {
        var t = localStorage.getItem('kl_theme');
        var mode = t === 'light' ? 'light' : 'dark';
        var r = document.documentElement;
        r.classList.remove('dark', 'light');
        r.classList.add(mode);
        r.setAttribute('data-theme', mode);
        r.style.colorScheme = mode;
      } catch (e) {}
    })();
  `;

  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${clashDisplay.variable} ${sora.variable} ${generalSans.variable} dark`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-black font-sans text-white antialiased transition-colors duration-300 selection:bg-[#FFC400]/30">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
