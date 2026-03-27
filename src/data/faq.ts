export interface FAQ {
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    question: "Quanto tempo leva para imprimir uma peca em 3D?",
    answer:
      "O tempo de impressao varia de acordo com o tamanho, complexidade e resolucao da peca. Pecas pequenas podem ficar prontas em 1-2 horas, enquanto pecas maiores ou muito detalhadas podem levar de 8 a 24 horas. Para servicos de prototipagem rapida, oferecemos prazo de entrega a partir de 24 horas apos a aprovacao do projeto.",
  },
  {
    question: "Qual a diferenca entre impressao FDM e SLA (resina)?",
    answer:
      "A impressao FDM (Modelagem por Deposicao de Material Fundido) utiliza filamentos plasticos derretidos e e ideal para pecas maiores, prototipos funcionais e producao em serie. A impressao SLA (Estereolitografia) usa resina liquida curada por luz UV e oferece altissimo detalhamento e acabamento liso, sendo perfeita para miniaturas, joalheria e pecas que exigem precisao extrema.",
  },
  {
    question: "Posso enviar meu proprio arquivo 3D para impressao?",
    answer:
      "Sim! Aceitamos arquivos nos formatos STL, OBJ, 3MF e STEP. Nossa equipe analisa cada arquivo recebido para verificar se esta otimizado para impressao 3D. Caso sejam necessarios ajustes, entraremos em contato com sugestoes de melhoria. Se voce nao possui um arquivo 3D, oferecemos servico de modelagem a partir de esbocos, fotos ou descricoes.",
  },
  {
    question: "Quais materiais estao disponiveis para impressao?",
    answer:
      "Trabalhamos com uma ampla variedade de materiais. Para impressao FDM: PLA, ABS, PETG, TPU (flexivel) e Nylon. Para impressao SLA: resina standard, resina flexivel e resina resistente. Cada material possui propriedades especificas de resistencia, flexibilidade e acabamento. Nossa equipe pode ajudar a escolher o material ideal para seu projeto.",
  },
  {
    question: "Voces fazem entregas para todo o Brasil?",
    answer:
      "Sim, realizamos entregas para todo o territorio nacional atraves dos Correios e transportadoras parceiras. O frete e calculado com base no peso, dimensoes e CEP de destino. Para pedidos acima de R$ 300,00, oferecemos frete gratis para capitais. O prazo de entrega varia de 3 a 10 dias uteis dependendo da regiao.",
  },
  {
    question: "Como funciona o orcamento para projetos personalizados?",
    answer:
      "O processo de orcamento e simples: voce envia os detalhes do projeto (arquivo 3D, esbocos ou descricao), especifica o material desejado e a quantidade de pecas. Nossa equipe analisa a viabilidade tecnica e envia um orcamento detalhado em ate 24 horas, incluindo prazo de entrega e opcoes de acabamento. O orcamento e gratuito e sem compromisso.",
  },
  {
    question: "Qual o tamanho maximo de peca que voces conseguem imprimir?",
    answer:
      "Nossas impressoras FDM possuem volume de impressao de ate 300x300x400mm. Para pecas maiores, podemos dividir o modelo em partes e realizar a montagem com colagem profissional, garantindo um resultado final com encaixes perfeitos. Para impressao em resina (SLA), o volume maximo e de 192x120x200mm.",
  },
  {
    question: "Voces oferecem garantia nas pecas impressas?",
    answer:
      "Sim, todas as nossas pecas possuem garantia de 30 dias contra defeitos de fabricacao, incluindo problemas de aderencia de camadas, deformacoes e falhas estruturais. Caso a peca apresente algum defeito, realizamos a reimpressao sem custo adicional. A garantia nao cobre danos causados por uso inadequado, quedas ou exposicao a condicoes fora das especificacoes do material.",
  },
];
