import type { Metadata } from "next";
import Link from "next/link";
import { dining, images } from "@/lib/site-data";
import { ImageCard } from "@/components/image-card";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Dining",
  description: "Restaurant overview, signature dishes, local cuisine, international cuisine, and private dining experiences."
};

export default function DiningPage() {
  return (
    <>
      <section className="bg-forest pb-20 pt-36 text-white">
        <div className="container">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold">Dining</p>
          <h1 className="mt-4 max-w-4xl font-serif text-5xl leading-tight md:text-7xl">Fine dining shaped by hill flavors and intimate service.</h1>
        </div>
      </section>
      <section className="py-20">
        <div className="container grid gap-10 lg:grid-cols-2">
          <ImageCard src={images.dining} alt="Restaurant table setting" label="Restaurant Overview" />
          <div>
            <SectionHeading className="text-left" title="Culinary Delights at Lake Jungle House Nainital" copy="Menus balance comfort, local character, and elegant presentation for slow breakfasts, relaxed dinners, and celebratory private meals." />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {dining.map((item) => (
                <div key={item} className="rounded-lg border border-border bg-card p-4 font-semibold">{item}</div>
              ))}
            </div>
            <Button asChild className="mt-8" variant="gold">
              <Link href="/contact">Plan Private Dining</Link>
            </Button>
          </div>
        </div>
        <div className="container mt-16 grid gap-5 md:grid-cols-2">
          <ImageCard src={images.candle} alt="Private candlelight dining" label="Candlelight Dining" />
          <ImageCard src={images.terrace} alt="Outdoor scenic dining terrace" label="Scenic Dining" />
        </div>
      </section>
    </>
  );
}
