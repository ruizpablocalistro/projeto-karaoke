# Karaokê da Longevidade — Site Oficial

Experiência digital interativa desenvolvida em **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **GSAP**, **Embla Carousel**, **Radix UI / Shadcn** e **Lucide Icons**.

## Como rodar localmente

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Build de produção e deploy na Vercel

```bash
npm run build
npm run start
```

O projeto está 100% preparado para deploy direto na **Vercel** (App Router, `robots.ts`, `sitemap.ts`, imagens otimizadas e rota de API `/api/contact`).

## Como atualizar ou substituir a Logo Oficial

O componente dedicado `src/components/brand/Logo.tsx` preserva a arte oficial da marca sem recriações e suporta **SVG, PNG, WEBP e JPG**.

Para atualizar futuramente:
1. Coloque o novo arquivo em `public/images/` (ex.: `logo-oficial.svg` ou `logo-oficial.png`).
2. Atualize a constante `OFFICIAL_LOGO_SRC` em `src/components/brand/Logo.tsx`.
