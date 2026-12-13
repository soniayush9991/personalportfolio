import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useRef, useState } from "react";
import type { Shot } from "@/data/types";
import images from "@/data/images.generated.json";
import Picture from "./Picture";

const isTall = (name: string) => {
  const i = images[name as keyof typeof images];
  return !!i && i.height > i.width * 1.5;
};

export default function Gallery({ shots }: { shots: Shot[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const shot = shots[index];
  const step = (d: number) => setIndex((i) => (i + d + shots.length) % shots.length);

  return (
    <>
      <ul className={`grid gap-4 ${shots.length > 2 && shots.every((s) => isTall(s.image)) ? "sm:grid-cols-3" : shots.length > 1 ? "sm:grid-cols-2" : ""}`}>
        {shots.map((s, i) => (
          <li key={s.image}>
            <figure>
              <button
                type="button"
                onClick={() => {
                  setIndex(i);
                  dialog.current?.showModal();
                }}
                className="group relative block w-full overflow-hidden rounded-xl border border-line bg-surface-alt"
                aria-label={`Enlarge: ${s.alt}`}
              >
                <Picture
                  name={s.image}
                  alt=""
                  sizes="(min-width: 640px) 420px, 92vw"
                  className={isTall(s.image) ? "mx-auto h-96 w-auto object-contain py-3" : "aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"}
                />
                <span aria-hidden="true" className="glass absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-lg">
                  <Expand size={16} />
                </span>
              </button>
              <figcaption className="mt-2 text-xs leading-relaxed text-ink-soft">{s.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-label="Image viewer"
        className="m-auto max-h-[92dvh] w-[min(72rem,94vw)] overflow-auto rounded-2xl bg-surface p-3"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        <div className="flex items-center justify-between gap-3 pb-3">
          <p className="text-sm font-medium text-ink-soft">{shot.caption}</p>
          <div className="flex shrink-0 gap-2">
            {shots.length > 1 && (
              <>
                <button type="button" className="grid h-11 w-11 place-items-center rounded-lg border border-line" aria-label="Previous image" onClick={() => step(-1)}>
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button type="button" className="grid h-11 w-11 place-items-center rounded-lg border border-line" aria-label="Next image" onClick={() => step(1)}>
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </>
            )}
            <button type="button" className="grid h-11 w-11 place-items-center rounded-lg border border-line" aria-label="Close image viewer" onClick={() => dialog.current?.close()}>
              <X size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
        <Picture key={shot.image} name={shot.image} alt={shot.alt} sizes="94vw" className="mx-auto h-auto max-h-[76dvh] w-auto max-w-full rounded-lg object-contain" />
      </dialog>
    </>
  );
}
