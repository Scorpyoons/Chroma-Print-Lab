export const siteConfig = {
  name: "Chroma Print Lab",
  url: "https://chromaprintlab.com.br",
  ogImage: "/og-image.jpg",
  description:
    "Servicos de impressao 3D profissional em Sao Paulo. Prototipagem rapida, producao em serie, modelagem 3D e loja de produtos impressos. Orcamento online gratis.",
  shortDescription:
    "Servicos de impressao 3D profissional. Prototipagem, producao em serie e loja online.",
  contact: {
    email: "contato@chromaprintlab.com.br",
    phone: "+55 (11) 99999-9999",
    phoneRaw: "5511999999999",
    phoneDisplay: "(11) 99999-9999",
    phoneTel: "+5511999999999",
    whatsapp: "https://wa.me/5511999999999",
  },
  address: {
    street: "Rua da Inovacao, 123",
    neighborhood: "Centro",
    city: "Sao Paulo",
    state: "SP",
    zipCode: "01000-000",
    country: "BR",
    full: "Rua da Inovacao, 123 - Centro, Sao Paulo - SP, 01000-000",
  },
  geo: {
    latitude: -23.5505,
    longitude: -46.6333,
  },
  hours: {
    weekdays: "Seg-Sex: 8h - 18h",
    saturday: "Sab: 9h - 13h",
  },
  social: {
    instagram: "https://instagram.com/chromaprintlab",
    facebook: "https://facebook.com/chromaprintlab",
    linkedin: "https://linkedin.com/company/chromaprintlab",
    youtube: "https://youtube.com/@chromaprintlab",
  },
  keywords: [
    "impressao 3D",
    "impressora 3D",
    "prototipagem rapida",
    "modelagem 3D",
    "impressao 3D Sao Paulo",
    "servico de impressao 3D",
    "PLA",
    "ABS",
    "PETG",
    "resina",
    "produtos impressos 3D",
  ],
} as const;

export type SiteConfig = typeof siteConfig;
