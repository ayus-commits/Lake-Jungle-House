import { Baby, ReceiptText } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function Policies() {
  return (
    <section className="bg-muted/55 py-20">
      <div className="container grid gap-5 md:grid-cols-2">
        <Card>
          <CardContent>
            <Baby className="h-8 w-8 text-gold" />
            <h2 className="mt-4 font-serif text-3xl">Children & Extra Beds</h2>
            <ul className="mt-5 grid gap-3 text-muted-foreground">
              <li>Infants (0-0 years): Free using existing bedding.</li>
              <li>Cot may incur additional charges.</li>
              <li>Children may require extra beds.</li>
              <li>Extra beds depend on room type.</li>
              <li>Group bookings of more than 5 rooms may have different policies.</li>
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <ReceiptText className="h-8 w-8 text-gold" />
            <h2 className="mt-4 font-serif text-3xl">Tax Notice</h2>
            <p className="mt-5 leading-8 text-muted-foreground">
              Any government tax changes will be applicable and charged during checkout.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
