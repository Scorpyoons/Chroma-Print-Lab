export interface Service {
  slug: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export const services: Service[] = [
  {
    slug: "impressao-3d-fdm",
    title: "Impressao 3D FDM",
    description:
      "Servico de impressao 3D por deposicao de material fundido (FDM), ideal para prototipos funcionais, pecas mecanicas e projetos com excelente custo-beneficio. Trabalhamos com diversos filamentos e cores para atender sua necessidade.",
    icon: "Printer",
    features: [
      "Pecas com ate 300x300x400mm de volume de impressao",
      "Variedade de materiais: PLA, ABS, PETG, TPU e Nylon",
      "Resolucao de camada a partir de 0.1mm",
      "Acabamento superficial de alta qualidade",
    ],
  },
  {
    slug: "impressao-3d-resina-sla",
    title: "Impressao 3D em Resina (SLA)",
    description:
      "Impressao em resina por estereolitografia (SLA) para projetos que exigem altissimo nivel de detalhamento e acabamento superior. Perfeito para joalheria, odontologia e miniaturas de alta fidelidade.",
    icon: "Droplets",
    features: [
      "Resolucao de ate 25 microns para detalhes ultra finos",
      "Acabamento liso e superficie praticamente sem camadas visiveis",
      "Resinas especiais: flexivel, resistente e biocompativel",
      "Ideal para pecas pequenas com geometrias complexas",
    ],
  },
  {
    slug: "modelagem-3d",
    title: "Modelagem 3D",
    description:
      "Criamos modelos 3D personalizados a partir do seu briefing, esbocos ou referencias. Nossa equipe de designers transforma suas ideias em arquivos prontos para impressao com precisao e criatividade.",
    icon: "PenTool",
    features: [
      "Modelagem a partir de esbocos, fotos ou descricoes",
      "Otimizacao de modelos para impressao 3D",
      "Entrega em formatos STL, OBJ e STEP",
      "Revisoes ilimitadas ate a aprovacao final",
    ],
  },
  {
    slug: "prototipagem-rapida",
    title: "Prototipagem Rapida",
    description:
      "Transforme conceitos em prototipos fisicos em questao de horas. Nosso servico de prototipagem rapida acelera o desenvolvimento de produtos, permitindo testes e validacoes antes da producao final.",
    icon: "Zap",
    features: [
      "Prototipos funcionais entregues em ate 24 horas",
      "Iteracao rapida com ajustes entre versoes",
      "Testes de encaixe, ergonomia e funcionalidade",
      "Reducao de custos no desenvolvimento de produtos",
    ],
  },
  {
    slug: "producao-em-serie",
    title: "Producao em Serie",
    description:
      "Producao de lotes de pecas identicas com consistencia e qualidade garantidas. Solucao ideal para pequenas e medias tiragens sem a necessidade de investimento em moldes tradicionais.",
    icon: "Layers",
    features: [
      "Lotes a partir de 10 unidades com preco competitivo",
      "Controle de qualidade em cada peca produzida",
      "Sem custo de molde ou ferramental",
      "Prazo de entrega rapido para lotes de ate 500 pecas",
    ],
  },
  {
    slug: "acabamento-e-pos-processamento",
    title: "Acabamento e Pos-processamento",
    description:
      "Servicos de acabamento profissional para pecas impressas em 3D, incluindo lixamento, pintura, tratamento quimico e montagem. Elevamos o nivel das suas pecas para um resultado final impecavel.",
    icon: "Paintbrush",
    features: [
      "Lixamento e alisamento de superficie",
      "Pintura profissional com tinta automotiva ou spray",
      "Tratamento com vapor de acetona para ABS",
      "Montagem e colagem de pecas compostas",
    ],
  },
];
