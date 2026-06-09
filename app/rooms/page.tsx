import type { Metadata } from "next";
import Link from "next/link";
import { Check, CalendarCheck } from "lucide-react";
import { Gallery } from "@/components/gallery";
import { ImageCard } from "@/components/image-card";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { images, rooms } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Rooms & Stay",
  description: "Boutique luxury rooms with nature views, premium interiors, luxury bedding, and high-speed Wi-Fi in Nainital."
};

export default function RoomsPage() {
  return (
    <>
      <section className="bg-forest pb-20 pt-36 text-white">
        <div className="container grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold">Rooms & Stay</p>
            <h1 className="mt-4 font-serif text-5xl leading-tight md:text-7xl">Boutique rooms made for quiet luxury.</h1>
            <p className="mt-6 text-lg leading-8 text-white/76">
              Premium interiors, restful bedding, mountain air, and the privacy of a nature retreat close to Nainital's lake district.
            </p>
          </div>
          <ImageCard src={images.room} alt="Luxury boutique room at Lake Jungle House" label="Boutique Luxury Room" />
        </div>
      </section>
      <section className="py-20">
        <div className="container grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <Card>
            <CardContent>
              <h2 className="font-serif text-3xl">Room Details</h2>
              <div className="mt-6 grid gap-4">
                {rooms.map((item) => (
                  <span key={item} className="flex items-center gap-3 text-muted-foreground">
                    <Check className="h-5 w-5 text-gold" /> {item}
                  </span>
                ))}
              </div>
              <Button asChild className="mt-8 w-full" variant="gold">
                <Link href="/contact"><CalendarCheck className="h-4 w-4" /> Book This Stay</Link>
              </Button>
            </CardContent>
          </Card>
          <div>
            <SectionHeading className="text-left" title="Gallery & Amenities" copy="Open the image gallery for a closer look at the rooms, dining areas, and scenic spaces around the property." />
            <div className="mt-8">
              <Gallery />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
