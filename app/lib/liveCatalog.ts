import { cache } from "react";
import { createReader } from "./posMenu";
import type { CatalogProduct } from "./catalog";
import stock from "../data/stock.json";

const categories: Record<string, string> = {
  BUDGET: "Budget", AA: "AA", "AAA+": "AAA+", PREMIUM: "Premium", EXOTIC: "Exotic",
  "ADD ONS": "Add Ons", CIGARETTES: "Cigarettes", CONCENTRATES: "Concentrates",
  EDIBLES: "Edibles", "MAGIC & OTHERS": "Magic & Other", PREROLLS: "Pre-Rolls",
  "VAPE DISPOSABLE": "Disposable Vapes", "VAPE PENS": "Vape Pens",
};

export const read = createReader(stock.products.map(p => ({
  sku: String(p.sku), name: p.name, type: p.type || "", image: p.image || "",
})));

export const getCatalog = cache(async () => {
  const menu = await read();
  const FLOWERS: CatalogProduct[] = menu.flowers.map(f => ({
    sku: f.sku, name: f.name, category: categories[f.tier], kind: "flower", image: f.image, thc: f.thc, type: f.type,
    variants: (["3g", "5g", "14g", "28g"] as const).flatMap(size => {
      const point = f[`price${size}`];
      const label = size === "5g" && f.tier !== "AA" ? "6g" : size;
      return point ? [{ label, price: point.regular }] : [];
    }),
  }));
  const ITEMS: CatalogProduct[] = menu.items.map(i => ({
    sku: i.sku, name: i.name, category: categories[i.category] || "Other", kind: "item", image: i.image,
    type: i.type, thc: i.thc, price: Number(i.price.slice(1)),
  }));
  const PRODUCTS = [...FLOWERS, ...ITEMS];
  return { FLOWERS, ITEMS, PRODUCTS, productBySku: (sku: string) => PRODUCTS.find(p => p.sku === sku) };
});
