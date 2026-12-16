export type SiteId = "shop";
export const sites = {
  shop: { brand: "Pendel Supply", kind: "Online store", agent: "Shop assistant", catalogueTitle: "Products",
    ask: ["How long does delivery to Austria take?", "Can I return a used light?", "Is the cable lock in stock?"] },
};
export const isSite = (s: unknown): s is SiteId => typeof s === "string" && Object.hasOwn(sites, s);
