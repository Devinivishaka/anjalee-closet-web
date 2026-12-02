export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

export interface SampleGarment {
  id: string;
  skuPrefix: string;
  name: string;
  category: "Women" | "Men" | "Unisex" | "Kids";
  fabric: string;
  brand: string;
  price: number;
  costPrice: number;
  totalStock: number;
  variantsCount: number;
  status: StockStatus;
  sizes: string[];
  colors: string[];
}

export const SAMPLE_GARMENTS: SampleGarment[] = [
  {
    id: "GRM-01",
    skuPrefix: "ANJ-LIN-014",
    name: "Colombo Linen Wrap Dress",
    category: "Women",
    fabric: "100% Belgian Linen",
    brand: "Anjalee Atelier",
    price: 8950,
    costPrice: 5100,
    totalStock: 19,
    variantsCount: 12,
    status: "low_stock",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Ivory", "Terracotta", "Sage"],
  },
  {
    id: "GRM-02",
    skuPrefix: "ANJ-CTN-105",
    name: "Relaxed Oxford Cotton Shirt",
    category: "Men",
    fabric: "Combed Oxford Cotton",
    brand: "Anjalee Studio",
    price: 5400,
    costPrice: 2950,
    totalStock: 42,
    variantsCount: 15,
    status: "in_stock",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Ivory", "Sage", "Indigo"],
  },
  {
    id: "GRM-03",
    skuPrefix: "ANJ-DNM-088",
    name: "Selvedge Slim Tapered Denim",
    category: "Men",
    fabric: "13oz Raw Selvedge",
    brand: "Ceylon Loom",
    price: 9800,
    costPrice: 5600,
    totalStock: 0,
    variantsCount: 8,
    status: "out_of_stock",
    sizes: ["30", "32", "34", "36"],
    colors: ["Indigo", "Obsidian"],
  },
  {
    id: "GRM-04",
    skuPrefix: "ANJ-SLK-029",
    name: "Kandyan Silk Pleated Blouse",
    category: "Women",
    fabric: "Handloom Mulberry Silk",
    brand: "Anjalee Atelier",
    price: 11200,
    costPrice: 6800,
    totalStock: 6,
    variantsCount: 8,
    status: "low_stock",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Terracotta", "Burgundy"],
  },
  {
    id: "GRM-05",
    skuPrefix: "ANJ-KNT-204",
    name: "Breathable Piqué Polo Tee",
    category: "Unisex",
    fabric: "Organic Cotton Piqué",
    brand: "Anjalee Basics",
    price: 3850,
    costPrice: 1900,
    totalStock: 64,
    variantsCount: 16,
    status: "in_stock",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Obsidian", "Ivory", "Sand", "Sage"],
  },
  {
    id: "GRM-06",
    skuPrefix: "ANJ-KID-041",
    name: "Soft Muslin Festive Kurta Set",
    category: "Kids",
    fabric: "Double-Gauze Muslin",
    brand: "Little Loom",
    price: 4200,
    costPrice: 2200,
    totalStock: 28,
    variantsCount: 8,
    status: "in_stock",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Sand", "Ivory"],
  },
  {
    id: "GRM-07",
    skuPrefix: "ANJ-LIN-052",
    name: "Tailored Wide-Leg Linen Trouser",
    category: "Women",
    fabric: "Washed Flax Linen",
    brand: "Anjalee Atelier",
    price: 7600,
    costPrice: 4300,
    totalStock: 31,
    variantsCount: 12,
    status: "in_stock",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Sand", "Obsidian", "Ivory"],
  },
  {
    id: "GRM-08",
    skuPrefix: "ANJ-JKT-019",
    name: "Structured Twill Chore Jacket",
    category: "Unisex",
    fabric: "Heavyweight Cotton Twill",
    brand: "Ceylon Loom",
    price: 12500,
    costPrice: 7400,
    totalStock: 4,
    variantsCount: 6,
    status: "low_stock",
    sizes: ["M", "L", "XL"],
    colors: ["Obsidian", "Indigo"],
  },
];

