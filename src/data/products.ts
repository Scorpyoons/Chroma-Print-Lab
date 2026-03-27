export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  category: string;
  material: string;
  dimensions: string;
  images: string[];
  inStock: boolean;
  featured: boolean;
}

export const products: Product[] = [
  {
    id: "prod-001",
    slug: "vaso-geometrico-decorativo",
    name: "Vaso Geometrico Decorativo",
    description:
      "Vaso decorativo com design geometrico moderno, perfeito para suculentas e plantas pequenas. Impresso em PLA com acabamento fosco premium.",
    price: 59.9,
    category: "Decoracao",
    material: "PLA",
    dimensions: "12x12x15cm",
    images: ["/products/vaso-geometrico-decorativo.jpg"],
    inStock: true,
    featured: true,
  },
  {
    id: "prod-002",
    slug: "luminaria-pendente-voronoi",
    name: "Luminaria Pendente Voronoi",
    description:
      "Luminaria pendente com padrao Voronoi que cria um efeito de luz e sombra unico no ambiente. Acompanha soquete e fio de 1.5m.",
    price: 129.9,
    category: "Decoracao",
    material: "PLA",
    dimensions: "20x20x18cm",
    images: ["/products/luminaria-pendente-voronoi.jpg"],
    inStock: true,
    featured: true,
  },
  {
    id: "prod-003",
    slug: "escultura-abstrata-ondas",
    name: "Escultura Abstrata Ondas",
    description:
      "Escultura decorativa abstrata inspirada em ondas do mar. Peca artistica impressa em resina com alto nivel de detalhamento.",
    price: 189.9,
    category: "Decoracao",
    material: "Resina Standard",
    dimensions: "15x8x12cm",
    images: ["/products/escultura-abstrata-ondas.jpg"],
    inStock: true,
    featured: false,
  },
  {
    id: "prod-004",
    slug: "suporte-celular-articulado",
    name: "Suporte de Celular Articulado",
    description:
      "Suporte para celular com angulo ajustavel, compativel com smartphones de 4.7 a 6.9 polegadas. Design compacto e dobravel para levar a qualquer lugar.",
    price: 29.9,
    category: "Utilidades",
    material: "PETG",
    dimensions: "8x7x10cm",
    images: ["/products/suporte-celular-articulado.jpg"],
    inStock: true,
    featured: true,
  },
  {
    id: "prod-005",
    slug: "porta-fones-de-ouvido",
    name: "Porta Fones de Ouvido",
    description:
      "Suporte elegante para fones de ouvido over-ear. Mantem seus fones organizados e protegidos quando nao estiverem em uso.",
    price: 45.9,
    category: "Utilidades",
    material: "PLA",
    dimensions: "12x10x22cm",
    images: ["/products/porta-fones-de-ouvido.jpg"],
    inStock: true,
    featured: false,
  },
  {
    id: "prod-006",
    slug: "porta-chaves-magnetico",
    name: "Porta-Chaves Magnetico de Parede",
    description:
      "Porta-chaves de parede com imas embutidos para fixacao segura das chaves. Design minimalista que combina com qualquer decoracao.",
    price: 34.9,
    category: "Utilidades",
    material: "PLA",
    dimensions: "15x3x5cm",
    images: ["/products/porta-chaves-magnetico.jpg"],
    inStock: true,
    featured: false,
  },
  {
    id: "prod-007",
    slug: "dragao-articulado-miniatura",
    name: "Dragao Articulado Miniatura",
    description:
      "Miniatura de dragao com corpo totalmente articulado, impresso em uma unica peca sem necessidade de montagem. Diversos tamanhos e cores disponiveis.",
    price: 39.9,
    category: "Miniaturas",
    material: "PLA",
    dimensions: "20x5x8cm",
    images: ["/products/dragao-articulado-miniatura.jpg"],
    inStock: true,
    featured: true,
  },
  {
    id: "prod-008",
    slug: "miniatura-cidade-medieval",
    name: "Miniatura Cidade Medieval",
    description:
      "Conjunto de edificios em miniatura de uma cidade medieval, perfeito para cenarios de RPG e jogos de tabuleiro. Impresso em resina com detalhes finos.",
    price: 149.9,
    category: "Miniaturas",
    material: "Resina Standard",
    dimensions: "25x25x10cm",
    images: ["/products/miniatura-cidade-medieval.jpg"],
    inStock: false,
    featured: false,
  },
  {
    id: "prod-009",
    slug: "busto-heroi-colecionavel",
    name: "Busto de Heroi Colecionavel",
    description:
      "Busto colecionavel com alto nivel de detalhamento, impresso em resina e pintado a mao. Peca unica para colecionadores e fas.",
    price: 249.9,
    category: "Miniaturas",
    material: "Resina Standard",
    dimensions: "10x8x15cm",
    images: ["/products/busto-heroi-colecionavel.jpg"],
    inStock: true,
    featured: false,
  },
  {
    id: "prod-010",
    slug: "organizador-mesa-modular",
    name: "Organizador de Mesa Modular",
    description:
      "Sistema modular de organizacao para mesa de escritorio com compartimentos para canetas, clips, cartoes e celular. Pecas encaixaveis para personalizar o layout.",
    price: 69.9,
    category: "Organizadores",
    material: "PETG",
    dimensions: "25x12x10cm",
    images: ["/products/organizador-mesa-modular.jpg"],
    inStock: true,
    featured: true,
  },
  {
    id: "prod-011",
    slug: "organizador-cabos-clips",
    name: "Kit Organizador de Cabos",
    description:
      "Conjunto com 6 clips organizadores de cabos para mesa. Mantem cabos USB, carregadores e fones sempre no lugar e ao alcance das maos.",
    price: 19.9,
    category: "Organizadores",
    material: "TPU",
    dimensions: "4x3x2cm (cada)",
    images: ["/products/organizador-cabos-clips.jpg"],
    inStock: true,
    featured: false,
  },
  {
    id: "prod-012",
    slug: "caixa-organizadora-parafusos",
    name: "Caixa Organizadora com Divisorias",
    description:
      "Caixa organizadora com divisorias removiveis para parafusos, componentes eletronicos ou materiais de artesanato. Tampa com fecho de encaixe seguro.",
    price: 54.9,
    category: "Organizadores",
    material: "PETG",
    dimensions: "20x15x5cm",
    images: ["/products/caixa-organizadora-parafusos.jpg"],
    inStock: true,
    featured: false,
  },
];

export const categories: string[] = [
  "Decoracao",
  "Utilidades",
  "Miniaturas",
  "Organizadores",
];
