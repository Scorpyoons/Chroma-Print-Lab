export interface Material {
  name: string;
  description: string;
  properties: string[];
  applications: string[];
}

export const materials: Material[] = [
  {
    name: "PLA",
    description:
      "Acido polilactico, um termoplastico biodegradavel derivado de recursos renovaveis. E o material mais popular para impressao 3D devido a sua facilidade de uso e excelente acabamento superficial.",
    properties: [
      "Biodegradavel e ecologico",
      "Baixa contracao durante a impressao",
      "Boa rigidez e resistencia mecanica moderada",
      "Temperatura de impressao: 190-220°C",
    ],
    applications: [
      "Prototipos visuais e maquetes",
      "Pecas decorativas e artisticas",
      "Brinquedos e miniaturas",
      "Embalagens e displays",
    ],
  },
  {
    name: "ABS",
    description:
      "Acrilonitrila butadieno estireno, um termoplastico resistente a impactos e com boa durabilidade. Amplamente utilizado na industria para pecas que exigem resistencia mecanica e termica superior ao PLA.",
    properties: [
      "Alta resistencia a impactos",
      "Boa resistencia termica (ate 100°C)",
      "Pode ser pos-processado com acetona",
      "Temperatura de impressao: 220-250°C",
    ],
    applications: [
      "Pecas mecanicas e funcionais",
      "Carcacas e invólucros",
      "Pecas automotivas",
      "Componentes eletronicos",
    ],
  },
  {
    name: "PETG",
    description:
      "Polietileno tereftalato modificado com glicol, combinando a facilidade de impressao do PLA com a resistencia do ABS. Excelente opcao para pecas que precisam de durabilidade e transparencia.",
    properties: [
      "Excelente resistencia quimica",
      "Boa transparencia e brilho",
      "Resistente a umidade e intemperies",
      "Temperatura de impressao: 220-250°C",
    ],
    applications: [
      "Recipientes para alimentos (food safe)",
      "Pecas para uso externo",
      "Componentes mecanicos resistentes",
      "Prototipos translucidos",
    ],
  },
  {
    name: "TPU",
    description:
      "Poliuretano termoplastico, um material flexivel e elastico ideal para pecas que precisam absorver impactos ou se deformar sem quebrar. Perfeito para vedacoes, amortecedores e capas protetoras.",
    properties: [
      "Alta flexibilidade e elasticidade",
      "Excelente resistencia a abrasao",
      "Resistente a oleos e graxas",
      "Temperatura de impressao: 210-230°C",
    ],
    applications: [
      "Capas protetoras para celulares",
      "Vedacoes e juntas flexiveis",
      "Amortecedores e absorvedores de impacto",
      "Calcados e palmilhas personalizadas",
    ],
  },
  {
    name: "Nylon",
    description:
      "Poliamida com excelente resistencia mecanica, flexibilidade e durabilidade. E um dos materiais mais utilizados na industria para pecas funcionais de alta performance que exigem longa vida util.",
    properties: [
      "Altissima resistencia mecanica",
      "Excelente resistencia ao desgaste",
      "Boa resistencia quimica",
      "Temperatura de impressao: 240-270°C",
    ],
    applications: [
      "Engrenagens e componentes mecanicos",
      "Ferramentas e gabaritos industriais",
      "Pecas sujeitas a alta friccao",
      "Dobradicoes e mecanismos moveis",
    ],
  },
  {
    name: "Resina Standard",
    description:
      "Resina fotopolimerica de uso geral para impressao SLA, oferecendo altissimo nivel de detalhe e acabamento superficial liso. Ideal para modelos visuais, miniaturas e pecas que exigem precisao dimensional.",
    properties: [
      "Resolucao de ate 25 microns",
      "Acabamento liso sem linhas de camada visiveis",
      "Boa rigidez e dureza superficial",
      "Cura por luz UV (405nm)",
    ],
    applications: [
      "Miniaturas e figuras colecionaveis",
      "Modelos para joalheria (cera perdida)",
      "Prototipos de alta fidelidade visual",
      "Pecas odontologicas e modelos dentarios",
    ],
  },
  {
    name: "Resina Flexivel",
    description:
      "Resina fotopolimerica com propriedades elasticas, capaz de produzir pecas flexiveis com alto detalhamento. Combina a precisao da impressao SLA com a flexibilidade necessaria para aplicacoes especiais.",
    properties: [
      "Flexibilidade ajustavel conforme a formulacao",
      "Alto detalhamento mesmo em pecas flexiveis",
      "Boa resistencia ao rasgo",
      "Cura por luz UV (405nm)",
    ],
    applications: [
      "Prototipos de tecidos e materiais macios",
      "Vedacoes e gaxetas personalizadas",
      "Modelos anatomicos flexiveis",
      "Simulacao de borracha e silicone",
    ],
  },
];
