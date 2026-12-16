import { products } from "./details-source.ts";
import { infoText } from "./info.ts";
import type { SiteId } from "./sites.ts";

export * from "./details-source.ts";

export function catalogue(site: SiteId): string {
  const items = products.map(p => `## ${p.name}\n€${p.price}. ${p.text} ${p.stock ? `In stock: ${p.stock}.` : "Currently out of stock."}`).join("\n\n");
  return `${items}\n\n${infoText(site, products.map(x => x.name))}`;
}
