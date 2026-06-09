import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { navItems, site } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="bg-forest text-white">
      <div className="container grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <h2 className="font-serif text-3xl">{site.name}</h2>
          <p className="mt-4 max-w-md text-white/72">{site.tagline}</p>
          <div className="mt-6 flex gap-3">
            <Link aria-label="Instagram" href="#" className="rounded-md border border-white/20 p-2 hover:text-gold">
              <Instagram className="h-5 w-5" />
            </Link>
            <Link aria-label="Facebook" href="#" className="rounded-md border border-white/20 p-2 hover:text-gold">
              <Facebook className="h-5 w-5" />
            </Link>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase text-gold">Explore</h3>
          <div className="mt-4 grid gap-3">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-white/72 hover:text-gold">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase text-gold">Contact</h3>
          <div className="mt-4 grid gap-3 text-white/72">
            <span className="flex gap-3"><Phone className="h-5 w-5 text-gold" /> {site.phone}</span>
            <span className="flex gap-3"><Mail className="h-5 w-5 text-gold" /> {site.email}</span>
            <span className="flex gap-3"><MapPin className="h-5 w-5 text-gold" /> {site.address}</span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm text-white/60">
        © 2026 Lake Jungle House Nainital. All rights reserved.
      </div>
    </footer>
  );
}
