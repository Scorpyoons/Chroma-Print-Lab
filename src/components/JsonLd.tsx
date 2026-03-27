export function LocalBusinessJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Chroma Print Lab",
    description:
      "Servicos de impressao 3D profissional em Sao Paulo. Prototipagem rapida, producao em serie, modelagem 3D.",
    url: "https://chromaprintlab.com.br",
    telephone: "+55-11-99999-9999",
    email: "contato@chromaprintlab.com.br",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rua da Inovacao, 123",
      addressLocality: "Sao Paulo",
      addressRegion: "SP",
      postalCode: "01000-000",
      addressCountry: "BR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -23.5505,
      longitude: -46.6333,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "13:00",
      },
    ],
    priceRange: "$$",
    image: "https://chromaprintlab.com.br/og-image.jpg",
    sameAs: [
      "https://instagram.com/chromaprintlab",
      "https://facebook.com/chromaprintlab",
      "https://linkedin.com/company/chromaprintlab",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function ProductJsonLd({
  name,
  description,
  price,
  image,
  slug,
  inStock,
}: {
  name: string;
  description: string;
  price: number;
  image: string;
  slug: string;
  inStock: boolean;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    image,
    url: `https://chromaprintlab.com.br/loja/${slug}`,
    offers: {
      "@type": "Offer",
      price: price.toFixed(2),
      priceCurrency: "BRL",
      availability: inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: "Chroma Print Lab",
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
