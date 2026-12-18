import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "@/features/product/ProductView";
import { products } from "@/data/products";

const find = (id: string) => products.find((product) => product.id === id);

export function generateStaticParams() {
  return products.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: PageProps<"/tenis/[id]">): Promise<Metadata> {
  const product = find((await params).id);
  return product ? { title: product.name, description: `${product.summary}. ${product.description}` } : {};
}

export default async function ProductPage({ params }: PageProps<"/tenis/[id]">) {
  const product = find((await params).id);
  if (!product) notFound();
  return <ProductView key={product.id} product={product} />;
}
