"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarDays, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { images, site } from "@/lib/site-data";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] overflow-hidden bg-forest text-white">
      <motion.img
        alt="Luxury nature retreat overlooking Nainital hills"
        className="absolute inset-0 h-full w-full object-cover"
        src={images.hero}
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 6, ease: "easeOut" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-forest/85" />
      <div className="container relative z-10 flex min-h-[60vh] flex-col justify-end pb-8 pt-36 md:min-h-[92vh] md:pb-48 lg:pb-44">
        <motion.div initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-gold">Luxury Boutique Homestay</p>
          <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-none text-balance md:text-7xl">
            Experience Tranquility at Lake Jungle House Nainital
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-8 text-white/82">{site.tagline}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" variant="gold">
              <Link href="/contact">Book Your Stay</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="#property">Explore Property</Link>
            </Button>
          </div>
        </motion.div>
      </div>
      <div className="relative z-10 pb-6 md:absolute md:inset-x-0 md:bottom-6 md:pb-0">
        <form className="container">
          <div className="glass grid gap-3 rounded-lg p-4 shadow-glass md:grid-cols-[1fr_1fr_0.8fr_auto]">
            {["Check-in", "Check-out"].map((label) => (
              <label key={label} className="rounded-md bg-white/75 p-3 text-forest dark:bg-white/10 dark:text-white">
                <span className="flex items-center gap-2 text-xs font-semibold uppercase text-muted-foreground">
                  <CalendarDays className="h-4 w-4" /> {label}
                </span>
                <input className="mt-1 w-full bg-transparent text-sm outline-none" type="date" aria-label={label} />
              </label>
            ))}
            <label className="rounded-md bg-white/75 p-3 text-forest dark:bg-white/10 dark:text-white">
              <span className="text-xs font-semibold uppercase text-muted-foreground">Guests</span>
              <select className="mt-1 w-full bg-transparent text-sm outline-none" aria-label="Guests">
                <option>2 Guests</option>
                <option>1 Guest</option>
                <option>3 Guests</option>
                <option>4 Guests</option>
              </select>
            </label>
            <Button className="h-full min-h-14" variant="gold">
              <Search className="h-4 w-4" /> Check Availability
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
