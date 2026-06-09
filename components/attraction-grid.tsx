import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { featuredAttractions } from "@/lib/site-data";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function AttractionGrid({ compact = false }: { compact?: boolean }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {featuredAttractions.map((attraction) => (
        <Card key={attraction.title} className="group overflow-hidden transition hover:-translate-y-1 hover:border-gold/60">
          <div className="relative aspect-[4/3] overflow-hidden">
            <img
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              src={attraction.image}
              alt={attraction.title}
            />
            <span className="absolute left-4 top-4 rounded-md bg-gold px-3 py-1 text-sm font-semibold text-forest">
              {attraction.distance}
            </span>
          </div>
          <div className="p-5">
            <h3 className="text-2xl font-semibold">{attraction.title}</h3>
            <p className="mt-3 leading-7 text-muted-foreground">{attraction.description}</p>
            {!compact ? (
              <Button asChild className="mt-5" variant="ghost">
                <Link href="/contact">
                  <MapPin className="h-4 w-4" /> Learn More <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            ) : null}
          </div>
        </Card>
      ))}
    </div>
  );
}
