export interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    name: "Carlos Eduardo Silva",
    role: "Diretor de Engenharia",
    company: "TechSense Automacao",
    content:
      "A Chroma Print Lab superou nossas expectativas na producao das carcacas para nossos dispositivos IoT. A qualidade das pecas e o cumprimento dos prazos foram impecaveis. Ja estamos planejando novos projetos juntos.",
    rating: 5,
  },
  {
    name: "Ana Paula Ferreira",
    role: "Arquiteta",
    company: "Studio AF Arquitetura",
    content:
      "Utilizamos os servicos da Chroma Print Lab para maquetes arquitetonicas e o resultado e sempre surpreendente. O nivel de detalhamento que conseguem com a impressao em resina e incomparavel. Recomendo fortemente.",
    rating: 5,
  },
  {
    name: "Roberto Nascimento",
    role: "Fundador",
    company: "RN Robotica",
    content:
      "Precisavamos de prototipos rapidos para nosso novo robo educacional e a Chroma Print Lab entregou em tempo recorde. A equipe entendeu perfeitamente nossas necessidades tecnicas e sugeriu melhorias no design que foram fundamentais.",
    rating: 5,
  },
  {
    name: "Mariana Costa",
    role: "Designer de Produto",
    company: "Costa Design Studio",
    content:
      "Trabalho com a Chroma Print Lab ha mais de um ano e a experiencia sempre foi excelente. O servico de modelagem 3D e muito competente, e as pecas impressas ficam com acabamento perfeito. Preco justo e atendimento de primeira.",
    rating: 4,
  },
  {
    name: "Dr. Henrique Oliveira",
    role: "Cirurgiao Ortopedista",
    company: "Hospital Albert Einstein",
    content:
      "Os guias cirurgicos personalizados fornecidos pela Chroma Print Lab revolucionaram nosso planejamento pre-operatorio. A precisao dimensional e a qualidade do material sao excepcionais e contribuem diretamente para melhores resultados cirurgicos.",
    rating: 5,
  },
  {
    name: "Juliana Mendes",
    role: "Proprietaria",
    company: "Atelie Criativo JM",
    content:
      "Comecei a encomendar pecas decorativas da Chroma Print Lab para complementar meu atelie e os clientes adoraram. A variedade de materiais e cores permite criar produtos unicos. O suporte e sempre atencioso e prestativo.",
    rating: 4,
  },
];
