"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useState } from "react";
import { navItems, site } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/15 bg-forest/80 text-white backdrop-blur-xl">
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="max-w-56 font-serif text-2xl leading-none tracking-normal">
          {site.name}
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium text-white/78 transition hover:text-gold",
                pathname === item.href && "text-gold"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Button
            aria-label="Toggle color theme"
            className="h-10 w-10 px-0"
            variant="outline"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <Sun className="h-4 w-4 dark:hidden" />
            <Moon className="hidden h-4 w-4 dark:block" />
          </Button>
          <Button asChild variant="gold">
            <Link href={site.bookingUrl}>Book Your Stay</Link>
          </Button>
        </div>
        <Button
          aria-label="Open menu"
          className="h-10 w-10 px-0 lg:hidden"
          variant="outline"
          onClick={() => setOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </Button>
      </div>
      {open ? (
        <div className="fixed inset-0 z-50 bg-forest p-6 text-white lg:hidden">
          <div className="flex items-center justify-between">
            <span className="font-serif text-2xl">{site.name}</span>
            <Button aria-label="Close menu" className="h-10 w-10 px-0" variant="outline" onClick={() => setOpen(false)}>
              <X className="h-5 w-5" />
            </Button>
          </div>
          <nav className="mt-12 grid gap-5" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-2xl font-medium" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
