import Image from "next/image";
import Link from "next/link";
import Heading from "@/components/Section";
import { wa } from "@/lib/data";

export const metadata = {
  title: "Our Story: Perfumes with Character",
  description: "Flowerance makes perfumes to be noticed and remembered, each with its own name, artwork and black presentation box. Serving all seven emirates.",
};

const values = [
  ["Character first", "We name and design each fragrance as its own personality, never a copy of the one before."],
  ["Presented with care", "A black presentation box turns every bottle into something worth keeping or giving."],
  ["Personal, always", "No call centres. You message us on WhatsApp and a real person answers."],
];

export default function About() {
  return (
    <>
      <section className="page-head">
        <div className="container"><Heading eyebrow="About us" title="About Flowerance">We believe a perfume should be noticed and remembered.</Heading></div>
      </section>

      <section className="section tight">
        <div className="container split">
          <Image className="photo" src="/img/7-oclock-2.jpg" alt="7 O'Clock in its presentation box" width={900} height={1350} />
          <div>
            <h2>Our story</h2>
            <p>Every Flowerance fragrance has its own name, artwork and personality, so you can choose the one that feels like you.</p>
            <p>Each bottle sits in a black presentation box, ready to keep or to give. From the bold bull of De Platinum to the pop-art colour of Scentiment, the collection is built to be seen as well as worn.</p>
            <p>We serve customers in the UAE and answer personally on WhatsApp.</p>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container">
          <Heading eyebrow="What we stand for" title="Our values" center />
          <div className="features three">
            {values.map(([t, d], i) => (
              <div key={t} className="feature"><span className="num">0{i + 1}</span><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split reverse">
          <Image className="photo" src="/img/chase-me-2.jpg" alt="Chase Me by Flowerance" width={1000} height={1500} />
          <div>
            <span className="eyebrow">Serving the UAE</span>
            <h2>From Dubai to Fujairah</h2>
            <p>We deliver across all seven emirates. Tell us where you are and we will confirm delivery details with you directly.</p>
            <a className="btn" href={wa("Hello Flowerance, I'd like to know about delivery.")} target="_blank" rel="noopener noreferrer">Ask about delivery</a>
          </div>
        </div>
      </section>

      <section className="section cta">
        <div className="container center-text">
          <h2>Find the scent that feels like you</h2>
          <p>Seven fragrances, from AED 59.</p>
          <Link className="btn" href="/collection">Explore the collection</Link>
        </div>
      </section>
    </>
  );
}
