export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Sobre", href: "#sobre" },
  { label: "Impacto", href: "#impacto" },
  { label: "Experiências", href: "#experiencias" },
  { label: "Filme & Trailer", href: "#cinema" },
  { label: "Galeria", href: "#galeria" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Contato", href: "#contato" },
];

export const VIDEOS = {
  trailer: {
    id: "zM77LzDwxlk",
    url: "https://youtu.be/zM77LzDwxlk",
    title: "Trailer Oficial — Karaokê da Longevidade",
    badge: "TRAILER OFICIAL",
    duration: "01:45",
    description:
      "Um mergulho emocionante nos bastidores, sorrisos e encontros que mostram como o microfone se transforma em ponte entre gerações.",
  },
  fullFilm: {
    id: "-uRUqiVKI2I",
    url: "https://youtu.be/-uRUqiVKI2I",
    title: "Filme Completo — A Música Que Transforma Vidas",
    badge: "FILME COMPLETO",
    duration: "DOCUMENTÁRIO",
    description:
      "Assista à jornada completa do Karaokê da Longevidade: histórias reais de protagonismo, pertencimento, memória afetiva e celebração da vida.",
  },
} as const;

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/karaokedalongevidade",
  instagramHandle: "@karaokedalongevidade",
  facebook: "https://www.facebook.com/karaokedalongevidade",
  facebookHandle: "/karaokedalongevidade",
  whatsapp:
    "https://wa.me/5511998422026?text=Ol%C3%A1!%20Vim%20pelo%20site%20do%20Karaok%C3%AA%20da%20Longevidade%20e%20gostaria%20de%20saber%20mais.",
  email: "contato@karaokedalongevidade.com.br",
  phoneDisplay: "+55 (11) 99842-2026",
  location: "São Paulo, Brasil • Atuação Nacional",
} as const;

export interface PillarCard {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  accent: "gold" | "cyan";
  iconName: "History" | "Compass" | "Target" | "HeartHandshake";
}

export const ABOUT_PILLARS: PillarCard[] = [
  {
    id: "historia",
    eyebrow: "01 • A HISTÓRIA",
    title: "Nascido de um microfone e um desejo de pertencimento",
    description:
      "O Karaokê da Longevidade surgiu ao perceber que, quando uma música começa a tocar, a idade desaparece. O que era um encontro comunitário cresceu e se tornou um movimento cultural de celebração intergeracional.",
    accent: "gold",
    iconName: "History",
  },
  {
    id: "proposito",
    eyebrow: "02 • O PROPÓSITO",
    title: "Dar palco, voz e protagonismo a todas as fases da vida",
    description:
      "Resgatamos memórias afetivas, fortalecemos a autoestima e combatemos o isolamento social através da arte mais democrática do mundo: cantar juntos.",
    accent: "cyan",
    iconName: "Compass",
  },
  {
    id: "missao",
    eyebrow: "03 • A MISSÃO",
    title: "Unir tecnologia, música e desenvolvimento humano",
    description:
      "Criar experiências musicais de alto padrão que estimulam a cognição, a expressão emocional, a criatividade e a saúde mental para uma longevidade ativa e vibrante.",
    accent: "gold",
    iconName: "Target",
  },
  {
    id: "impacto-social",
    eyebrow: "04 • IMPACTO SOCIAL",
    title: "Conexões reais que transformam comunidades inteiras",
    description:
      "Cada edição aproxima avós, filhos, netos, empresas e instituições em uma atmosfera segura, acessível e inesquecível de acolhimento e inclusão.",
    accent: "cyan",
    iconName: "HeartHandshake",
  },
];

export interface ImpactMetric {
  id: string;
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
  detail: string;
  accent: "gold" | "cyan";
}

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: "participantes",
    value: 18500,
    prefix: "+",
    suffix: "",
    label: "Participantes",
    detail: "Pessoas de 18 a 92 anos cantando lado a lado no mesmo palco",
    accent: "gold",
  },
  {
    id: "apresentacoes",
    value: 1420,
    prefix: "+",
    suffix: "",
    label: "Apresentações",
    detail: "Performances inesquecíveis carregadas de emoção e aplausos",
    accent: "cyan",
  },
  {
    id: "experiencias",
    value: 340,
    prefix: "+",
    suffix: "",
    label: "Experiências Realizadas",
    detail: "Edições presenciais, corporativas, culturais e educativas",
    accent: "gold",
  },
  {
    id: "impactadas",
    value: 65000,
    prefix: "+",
    suffix: "",
    label: "Pessoas Impactadas",
    detail: "Famílias, comunidades e organizações transformadas pela música",
    accent: "cyan",
  },
];

export interface ExperienceItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  highlights: string[];
  accent: "gold" | "cyan";
  iconName:
    | "Mic2"
    | "Building2"
    | "Heart"
    | "Music"
    | "GraduationCap"
    | "Users";
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "karaokes-tematicos",
    tag: "ENTRETER & EMOCIONAR",
    title: "Karaokês Temáticos",
    description:
      "Noites espetaculares com cenografia luminosa, repertórios por décadas, clássicos da MPB, samba, pop e sucessos internacionais em clima de festival.",
    highlights: ["Iluminação cênica de show", "Curadoria musical afetiva"],
    accent: "gold",
    iconName: "Mic2",
  },
  {
    id: "eventos-corporativos",
    tag: "CULTURA & BEM-ESTAR",
    title: "Eventos Corporativos",
    description:
      "Integração de equipes, semanas de saúde mental, diversidade etária e convenções empresariais com dinâmicas musicais memoráveis.",
    highlights: ["Engajamento de times", "Programas ESG e diversidade 50+"],
    accent: "cyan",
    iconName: "Building2",
  },
  {
    id: "acoes-sociais",
    tag: "INCLUSÃO REAL",
    title: "Ações Sociais",
    description:
      "Levamos estrutura completa de som, palco e acolhimento para centros de convivência, institutos, praças públicas e instituições parceiras.",
    highlights: ["Acesso gratuito e inclusivo", "Combate à solidão"],
    accent: "gold",
    iconName: "Heart",
  },
  {
    id: "oficinas",
    tag: "DESENVOLVIMENTO",
    title: "Oficinas Musicais",
    description:
      "Encontros guiados de técnica vocal, respiração, expressão corporal, presença de palco e desinibição para despertar a confiança de cada participante.",
    highlights: ["Saúde vocal e memória", "Autoconfiança em cena"],
    accent: "cyan",
    iconName: "Music",
  },
  {
    id: "projetos-educacionais",
    tag: "APRENDIZADO VIVO",
    title: "Projetos Educacionais",
    description:
      "Parcerias com escolas, universidades e centros culturais usando a música como ferramenta pedagógica sobre envelhecimento ativo e respeito.",
    highlights: ["Metodologia participativa", "Diálogo sobre longevidade"],
    accent: "gold",
    iconName: "GraduationCap",
  },
  {
    id: "intergeracionais",
    tag: "GERAÇÕES UNIDAS",
    title: "Experiências Intergeracionais",
    description:
      "Duetos emocionantes entre avós, filhos e netos. Um encontro único onde playlists de ontem e de hoje criam novas memórias em família.",
    highlights: ["Duetos em família", "Pontes entre gerações"],
    accent: "cyan",
    iconName: "Users",
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  aspect: "portrait" | "landscape" | "square";
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "photo-1",
    src: "/images/gallery-1.jpg",
    alt: "Participante cantando emocionada no palco sob iluminação dourada e azul neon",
    caption: "Quando a música toma conta do palco e o sorriso fala mais alto",
    category: "Emoção no Palco",
    aspect: "portrait",
  },
  {
    id: "photo-2",
    src: "/images/gallery-2.jpg",
    alt: "Avô e neta cantando juntos em dueto intergeracional no Karaokê da Longevidade",
    caption: "Duetos que unem décadas e criam memórias eternas em família",
    category: "Intergeracional",
    aspect: "landscape",
  },
  {
    id: "photo-3",
    src: "/images/gallery-3.jpg",
    alt: "Plateia vibrante com jovens e adultos maduros aplaudindo e cantando em coro",
    caption: "Energia contagiante: ninguém canta sozinho na nossa plateia",
    category: "Conexão",
    aspect: "portrait",
  },
  {
    id: "photo-4",
    src: "/images/gallery-4.jpg",
    alt: "Participante elegante cantando em evento corporativo com iluminação cênica",
    caption: "Protagonismo e carisma em cada edição especial e corporativa",
    category: "Show & Palco",
    aspect: "landscape",
  },
  {
    id: "photo-5",
    src: "/images/gallery-5.jpg",
    alt: "Oficina musical inclusiva reunindo participantes diversos com microfones",
    caption: "Inclusão de verdade: um espaço acessível onde todas as vozes brilham",
    category: "Inclusão",
    aspect: "square",
  },
  {
    id: "photo-6",
    src: "/images/gallery-6.jpg",
    alt: "Duas amigas se abraçando emocionadas após apresentação musical",
    caption: "Amizades fortalecidas e abraços que ficam para sempre",
    category: "Pertencimento",
    aspect: "portrait",
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  ageOrContext: string;
  rating: number;
  quote: string;
  image: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "dep-1",
    name: "Dona Helena Vasconcelos",
    role: "Participante desde 2024",
    ageOrContext: "71 anos • São Paulo",
    rating: 5,
    quote:
      "Depois da aposentadoria eu achava que meus dias de frio na barriga tinham acabado. Subir naquele palco iluminado e ouvir dezenas de pessoas cantando comigo devolveu a cor à minha semana.",
    image: "/images/gallery-1.jpg",
  },
  {
    id: "dep-2",
    name: "Carlos Eduardo & Sofia",
    role: "Avô e Neta • Dueto Intergeracional",
    ageOrContext: "74 e 22 anos",
    rating: 5,
    quote:
      "Cantamos um clássico da MPB e depois uma música pop dela. Foi a noite mais emocionante que vivemos juntos. O Karaokê da Longevidade aproxima a família de um jeito mágico.",
    image: "/images/gallery-2.jpg",
  },
  {
    id: "dep-3",
    name: "Dr. Roberto Nogueira",
    role: "Diretor de Pessoas & Cultura",
    ageOrContext: "Evento Corporativo ESG",
    rating: 5,
    quote:
      "Trouxemos o projeto para nossa convenção anual e o resultado superou qualquer palestra. Profissionais de 20 e de 65 anos se conectaram com uma autenticidade rara de se ver.",
    image: "/images/gallery-4.jpg",
  },
  {
    id: "dep-4",
    name: "Marina Tavares",
    role: "Coordenadora de Ação Social",
    ageOrContext: "Instituto Comunitário",
    rating: 5,
    quote:
      "A sensibilidade da equipe é admirável. A estrutura parece um grande festival, mas o cuidado humano faz cada pessoa tímida se sentir a estrela principal da noite.",
    image: "/images/gallery-5.jpg",
  },
  {
    id: "dep-5",
    name: "Sônia & Beatriz",
    role: "Participantes da Comunidade",
    ageOrContext: "66 e 68 anos",
    rating: 5,
    quote:
      "Nos conhecemos na fila para escolher a música e hoje somos inseparáveis. É mais que karaokê — é saúde, terapia coletiva, risada solta e vontade de viver cada minuto.",
    image: "/images/gallery-6.jpg",
  },
];

export interface InstagramPost {
  id: string;
  image: string;
  caption: string;
  likes: string;
  tag: string;
  url?: string;
}

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: "ig-1",
    image: "/images/experience-stage.jpg",
    caption: "Casa cheia, luzes acesas e um coro que arrepia! ✨🎤",
    likes: "1.4 mil",
    tag: "Edição Especial",
  },
  {
    id: "ig-2",
    image: "/images/gallery-1.jpg",
    caption: "A emoção de segurar o microfone e soltar a voz sem medo 💛",
    likes: "982",
    tag: "Palco Aberto",
  },
  {
    id: "ig-3",
    image: "/images/gallery-2.jpg",
    caption: "Quando avô e neta dividem o mesmo refrão: pura magia 🎶💙",
    likes: "2.1 mil",
    tag: "Gerações",
  },
  {
    id: "ig-4",
    image: "/images/gallery-3.jpg",
    caption: "A energia da nossa comunidade é simplesmente única!",
    likes: "1.2 mil",
    tag: "Comunidade",
  },
];
