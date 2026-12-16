"use client";
import { useState } from "react";
import Image from "next/image";

export default function Gallery({ slug, name }) {
  const [n, setN] = useState(1);
  return (
    <div className="gallery">
      <Image src={`/img/${slug}-${n}.jpg`} alt={`${name}, photo ${n}`} width={900} height={1200} priority />
      <div>
        {[1, 2, 3].map((i) => (
          <button key={i} onClick={() => setN(i)} aria-pressed={i === n} aria-label={`Show photo ${i}`}>
            <Image src={`/img/${slug}-${i}.jpg`} alt="" width={90} height={120} />
          </button>
        ))}
      </div>
    </div>
  );
}
