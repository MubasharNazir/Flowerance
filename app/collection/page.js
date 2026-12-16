import { Suspense } from "react";
import Heading from "@/components/Section";
import Browse from "./Browse";

export const metadata = { title: "Collection | Flowerance" };

export default function Collection() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <Heading eyebrow="Shop" title="Our collection">Seven fragrances, each with its own character. Open one to see the bottle and box.</Heading>
        </div>
      </section>
      <section className="section tight">
        <div className="container">
          <Suspense fallback={null}><Browse /></Suspense>
        </div>
      </section>
    </>
  );
}
