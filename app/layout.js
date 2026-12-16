import Link from "next/link";
import { Marcellus, Jost } from "next/font/google";
import Header from "@/components/Header";
import { wa } from "@/lib/data";
import "./globals.css";

const serif = Marcellus({ weight: "400", subsets: ["latin"], variable: "--serif" });
const sans = Jost({ subsets: ["latin"], variable: "--sans" });

export const metadata = {
  title: {
    default: "Flowerance | Signature Perfumes in the UAE from AED 59",
    template: "%s | Flowerance",
  },
  description: "Seven perfumes with their own name, artwork and character, each in a gift-ready black box. From AED 59, delivered across the UAE. Order on WhatsApp.",
};

export const viewport = { width: "device-width", initialScale: 1 };

export default function Layout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <footer className="site-footer">
          <div className="container foot-grid">
            <div>
              <span className="logo">Flowerance</span>
              <p className="foot-tag">Smell out loud.</p>
              <p className="foot-small">Distinctive perfumes, each with its own name, artwork and personality.</p>
            </div>
            <div>
              <h4>Explore</h4>
              <Link href="/">Home</Link>
              <Link href="/collection">Collection</Link>
              <Link href="/about">About us</Link>
              <Link href="/contact">Contact us</Link>
            </div>
            <div>
              <h4>Get in touch</h4>
              <p>United Arab Emirates</p>
              <a href={wa()} target="_blank" rel="noopener noreferrer">WhatsApp +971 56 459 9291</a>
              <p className="foot-small">We reply personally.</p>
            </div>
          </div>
          <div className="container foot-bottom">
            <span>© 2026 Flowerance. All rights reserved.</span>
            <span>Prices in AED</span>
          </div>
        </footer>
        <a className="float" href={wa()} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
      </body>
    </html>
  );
}
