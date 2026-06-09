"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { images } from "@/lib/site-data";
import { Button } from "@/components/ui/button";

const galleryImages = [
  { src: images.room, alt: "Boutique luxury bedroom" },
  { src: images.lake, alt: "Nainital lake view" },
  { src: images.dining, alt: "Elegant dining table" },
  { src: images.forest, alt: "Forest around the retreat" },
  { src: images.candle, alt: "Private candlelight dining" },
  { src: images.terrace, alt: "Mountain terrace seating" }
];

export function Gallery() {
  const [active, setActive] = useState<(typeof galleryImages)[number] | null>(null);

  return (
    <>
      <div className="grid gap-4 md:grid-cols-3">
        {galleryImages.map((image, index) => (
          <button
            key={image.alt}
            className={index === 0 ? "group aspect-[4/3] overflow-hidden rounded-lg md:col-span-2 md:row-span-2" : "group aspect-[4/3] overflow-hidden rounded-lg"}
            onClick={() => setActive(image)}
            aria-label={`Open ${image.alt}`}
          >
            <img className="h-full w-full object-cover transition duration-700 group-hover:scale-105" src={image.src} alt={image.alt} />
          </button>
        ))}
      </div>
      {active ? (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/88 p-4" role="dialog" aria-modal="true">
          <Button aria-label="Close gallery" className="absolute right-5 top-5 h-10 w-10 px-0" variant="outline" onClick={() => setActive(null)}>
            <X className="h-5 w-5" />
          </Button>
          <img className="max-h-[86vh] w-full max-w-5xl rounded-lg object-contain" src={active.src} alt={active.alt} />
        </div>
      ) : null}
    </>
  );
}
