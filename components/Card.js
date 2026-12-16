import Link from "next/link";
import Image from "next/image";
import { aed } from "@/lib/data";

export default function Card({ p }) {
  return (
    <Link href={`/collection/${p.slug}`} className="card">
      <div className="shot">
        <Image src={`/img/${p.slug}-1.jpg`} alt={`${p.name} bottle and box`} width={750} height={1000} />
        <Image className="alt" src={`/img/${p.slug}-3.jpg`} alt="" width={750} height={1000} />
        <span className="chip">{p.tag}</span>
      </div>
      <div className="card-info">
        <h3>{p.name}</h3>
        <span className="price">{aed(p.price)}</span>
      </div>
      <p>{p.line}</p>
    </Link>
  );
}
