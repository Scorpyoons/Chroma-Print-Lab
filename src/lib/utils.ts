/**
 * Format a number as Brazilian Real (BRL) currency.
 */
export function formatPrice(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

/**
 * Build an absolute URL using the site origin from siteConfig.
 */
export function absoluteUrl(path: string, origin: string): string {
  if (path.startsWith("http")) return path;
  return `${origin}${path.startsWith("/") ? "" : "/"}${path}`;
}
