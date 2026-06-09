"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Input required name="name" placeholder="Name" autoComplete="name" />
        <Input required type="email" name="email" placeholder="Email" autoComplete="email" />
        <Input required type="tel" name="phone" placeholder="Phone" autoComplete="tel" />
        <Input required type="number" min={1} name="guests" placeholder="Guests" />
        <Input required type="date" name="checkin" aria-label="Check-in date" />
        <Input required type="date" name="checkout" aria-label="Check-out date" />
      </div>
      <Textarea name="message" placeholder="Message" />
      <Button type="submit" variant="gold">
        <Send className="h-4 w-4" /> Send Booking Request
      </Button>
      {submitted ? <p className="text-sm font-semibold text-secondary">Thank you. Your booking request has been captured.</p> : null}
    </form>
  );
}
