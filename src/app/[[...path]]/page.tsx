import Storefront from "@/components/Storefront";
import { products } from "@/data/catalog";
import { notFound } from "next/navigation";
const routes = [
  "shop",
  "men",
  "women",
  "accessories",
  "new-arrivals",
  "best-sellers",
  "collections",
  "runway",
  "lookbook",
  "wishlist",
  "bag",
  "checkout",
  "order-confirmation",
  "account",
  "contact",
  "faq",
  "delivery",
  "returns",
  "size-guide",
  "about",
  "privacy",
  "terms",
  "sale",
];
export default async function Page({
  params,
}: {
  params: Promise<{ path?: string[] }>;
}) {
  const { path = [] } = await params;
  if (
    path.length &&
    !(routes.includes(path[0]) && path.length === 1) &&
    !(
      path[0] === "product" &&
      path.length === 2 &&
      products.some((p) => p.slug === path[1])
    )
  )
    notFound();
  return <Storefront path={path} />;
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ path?: string[] }>;
}) {
  const { path = [] } = await params;
  const p = products.find((p) => p.slug === path[1]);
  return {
    title:
      p?.name ||
      (path[0]
        ? path[0].replaceAll("-", " ").replace(/\b\w/g, (c) => c.toUpperCase())
        : "Wear your identity."),
  };
}
