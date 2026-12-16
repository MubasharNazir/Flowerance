"use client";
import { perfumes, wa } from "@/lib/data";

export default function Form() {
  function send(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    window.location.href = wa(`Name: ${f.name}\nEmirate: ${f.emirate}\nPerfume: ${f.perfume}\n${f.message}`);
  }
  return (
    <form onSubmit={send}>
      <label>Your name<input name="name" required /></label>
      <label>Emirate
        <select name="emirate">
          {["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Umm Al Quwain", "Ras Al Khaimah", "Fujairah"].map((x) => <option key={x}>{x}</option>)}
        </select>
      </label>
      <label>Perfume
        <select name="perfume">
          {["Not sure yet", ...perfumes.map((p) => p.name), "Secret Wish"].map((x) => <option key={x}>{x}</option>)}
        </select>
      </label>
      <label>Message<textarea name="message" rows={4} /></label>
      <button className="btn">Continue to WhatsApp</button>
    </form>
  );
}
