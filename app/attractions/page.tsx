import type { Metadata } from "next";
import { AttractionGrid } from "@/components/attraction-grid";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Attractions",
  description: "Explore Nainital Lake, Snow View Point, Tibetan Market, Naina Devi Temple, Bara Bazaar, and Mall Road."
};

export default function AttractionsPage() {
  return (
    <>
      <section className="bg-forest pb-20 pt-36 text-white">
        <div className="container">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold">Attractions</p>
          <h1 className="mt-4 max-w-4xl font-serif text-5xl leading-tight md:text-7xl">Nainital landmarks close to your retreat.</h1>
        </div>
      </section>
      <section className="py-20">
        <div className="container">
          <SectionHeading title="Explore Nearby" copy="Lakeside walks, markets, viewpoints, temples, and classic town experiences are all within comfortable reach." />
          <div className="mt-12">
            <AttractionGrid />
          </div>
        </div>
      </section>
    </>
  );
}
