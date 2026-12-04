import Picture from "./Picture";

export function BrowserFrame({ image, alt, sizes, priority }: { image: string; alt: string; sizes: string; priority?: boolean }) {
  return (
    <div className="glass-frozen overflow-hidden rounded-xl p-1.5 shadow-device">
      <div aria-hidden="true" className="flex gap-1.5 px-2 pb-1.5 pt-0.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-2 w-2 rounded-full bg-slate-300" />
        ))}
      </div>
      <Picture name={image} alt={alt} sizes={sizes} priority={priority} className="aspect-[16/10] w-full rounded-lg object-cover object-top" />
    </div>
  );
}

export function PhoneFrame({ image, alt, className = "", priority }: { image: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <div className={`rounded-[2rem] border border-slate-700 bg-ink p-[5px] shadow-device ${className}`}>
      <Picture name={image} alt={alt} sizes="(min-width: 640px) 220px, 45vw" priority={priority} className="aspect-[390/844] w-full rounded-[1.65rem] object-cover object-top" />
    </div>
  );
}

/** One or two phones, the second set slightly behind and lower. */
export function PhonePair({ images, priority }: { images: { image: string; alt: string }[]; priority?: boolean }) {
  const [a, b] = images;
  return (
    <div className="flex items-end justify-center">
      <PhoneFrame {...a} priority={priority} className={`relative z-10 w-[min(46%,13rem)] ${b ? "" : "!w-[min(56%,13.5rem)]"}`} />
      {b && <PhoneFrame {...b} priority={priority} className="-ml-5 w-[min(40%,11.5rem)] translate-y-1" />}
    </div>
  );
}
