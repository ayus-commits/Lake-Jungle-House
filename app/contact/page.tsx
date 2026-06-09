import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { Policies } from "@/components/policies";
import { Transportation } from "@/components/transportation";
import { Card, CardContent } from "@/components/ui/card";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact & Booking",
  description: "Send a booking request, view contact information, location map, transport details, and stay policies."
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-forest pb-20 pt-36 text-white">
        <div className="container">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold">Contact & Booking</p>
          <h1 className="mt-4 max-w-4xl font-serif text-5xl leading-tight md:text-7xl">Reserve your private nature retreat.</h1>
        </div>
      </section>
      <section className="py-20">
        <div className="container grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <Card>
            <CardContent>
              <h2 className="font-serif text-4xl">Booking Request</h2>
              <p className="mt-3 text-muted-foreground">Share your dates and guest details. The reservations team will respond with availability.</p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </CardContent>
          </Card>
          <div className="grid gap-5">
            <Card>
              <CardContent>
                <h2 className="font-serif text-3xl">Contact Information</h2>
                <div className="mt-6 grid gap-4 text-muted-foreground">
                  <span className="flex gap-3"><Phone className="h-5 w-5 text-gold" /> {site.phone}</span>
                  <span className="flex gap-3"><Mail className="h-5 w-5 text-gold" /> {site.email}</span>
                  <span className="flex gap-3"><MapPin className="h-5 w-5 text-gold" /> {site.address}</span>
                </div>
              </CardContent>
            </Card>
            <div className="overflow-hidden rounded-lg border border-border">
              <iframe
                title="Lake Jungle House Nainital map"
                className="h-80 w-full"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3865.4960896811845!2d79.4545358759322!3d29.392807275258253!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a0a1004799bded%3A0x2cf2a82b547a5b85!2sLake%20Jungle%20House!5e1!3m2!1sen!2sin!4v1780996254247!5m2!1sen!2sin"
              />
            </div>
          </div>
        </div>
      </section>
      <Transportation />
      <Policies />
    </>
  );
}
