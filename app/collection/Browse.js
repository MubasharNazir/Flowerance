"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import Card from "@/components/Card";
import { perfumes, prices, aed } from "@/lib/data";

export default function Browse() {
  const initial = Number(useSearchParams().get("price")) || 0;
  const [price, setPrice] = useState(prices.includes(initial) ? initial : 0);
  const list = price ? perfumes.filter((p) => p.price === price) : perfumes;
  return (
    <>
      <div className="filters" role="group" aria-label="Filter by price">
        <button aria-pressed={price === 0} onClick={() => setPrice(0)}>All</button>
        {prices.map((n) => (
          <button key={n} aria-pressed={price === n} onClick={() => setPrice(n)}>{aed(n)}</button>
        ))}
        <span className="count">{list.length} fragrance{list.length === 1 ? "" : "s"}</span>
      </div>
      <div className="grid">{list.map((p) => <Card key={p.slug} p={p} />)}</div>
    </>
  );
}
