// Page details for this business. The pages show this and the assistant reads it.
import { products } from "./details-source.ts";
import type { SiteId } from "./sites.ts";

type Rows = [string, string][];

export function itemDetails(name: string): Rows {
  return productExtra[name] ?? [];
}

const productExtra: Record<string, Rows> = {
  "Roll-top pannier 20 L": [["Material", "Coated polyester, welded seams"], ["Weight", "950 g"], ["Fits", "Rear racks with 8 to 16 mm tubes"]],
  "Front light 80 lux": [["Battery", "Built in, charges by USB-C in about 3 hours"], ["Weight", "130 g"], ["Fits", "Handlebars 22 to 35 mm"]],
  "Cable lock 90 cm": [["Material", "Braided steel, plastic sleeve"], ["Weight", "620 g"], ["Best for", "Short stops in low-risk places"]],
  "Brass bell": [["Material", "Brass"], ["Weight", "70 g"], ["Fits", "22 mm handlebars"]],
  "Rain cape": [["Material", "Waterproof nylon, taped seams"], ["Weight", "320 g"], ["Fits", "Worn over a backpack"]],
  "Insulated bottle 600 ml": [["Material", "Stainless steel"], ["Weight", "340 g"], ["Care", "Wash by hand"]],
};

export const info: Record<SiteId, { nav: [string, string][]; about: string; facts: [string, string][]; faq: [string, string][]; contact: [string, string][] }> = {
  shop: {
    nav: [["products", "Products"], ["service", "Delivery and returns"], ["faq", "Questions"], ["contact", "Contact"]],
    about: "Pendel sells a small range of gear for people who cycle to work: things that keep you visible, dry and on time.",
    facts: [[`${products.length}`, "products"], ["€75", "free German delivery from above"], ["30 days", "to return"], ["2 years", "warranty"]],
    faq: [["Which countries do you ship to?", "Germany, Austria and the Netherlands."],
      ["When will the cable lock be back?", "It is expected in the second half of January 2027. Pre-orders are not possible."],
      ["How do I claim the warranty?", "Email help@pendel.example with your order number and a photo."],
      ["Can I pay on this website?", "No. This demo has a basket but no checkout or payment."]],
    contact: [["Help", "help@pendel.example"], ["Replies", "Working days"], ["Order cut-off", "13:00 for same-day dispatch"]],
  },
};

export function infoText(site: SiteId, names: string[]): string {
  const { about, faq, contact } = info[site];
  return [`## About us\n${about}`, `## Contact\n${contact.map(([k, v]) => `${k}: ${v}.`).join(" ")}`,
    ...faq.map(([q, a]) => `## ${q}\n${a}`),
    ...names.map(n => `## ${n}: details\n${itemDetails(n).map(([k, v]) => `${k}: ${v}.`).join(" ")}`)].join("\n\n");
}
