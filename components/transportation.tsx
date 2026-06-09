import { routes } from "@/lib/site-data";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent } from "@/components/ui/card";

export function Transportation() {
  return (
    <section className="py-20">
      <div className="container">
        <SectionHeading
          eyebrow="Getting Here"
          title="Scenic Routes Into Nainital"
          copy="Plan your arrival with comfortable hill drives from the nearest major airports."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {routes.map((route) => (
            <Card key={route.title}>
              <CardContent>
                <route.icon className="h-9 w-9 text-gold" />
                <h3 className="mt-5 text-2xl font-semibold">{route.title}</h3>
                <p className="mt-3 text-muted-foreground">{route.distance}</p>
                <p className="mt-1 text-lg font-semibold text-secondary">{route.time}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
