import type { LucideIcon } from "lucide-react";
import { FadeUp } from "@/components/animated";
import { Card, CardContent } from "@/components/ui/card";

export function LuxuryCardGrid({
  items
}: {
  items: { title: string; description?: string; icon: LucideIcon }[];
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <FadeUp key={item.title} delay={index * 0.04}>
          <Card className="h-full transition hover:-translate-y-1 hover:border-gold/60">
            <CardContent>
              <item.icon className="h-8 w-8 text-gold" />
              <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
              {item.description ? <p className="mt-3 leading-7 text-muted-foreground">{item.description}</p> : null}
            </CardContent>
          </Card>
        </FadeUp>
      ))}
    </div>
  );
}
