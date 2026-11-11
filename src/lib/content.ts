export const BRAND = {
  name: "APR 360°",
  group: "Capital Group",
  tagline: "Global Vision. Real Value.",
};

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://apr360.pt";

export const NAV_LINKS = [
  { href: "/#servicos", label: "Serviços" },
  { href: "/projetos", label: "Projetos" },
  { href: "/off-market", label: "Off Market" },
  { href: "/#sobre", label: "Sobre" },
  { href: "/#contacto", label: "Contacto" },
];

// Alfama e o Tejo, Dale Cruse, CC BY 4.0 (Wikimedia Commons). Crédito no rodapé.
export const HERO_IMAGE = "/images/site/hero-alfama.jpg";

// Fica null até haver um vídeo próprio (ou de banco) aprovado. Com um URL
// .mp4 aqui, o hero passa a vídeo e a imagem acima serve de poster.
export const HERO_VIDEO: string | null = null;

// Imagem de ambiente até haver um retrato real do André.
// MAAT, Dale Cruse, CC BY 4.0 (Wikimedia Commons). Crédito no rodapé.
export const ABOUT_IMAGE = "/images/site/sobre-maat.jpg";

export type ServiceIcon = "construction" | "brokerage" | "investment" | "capital";

export const SERVICES: {
  icon: ServiceIcon;
  title: string;
  titleEn: string;
  description: string;
}[] = [
  {
    icon: "construction",
    title: "Projetos, Obras e Construção",
    titleEn: "Projects / Works / Construction",
    description: "Do projeto à entrega da obra, com acompanhamento em cada fase.",
  },
  {
    icon: "brokerage",
    title: "Mediação Imobiliária",
    titleEn: "Real Estate Brokerage",
    description: "Compra, venda e arrendamento com um processo claro do início ao fim.",
  },
  {
    icon: "investment",
    title: "Investimento Imobiliário",
    titleEn: "Real Estate Investment",
    description: "Identificação, análise e gestão de oportunidades de investimento.",
  },
  {
    icon: "capital",
    title: "Capital e Financiamento",
    titleEn: "Capital & Financing",
    description: "Estruturação de capital e financiamento para cada operação.",
  },
];


// Fotos com licença que pede atribuição, mostradas no rodapé.
export const PHOTO_CREDITS =
  "Fotos: Dale Cruse e outros autores, CC BY 4.0 e CC BY-SA, via Wikimedia Commons.";

export const CONTACT = {
  email: "geral@apr360.pt",
  phone: "+351 91 234 56 78",
  phoneHref: "tel:+351912345678",
  // Só dígitos, com indicativo, para o link wa.me.
  whatsapp: "351912345678",
};

// Áreas que o formulário de contacto oferece. O valor segue no email para o
// André saber logo de que negócio é o pedido.
export const CONTACT_AREAS = [
  "Projetos e Obras",
  "Mediação",
  "Investimento",
  "Capital e Financiamento",
  "Outro assunto",
] as const;

export type ProjectPhoto = { src: string; caption?: string };

export type Project = {
  slug: string;
  title: string;
  area: string;
  location: string;
  year: string;
  summary: string;
  cover: string;
  // 1 ou 2 fotos que intercalam por baixo da capa.
  gallery: ProjectPhoto[];
};

const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=1600&auto=format&fit=crop`;

// Casos e fotos de exemplo, a substituir pelas obras reais do André. As fotos
// em /images/projetos vêm da Wikimedia Commons (licenças CC) e não podem ir
// para produção sem atribuição.
export const PROJECTS: Project[] = [
  {
    slug: "moradia-contemporanea",
    title: "Moradia contemporânea",
    area: "Projetos e Obras",
    location: "Lisboa",
    year: "2025",
    summary: "Construção de raiz de moradia unifamiliar com piscina, do licenciamento à entrega de chaves.",
    cover: unsplash("1613977257592-4871e5fcd7c4"),
    gallery: [
      { src: unsplash("1644221150167-fb4fafa7f411"), caption: "Antes · fase de estrutura" },
      { src: "/images/projetos/obra-estrutura.jpg", caption: "Acompanhamento de obra" },
    ],
  },
  {
    slug: "residencia-t5",
    title: "Residência T5",
    area: "Mediação",
    location: "Cascais",
    year: "2025",
    summary: "Venda de moradia de gama alta com acompanhamento do processo até à escritura.",
    cover: unsplash("1757359056339-22968344cce6"),
    gallery: [
      { src: "/images/projetos/cozinha.jpg", caption: "Interiores" },
      { src: unsplash("1741156386380-0236c72eb6f9"), caption: "Entrega de chaves" },
    ],
  },
  {
    slug: "edificio-de-escritorios",
    title: "Edifício de escritórios",
    area: "Investimento",
    location: "Porto",
    year: "2024",
    summary: "Aquisição, reabilitação e colocação no mercado de arrendamento de um edifício de serviços.",
    cover: unsplash("1759193529611-40ef867726fd"),
    gallery: [{ src: "/images/projetos/fachada-branca.jpg", caption: "Fachada reabilitada" }],
  },
  {
    slug: "carteira-urbana",
    title: "Carteira urbana",
    area: "Capital e Financiamento",
    location: "Lisboa",
    year: "2024",
    summary: "Estruturação de financiamento para a compra de uma carteira de frações em centro urbano.",
    cover: unsplash("1771450092348-5f33e2cc2963"),
    gallery: [{ src: "/images/projetos/fachada-vidro.jpg" }],
  },
];

export type OffMarketKind = "Prédio" | "Terreno" | "Projeto" | "Moradia";

export type OffMarketItem = {
  slug: string;
  // Nome de código: nunca a morada.
  name: string;
  kind: OffMarketKind;
  zone: string;
  facts: string[];
  status: string;
  // "Sob consulta" salvo quando o proprietário autoriza o preço.
  price: string;
  summary: string;
  cover: string;
};

// Oportunidades de exemplo, a substituir pelas reais do André. A montra não
// tem base de dados e só muda quando houver novidade, por isso fica curta.
export const OFF_MARKET: OffMarketItem[] = [
  {
    slug: "edificio-tejo",
    name: "Edifício Tejo",
    kind: "Prédio",
    zone: "Lisboa, eixo central",
    facts: ["1.200 m²", "8 frações"],
    status: "Devoluto",
    price: "Sob consulta",
    summary: "Prédio de rendimento para reabilitação integral, com projeto de arquitetura em estudo.",
    cover: unsplash("1759193529611-40ef867726fd"),
  },
  {
    slug: "edificio-alameda",
    name: "Edifício Alameda",
    kind: "Projeto",
    zone: "Lisboa, Avenidas Novas",
    facts: ["24 frações", "T1 a T3"],
    status: "Em construção",
    price: "Sob consulta",
    summary: "Empreendimento em obra com frações ainda por comercializar, em bloco ou à unidade.",
    cover: unsplash("1644221150167-fb4fafa7f411"),
  },
  {
    slug: "projeto-atlantico",
    name: "Projeto Atlântico",
    kind: "Projeto",
    zone: "Cascais",
    facts: ["T3 a T5", "6 moradias"],
    status: "Licenciado",
    price: "Sob consulta",
    summary: "Projeto licenciado pronto a construir, a poucos minutos da linha de costa.",
    cover: unsplash("1613977257592-4871e5fcd7c4"),
  },
  {
    slug: "residencia-estoril",
    name: "Residência Estoril",
    kind: "Moradia",
    zone: "Estoril",
    facts: ["T5", "650 m²"],
    status: "Pronta a habitar",
    price: "Sob consulta",
    summary: "Moradia contemporânea com jardim e piscina, apresentada só a compradores qualificados.",
    cover: unsplash("1757359056339-22968344cce6"),
  },
  {
    slug: "predio-boavista",
    name: "Prédio Boavista",
    kind: "Prédio",
    zone: "Porto",
    facts: ["950 m²", "Serviços"],
    status: "Arrendado",
    price: "Sob consulta",
    summary: "Edifício de serviços reabilitado e totalmente arrendado, com rendimento estável.",
    cover: "/images/projetos/fachada-branca.jpg",
  },
  {
    slug: "edificio-avenida",
    name: "Edifício Avenida",
    kind: "Prédio",
    zone: "Lisboa",
    facts: ["2.400 m²", "Uso misto"],
    status: "Com licença",
    price: "Sob consulta",
    summary: "Edifício de uso misto com licença de alteração aprovada para habitação.",
    cover: "/images/projetos/fachada-vidro.jpg",
  },
];

export type ActiveSearch = {
  kind: string;
  zone: string;
  budget: string;
  horizon: string;
  note?: string;
};

// Procuras de investidores, de exemplo. Só publicar as que o André autorizar.
export const ACTIVE_SEARCHES: ActiveSearch[] = [
  { kind: "Prédio de rendimento", zone: "Lisboa", budget: "Até 4 M€", horizon: "3 a 6 meses", note: "Capitais próprios" },
  { kind: "Terreno para moradias", zone: "Cascais ou Sintra", budget: "Até 2 M€", horizon: "6 a 12 meses" },
  { kind: "Moradia T4+", zone: "Linha de Cascais", budget: "Até 3,5 M€", horizon: "Até 3 meses", note: "Só off market" },
];

// Assunto que o formulário do off market envia; a API aceita-o além das áreas
// do contacto geral.
export const OFF_MARKET_AREA = "Off market";

export const OFF_MARKET_PROFILES = [
  "Investidor particular",
  "Family office",
  "Promotor",
  "Proprietário",
  "Consultor",
] as const;
