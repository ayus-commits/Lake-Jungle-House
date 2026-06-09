import Link from "next/link";
import { ArrowRight, MapPinned, Utensils } from "lucide-react";
import { AttractionGrid } from "@/components/attraction-grid";
import { FadeUp } from "@/components/animated";
import { Gallery } from "@/components/gallery";
import { Hero } from "@/components/hero";
import { ImageCard } from "@/components/image-card";
import { LuxuryCardGrid } from "@/components/luxury-card-grid";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { attractions, highlights, images, reasons } from "@/lib/site-data";

export default function HomePage() {
  return (
    <>
      <Hero />
      <section id="property" className="py-24">
        <div className="container grid items-center gap-12 lg:grid-cols-2">
          <FadeUp>
            <ImageCard src={images.lake} alt="Nainital lake and surrounding mountains" label="Nainital, Uttarakhand" />
          </FadeUp>
          <FadeUp delay={0.08}>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold">About The Retreat</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-6xl">A private nature hideaway with boutique luxury.</h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Experience tranquility at Lake Jungle House Nainital, where forest calm, scenic beauty, and polished comfort come together for couples, solo travelers, and nature lovers. Every stay is shaped around privacy, warm hospitality, and unhurried mountain living.
            </p>
            <Button asChild className="mt-8" variant="secondary">
              <Link href="/rooms">Discover Rooms <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </FadeUp>
        </div>
      </section>
      <section className="bg-muted/50 py-24">
        <div className="container">
          <SectionHeading eyebrow="Property Highlights" title="Everything Needed For A Seamless Stay" />
          <div className="mt-12">
            <LuxuryCardGrid items={highlights} />
          </div>
        </div>
      </section>
      <section className="py-24">
        <div className="container">
          <SectionHeading eyebrow="Why Choose Us" title="Luxury With The Quiet Of The Jungle" />
          <div className="mt-12 grid gap-4 md:grid-cols-5">
            {reasons.map((reason) => (
              <Card key={reason.title} className="bg-forest text-white">
                <CardContent className="p-5">
                  <reason.icon className="h-7 w-7 text-gold" />
                  <h3 className="mt-5 text-lg font-semibold">{reason.title}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-forest py-24 text-white">
        <div className="container grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <FadeUp>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold">Dining Experience</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-6xl">Culinary Delights at Lake Jungle House Nainital</h2>
            <p className="mt-6 text-lg leading-8 text-white/76">
              Enjoy refined comfort food, local Kumaoni inspiration, international favorites, and intimate private candlelight dining for special evenings.
            </p>
            <Button asChild className="mt-8" variant="gold">
              <Link href="/dining"><Utensils className="h-4 w-4" /> Explore Dining</Link>
            </Button>
          </FadeUp>
          <FadeUp delay={0.08}>
            <div className="grid gap-4 sm:grid-cols-2">
              <ImageCard className="min-h-96" src={images.dining} alt="Fine dining table setting" label="Restaurant Showcase" />
              <ImageCard className="min-h-96 sm:mt-12" src={images.candle} alt="Private candlelight dinner" label="Private Dining" />
            </div>
          </FadeUp>
        </div>
      </section>
      <section className="py-24">
        <div className="container">
          <SectionHeading eyebrow="Gallery" title="A Visual Story Of Comfort, Lake Air, And Forest Calm" />
          <div className="mt-12">
            <Gallery />
          </div>
        </div>
      </section>
      <section className="bg-muted/50 py-24">
        <div className="container">
          <SectionHeading eyebrow="Nearby Attractions" title="Nainital Favorites Within Easy Reach" />
          <div className="mt-12 grid gap-3 md:grid-cols-3">
            {attractions.map((item) => (
              <div key={item.title} className="group rounded-lg border border-border bg-card p-4 transition hover:-translate-y-1 hover:border-gold">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold">{item.title}</h3>
                  <span className="rounded-md bg-gold/20 px-2 py-1 text-xs font-semibold text-forest dark:text-gold">{item.distance}</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 overflow-hidden rounded-lg border border-border">
            <iframe
              title="Lake Jungle House Nainital map"
              className="h-80 w-full"
              loading="lazy"
              src="https://www.google.com/maps?q=Nainital%20Uttarakhand%20India&output=embed"
            />
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="secondary">
              <Link href="/attractions"><MapPinned className="h-4 w-4" /> View Attraction Guide</Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="py-24">
        <div className="container">
          <SectionHeading eyebrow="Featured" title="Explore More Around The Retreat" />
          <div className="mt-12">
            <AttractionGrid compact />
          </div>
        </div>
      </section>
    </>
  );
}
