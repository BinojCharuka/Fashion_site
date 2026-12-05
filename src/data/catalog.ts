export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  department: "Men" | "Women" | "Accessories";
  price: number;
  originalPrice?: number;
  image: string;
  crop?: string;
  colors: string[];
  sizes: string[];
  collection: string;
  stock: number;
  isNew: boolean;
};
export const modelImage = (n: number) => `/images/runway/model-${n}.webp`;
export const collections = [
  "The Urban Edit",
  "Everyday Essentials",
  "Utility Collection",
  "Studio Black",
  "Weekend Layers",
];
const outfits = [
  ["Essential Sweatshirt", "Relaxed Denim", "Classic Sneakers"],
  ["Cloud Sweatshirt", "Light-wash Denim", "Court Sneakers"],
  ["Burgundy Knit", "Washed Grey Jeans", "Black Low-tops"],
  ["Olive Knitwear", "Utility Trousers", "Suede Shoes"],
  ["Oversized White Tee", "Wide-leg Denim", "Everyday Sneakers"],
  ["Studio Black Tee", "Pale Relaxed Jeans", "Minimal Sneakers"],
];
export const products: Product[] = outfits.flatMap((names, i) =>
  names.map((name, j) => ({
    id: `p${i * 3 + j + 1}`,
    slug: name.toLowerCase().replaceAll(" ", "-"),
    name,
    category: j === 0 ? "Tops" : j === 1 ? "Trousers" : "Footwear",
    department: j === 2 ? ("Accessories" as const) : ("Men" as const),
    price: j === 0 ? 4950 + i * 150 : j === 1 ? 5950 + i * 100 : 7450,
    image: modelImage(i + 1),
    crop: j === 0 ? "top" : j === 1 ? "bottom" : "shoe",
    colors: [["Charcoal", "Cloud", "Burgundy", "Olive", "White", "Black"][i]],
    sizes:
      j === 2 ? ["40", "41", "42", "43", "44"] : ["XS", "S", "M", "L", "XL"],
    collection: collections[i % 5],
    stock: 8,
    isNew: i % 2 === 0,
  })),
);
const extras: [string, string, string, string][] = [
  ["Studio Linen Shirt", "Women", "Tops", "women"],
  ["Everyday Tank", "Women", "Tops", "women"],
  ["Wide-leg Linen Trousers", "Women", "Trousers", "women"],
  ["Relaxed Poplin Shirt", "Women", "Tops", "women"],
  ["Sculpted Midi Dress", "Women", "Dresses", "women"],
  ["Soft Form Cardigan", "Women", "Tops", "women"],
  ["Everyday Canvas Tote", "Accessories", "Bags", "accessories"],
  ["Form Cotton Cap", "Accessories", "Caps", "accessories"],
  ["Oversized Studio Hoodie", "Men", "Hoodies", "men"],
  ["Relaxed Cotton Shorts", "Men", "Shorts", "men"],
  ["Essential Jersey Tee", "Women", "Tops", "women"],
  ["Studio Crossbody", "Accessories", "Bags", "accessories"],
];
extras.forEach(([name, department, category, image], i) =>
  products.push({
    id: `p${19 + i}`,
    slug: name.toLowerCase().replaceAll(" ", "-"),
    name,
    department: department as Product["department"],
    category,
    price: 3450 + i * 250,
    originalPrice: i % 4 === 0 ? 5450 + i * 250 : undefined,
    image: `/images/${image}.jpg`,
    colors: ["Stone", "Black"],
    sizes:
      department === "Accessories" ? ["One size"] : ["XS", "S", "M", "L", "XL"],
    collection: collections[i % 5],
    stock: i === 11 ? 0 : 6,
    isNew: i < 5,
  }),
);
export const looks = [
  { name: "The Urban Edit", model: 5, ids: ["p13", "p14", "p15"] },
  { name: "Everyday Essentials", model: 1, ids: ["p1", "p2", "p3"] },
  { name: "Utility Collection", model: 4, ids: ["p10", "p11", "p12"] },
  { name: "Studio Black", model: 6, ids: ["p16", "p17", "p18"] },
  { name: "Weekend Layers", model: 3, ids: ["p7", "p8", "p9"] },
  { name: "Minimal Form", model: 2, ids: ["p4", "p5", "p6"] },
];
export const money = (n: number) => `LKR ${n.toLocaleString("en-US")}`;
export const getProduct = (id: string) => products.find((p) => p.id === id)!;
export const variantStock = (p: Product, size: string, color: string) =>
  !p.sizes.includes(size) || !p.colors.includes(color) || size === "XS"
    ? 0
    : p.stock;
export const catalogService = {
  list: () => products,
  bySlug: (slug: string) => products.find((p) => p.slug === slug),
  byId: getProduct,
};
