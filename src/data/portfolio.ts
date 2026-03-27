export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  material: string;
  client: string;
  image: string;
}

export const projects: Project[] = [
  {
    id: "proj-001",
    slug: "carcaca-prototipo-iot",
    title: "Carcaca para Dispositivo IoT",
    description:
      "Desenvolvimento e producao de carcacas plasticas para dispositivo de monitoramento IoT industrial. Projeto incluiu modelagem 3D, prototipagem e producao de lote inicial de 200 unidades em ABS com acabamento profissional.",
    category: "Industrial",
    material: "ABS",
    client: "TechSense Automacao",
    image: "/portfolio/carcaca-prototipo-iot.jpg",
  },
  {
    id: "proj-002",
    slug: "gabarito-montagem-industrial",
    title: "Gabarito de Montagem Industrial",
    description:
      "Ferramental customizado para linha de montagem automotiva. Gabaritos de posicionamento impressos em Nylon para substituir pecas metalicas, reduzindo peso e custo de producao em 60%.",
    category: "Industrial",
    material: "Nylon",
    client: "AutoParts Brasil",
    image: "/portfolio/gabarito-montagem-industrial.jpg",
  },
  {
    id: "proj-003",
    slug: "luminaria-arquitetonica-hotel",
    title: "Luminarias Arquitetonicas para Hotel",
    description:
      "Colecao de 30 luminarias decorativas com design exclusivo para lobby e areas comuns de hotel boutique. Cada peca combina padroes organicos com iluminacao LED integrada.",
    category: "Decorativo",
    material: "PLA",
    client: "Hotel Villa Serena",
    image: "/portfolio/luminaria-arquitetonica-hotel.jpg",
  },
  {
    id: "proj-004",
    slug: "painel-decorativo-restaurante",
    title: "Painel Decorativo para Restaurante",
    description:
      "Painel de parede modular com 48 pecas hexagonais em relevo, criando um mural tridimensional para a area de recepcao de restaurante contemporaneo. Design exclusivo em tres tons de cinza.",
    category: "Decorativo",
    material: "PLA",
    client: "Restaurante Sabor & Arte",
    image: "/portfolio/painel-decorativo-restaurante.jpg",
  },
  {
    id: "proj-005",
    slug: "modelo-anatomico-coluna",
    title: "Modelo Anatomico de Coluna Vertebral",
    description:
      "Replica anatomica detalhada da coluna vertebral humana em escala 1:1 para uso didatico em faculdade de medicina. Modelo com vertebras removiveis e discos intervertebrais flexiveis.",
    category: "Educacional",
    material: "Resina Standard",
    client: "Universidade Federal de Sao Paulo",
    image: "/portfolio/modelo-anatomico-coluna.jpg",
  },
  {
    id: "proj-006",
    slug: "kit-robotica-educacional",
    title: "Kit de Robotica Educacional",
    description:
      "Desenvolvimento de kit de robotica para ensino de programacao em escolas publicas. Inclui chassi modular, suportes para sensores e engrenagens, tudo impresso em PETG para maior durabilidade nas maos das criancas.",
    category: "Educacional",
    material: "PETG",
    client: "Secretaria de Educacao de Campinas",
    image: "/portfolio/kit-robotica-educacional.jpg",
  },
  {
    id: "proj-007",
    slug: "maquete-arquitetonica-condominio",
    title: "Maquete Arquitetonica de Condominio",
    description:
      "Maquete detalhada de empreendimento residencial com 4 torres e area de lazer completa na escala 1:200. Utilizada no stand de vendas para apresentacao aos compradores.",
    category: "Educacional",
    material: "Resina Standard",
    client: "Construtora Horizonte",
    image: "/portfolio/maquete-arquitetonica-condominio.jpg",
  },
  {
    id: "proj-008",
    slug: "guia-cirurgico-personalizado",
    title: "Guia Cirurgico Personalizado",
    description:
      "Guias cirurgicos personalizados impressos em resina biocompativel para planejamento e execucao de cirurgias ortopedicas. Cada guia e modelado a partir de tomografia computadorizada do paciente.",
    category: "Medico",
    material: "Resina Standard",
    client: "Hospital Albert Einstein",
    image: "/portfolio/guia-cirurgico-personalizado.jpg",
  },
  {
    id: "proj-009",
    slug: "protese-mao-mecanica",
    title: "Protese de Mao Mecanica",
    description:
      "Protese de mao mecanica de baixo custo para projeto social de reabilitacao. Design articulado com cabos de aco que permite movimentos de preensao basicos, personalizada para cada paciente.",
    category: "Medico",
    material: "PETG",
    client: "ONG Maos que Ajudam",
    image: "/portfolio/protese-mao-mecanica.jpg",
  },
];

export const portfolioCategories: string[] = [
  "Industrial",
  "Decorativo",
  "Educacional",
  "Medico",
];
