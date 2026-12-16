import Link from "next/link";
import Image from "next/image";
import Card from "@/components/Card";
import Heading from "@/components/Section";
import { perfumes, wa, aed } from "@/lib/data";

const features = [
  ["Made to stand out", "Every fragrance has its own name, artwork and personality, so no two bottles feel alike."],
  ["Ready to gift", "Each bottle arrives in a black presentation box, ready to keep or to give."],
  ["Personal service", "Talk to a real person on WhatsApp, from first question to confirmed order."],
  ["Prices for every wish", `Fragrances from ${aed(59)}, ${aed(99)} and ${aed(149)}, so there is a Flowerance for every budget.`],
];

const faqs = [
  ["How do I place an order?", "Choose a perfume, tap Order on WhatsApp and send us the message. We reply with availability and delivery details."],
  ["Do you deliver across the UAE?", "Yes. We serve customers across the Emirates and confirm delivery details with you on WhatsApp."],
  ["How do I pay?", "We confirm the available payment options with you in the WhatsApp chat before your order is finalised."],
  ["Can I order a perfume as a gift?", "Of course. Every bottle comes in a black presentation box, and you can tell us it is a gift when you message us."],
  ["Not sure which one to choose?", "Message us. Tell us what you like and we will point you to the right bottle."],
];

export default function Home() {
  const featured = perfumes.filter((p) => ["de-platinum", "scentiment", "mysterious", "above-the-sky"].includes(p.slug));
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Perfumes in the UAE</span>
            <h1>Fragrance that arrives before you do</h1>
            <p>Discover the Flowerance collection, made for evenings in the Emirates and every day in between. From {aed(59)}.</p>
            <div className="actions">
              <Link className="btn" href="/collection">Shop the collection</Link>
              <a className="btn btn-ghost" href={wa()} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
            </div>
            <ul className="hero-points">
              <li>7 signature scents</li>
              <li>Gift-ready black box</li>
              <li>Order on WhatsApp</li>
            </ul>
          </div>
          <div className="hero-img">
            <Image src="/img/de-platinum-3.jpg" alt="De Platinum held against city lights" width={900} height={1350} priority />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Heading eyebrow="Featured" title="Best-loved fragrances">Four favourites to start with. Hover a bottle to see it in the box.</Heading>
          <div className="grid">{featured.map((p) => <Card key={p.slug} p={p} />)}</div>
        </div>
      </section>

      <section className="section tight">
        <div className="container">
          <a className="banner" href={wa("Hello, I'd like to know about Secret Wish.")} target="_blank" rel="noopener noreferrer">
            <Image src="/img/secret-wish.jpg" alt="Secret Wish by Flowerance. Ask on WhatsApp" width={1600} height={533} />
          </a>
        </div>
      </section>

      <section className="section alt">
        <div className="container split">
          <Image className="photo" src="/img/7-oclock-2.jpg" alt="7 O'Clock in its presentation box" width={900} height={1350} />
          <div>
            <span className="eyebrow">About us</span>
            <h2>A perfume should be noticed and remembered</h2>
            <p>Flowerance began with a simple idea: fragrance should have character. Every bottle carries its own name, artwork and mood, so you can choose the one that feels like you.</p>
            <p>We serve customers across the UAE and answer every message personally on WhatsApp.</p>
            <Link className="btn" href="/about">Our story</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Heading eyebrow="Why Flowerance" title="Made with character, sold with care" center />
          <div className="features">
            {features.map(([t, d], i) => (
              <div key={t} className="feature"><span className="num">0{i + 1}</span><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container">
          <Heading eyebrow="Find your price" title="Three price points, one collection" center>Browse by what you want to spend.</Heading>
          <div className="tiers">
            {[59, 99, 149].map((n) => (
              <Link key={n} href={`/collection?price=${n}`} className="tier">
                <span className="tier-price">{aed(n)}</span>
                <span>{perfumes.filter((p) => p.price === n).map((p) => p.name).join(" · ")}</span>
                <b>View these →</b>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Heading eyebrow="How it works" title="Ordering is simple" center />
          <ol className="steps">
            <li><b>Choose</b>Pick the bottle that catches your eye.</li>
            <li><b>Message</b>Send us its name on WhatsApp.</li>
            <li><b>Confirm</b>We reply with availability and delivery details.</li>
          </ol>
        </div>
      </section>

      <section className="section alt">
        <div className="container faq-wrap">
          <Heading eyebrow="Questions" title="Good to know" />
          <div className="faq">
            {faqs.map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Link className="banner" href="/collection/de-platinum">
            <Image src="/img/de-platinum-banner.jpg" alt="De Platinum: smell out loud" width={1183} height={791} />
          </Link>
        </div>
      </section>
    </>
  );
}
