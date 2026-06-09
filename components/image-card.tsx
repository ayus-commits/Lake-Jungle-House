import { cn } from "@/lib/utils";

export function ImageCard({
  src,
  alt,
  label,
  className
}: {
  src: string;
  alt: string;
  label?: string;
  className?: string;
}) {
  return (
    <figure className={cn("image-sheen relative min-h-80 overflow-hidden rounded-lg", className)}>
      <img className="h-full w-full object-cover transition duration-700 hover:scale-105" src={src} alt={alt} />
      {label ? (
        <figcaption className="absolute bottom-4 left-4 rounded-md bg-forest/78 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
          {label}
        </figcaption>
      ) : null}
    </figure>
  );
}
