import type { Metadata } from "next";
import { experiences, images } from "@/lib/site-data";
import { ImageCard } from "@/components/image-card";
import { LuxuryCardGrid } from "@/components/luxury-card-grid";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Experiences",
  description: "Nature walks, lake exploration, Mall Road visits, local culture, photography opportunities, and scenic viewpoints."
};

export default function ExperiencesPage() {
  return (
    <>
      <section className="bg-forest pb-20 pt-36 text-white">
        <div className="container grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold">Experiences</p>
            <h1 className="mt-4 font-serif text-5xl leading-tight md:text-7xl">Unhurried days around lake, forest, and culture.</h1>
          </div>
          <ImageCard src={images.forest} alt="Forest trail near Nainital" label="Nature Walks" />
        </div>
      </section>
      <section className="py-20">
        <div className="container">
          <SectionHeading title="Curated Nainital Moments" copy="Choose quiet trails, local markets, lakeside exploration, or photography-friendly viewpoints with guidance from hosts who know the hill town well." />
          <div className="mt-12">
            <LuxuryCardGrid items={experiences} />
          </div>
        </div>
      </section>
    </>
  );
}
