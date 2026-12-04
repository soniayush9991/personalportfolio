import { ImageOff } from "lucide-react";
import { useState } from "react";
import images from "@/data/images.generated.json";

type Name = keyof typeof images;

interface Props {
  name: string;
  alt: string;
  sizes: string;
  className?: string;
  /** Set for above-the-fold images only. */
  priority?: boolean;
}

export default function Picture({ name, alt, sizes, className, priority }: Props) {
  const info = images[name as Name];
  const [failed, setFailed] = useState(false);

  if (!info || failed) {
    return (
      <span role="img" aria-label={alt} className={`grid min-h-32 place-items-center bg-surface-alt text-ink-muted ${className ?? ""}`}>
        <ImageOff aria-hidden="true" />
      </span>
    );
  }
  const largest = info.widths[info.widths.length - 1];
  return (
    <img
      src={`/img/${name}-${largest}.webp`}
      srcSet={info.widths.map((w) => `/img/${name}-${w}.webp ${w}w`).join(", ")}
      sizes={sizes}
      alt={alt}
      width={info.width}
      height={info.height}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
      {...(priority ? { fetchpriority: "high" } : {})}
    />
  );
}
