import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  copy,
  className
}: {
  eyebrow?: string;
  title: string;
  copy?: string;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto max-w-3xl text-center", className)}>
      {eyebrow ? <p className="text-sm font-semibold uppercase tracking-[0.28em] text-gold">{eyebrow}</p> : null}
      <h2 className="mt-3 font-serif text-4xl leading-tight text-balance md:text-6xl">{title}</h2>
      {copy ? <p className="mt-5 text-lg leading-8 text-muted-foreground">{copy}</p> : null}
    </div>
  );
}
