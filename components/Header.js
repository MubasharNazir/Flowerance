"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { wa } from "@/lib/data";

const links = [["/", "Home"], ["/collection", "Collection"], ["/about", "About us"], ["/contact", "Contact us"]];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href) => (href === "/" ? path === "/" : path.startsWith(href));
  return (
    <header className="site-header">
      <div className="container bar">
        <Link href="/" className="logo" onClick={() => setOpen(false)}>Flowerance</Link>
        <button className="menu-btn" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
          <span className="sr">Menu</span><i /><i /><i />
        </button>
        <nav id="main-nav" data-open={open}>
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={active(href) ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <a className="btn btn-sm nav-cta" href={wa()} target="_blank" rel="noopener noreferrer">Order on WhatsApp</a>
        </nav>
      </div>
    </header>
  );
}
