import Form from "./Form";
import Heading from "@/components/Section";
import { wa } from "@/lib/data";

export const metadata = {
  title: "Contact Us: Order Perfume on WhatsApp",
  description: "Ask about a scent, a gift or an order. Message Flowerance on WhatsApp at +971 56 459 9291. We deliver across all seven emirates.",
};

export default function Contact() {
  return (
    <>
      <section className="page-head">
        <div className="container"><Heading eyebrow="Contact" title="Contact us">Ask about a scent, a gift or an order.</Heading></div>
      </section>
      <section className="section tight">
        <div className="container split top">
          <div className="contact-info">
            <div><h3>WhatsApp</h3><p><a href={wa()} target="_blank" rel="noopener noreferrer">+971 56 459 9291</a></p></div>
            <div><h3>Where we serve</h3><p>All seven emirates across the United Arab Emirates.</p></div>
            <div><h3>Replies</h3><p>We answer personally on WhatsApp. Fill in the form and it opens a ready-made message to us.</p></div>
          </div>
          <Form />
        </div>
      </section>
    </>
  );
}
