import { notFound } from "next/navigation";
import Link from "next/link";
import Card from "@/components/Card";
import Heading from "@/components/Section";
import { perfumes, wa, aed } from "@/lib/data";
import Gallery from "./Gallery";

export const generateStaticParams = () => perfumes.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = perfumes.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.name}: ${p.tag} Perfume, ${aed(p.price)}`,
    description: `${p.name} by Flowerance. ${p.line} ${p.mood} ${aed(p.price)} in a gift-ready black box. Order on WhatsApp in the UAE.`,
  };
}

export default async function Product({ params }) {
  const { slug } = await params;
  const i = perfumes.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  const p = perfumes[i];
  const more = [1, 2, 3].map((k) => perfumes[(i + k) % perfumes.length]);
  return (
    <>
      <div className="container crumbs"><Link href="/collection">Collection</Link> / <span>{p.name}</span></div>
      <section className="container product">
        <Gallery key={slug} slug={slug} name={p.name} />
        <div className="product-info">
          <span className="eyebrow">{p.tag}</span>
          <h1>{p.name}</h1>
          <p className="product-price">{aed(p.price)}</p>
          <p className="lead">{p.line}</p>
          <p>{p.mood}</p>
          <a className="btn" href={wa(`Hello, I'd like to order ${p.name} (${aed(p.price)}).`)} target="_blank" rel="noopener noreferrer">Order on WhatsApp</a>
          <ul className="perks">
            <li>Presented in a black gift-ready box</li>
            <li>Served across the UAE</li>
            <li>Delivery details confirmed on WhatsApp</li>
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Heading eyebrow="More to explore" title="You may also like" />
          <div className="grid">{more.map((m) => <Card key={m.slug} p={m} />)}</div>
        </div>
      </section>
    </>
  );
}
