# Karaokê da Longevidade — Site Oficial + Painel CloudMusic

Experiência digital interativa desenvolvida em **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **GSAP**, **Embla Carousel**, **Radix UI / Shadcn**, **Lucide Icons** e **Vercel Blob** (para o painel **CloudMusic** sem banco de dados).

## Como rodar localmente

```bash
npm install
npm run dev
```

- Site principal: [http://localhost:3000](http://localhost:3000)
- Painel **CloudMusic**: [http://localhost:3000/cloudmusic](http://localhost:3000/cloudmusic) *(ou `/admin`)*
- Senha padrão local (caso `CLOUDMUSIC_PASSWORD` não esteja definida): `cloudmusic2026`

## Configurar CloudMusic na Vercel (Vercel Blob — Sem Banco de Dados)

1. No painel do seu projeto na **Vercel**, acesse **Storage → Create Database → Blob** e conecte ao projeto (a Vercel cria automaticamente `BLOB_READ_WRITE_TOKEN`).
2. Em **Settings → Environment Variables**, adicione:
   - `CLOUDMUSIC_PASSWORD` = sua senha secreta de acesso ao painel **CloudMusic**.
   - *(Opcional)* `NEXT_PUBLIC_SITE_URL` = domínio oficial do site.
3. Faça um **Redeploy** e acesse `https://seu-dominio/cloudmusic`.

Todas as edições de **Patrocinadores (nome + logo)**, **Depoimentos**, **Galeria**, **Imagens do Site**, **Instagram**, **WhatsApp** e **Vídeos do YouTube** ficam salvas no **Vercel Blob** e atualizam o site em tempo real.
