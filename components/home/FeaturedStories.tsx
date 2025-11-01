import React from "react";
import { Button } from "../ui/Button";
import type { FeaturedStory } from "../../types";
import { XIcon } from "../icons/XIcon";
import { ChevronLeftIcon } from "../icons/ChevronLeftIcon";
import { ChevronRightIcon } from "../icons/ChevronRightIcon";
import { GraduationCapIcon } from "../icons/GraduationCapIcon";
import { CalendarDaysIcon } from "../icons/CalendarDaysIcon";


type Props = { 
  items: FeaturedStory[]; 
  autoplayMs?: number;
  onNavigateToModule: (slug: string) => void;
  onNavigateToEvent: (slug: string) => void;
};

export function FeaturedStories({ items, autoplayMs = 6000, onNavigateToModule, onNavigateToEvent }: Props) {
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState<number>(0);
  const progressRef = React.useRef<number>(0); // 0..1
  const [progress, setProgress] = React.useState(0);

  // keyboard nav in overlay
  React.useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, active, items.length]);

  // autoplay in overlay
  React.useEffect(() => {
    if (!open) return;
    const start = performance.now();
    let raf = 0;
    const loop = (t: number) => {
      const elapsed = t - start;
      const p = Math.min(1, elapsed / autoplayMs);
      progressRef.current = p;
      setProgress(p);
      if (p >= 1) {
        go(1);
      } else {
        raf = requestAnimationFrame(loop);
      }
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [open, active, autoplayMs]);

  function go(delta: number) {
    setProgress(0);
    progressRef.current = 0;
    setActive(i => (i + delta + items.length) % items.length);
  }

  // basic swipe (pointer events)
  const startX = React.useRef<number | null>(null);
  function onPointerDown(e: React.PointerEvent) { startX.current = e.clientX; }
  function onPointerUp(e: React.PointerEvent) {
    if (startX.current == null) return;
    const dx = e.clientX - startX.current;
    if (dx > 50) go(-1);
    else if (dx < -50) go(1);
    startX.current = null;
  }

  if (!items?.length) return null;

  const openAt = (idx: number) => { setActive(idx); setOpen(true); setProgress(0); };

  return (
    <div className="w-full">
      {/* Rings row */}
      <div className="flex items-center gap-3 overflow-x-auto py-2 -mx-4 px-4" aria-label="Stories en avant">
        {items.map((it, i) => (
          <button
            key={it.id}
            className="shrink-0 outline-none focus-visible:ring-2 ring-offset-2 rounded-full"
            aria-label={`Ouvrir la story: ${it.title}`}
            onClick={() => openAt(i)}
          >
            <div className="relative h-16 w-16 sm:h-20 sm:w-20 rounded-full p-0.5 bg-gradient-to-tr from-[#E67E22] to-[#F1C40F]">
              <div className="h-full w-full rounded-full bg-white/95 p-1">
                <img
                  src={it.imageUrl ?? "/placeholder-1x1.png"}
                  alt=""
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
            </div>
            <div className="mt-1 w-16 sm:w-20 text-[11px] text-center line-clamp-1 text-muted-foreground">{it.title}</div>
          </button>
        ))}
      </div>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/90 text-white"
          role="dialog"
          aria-modal="true"
          aria-label="Stories à la une"
        >
          {/* bars top */}
          <div className="absolute left-0 right-0 top-0 px-4 pt-3 flex gap-1">
            {items.map((_, i) => (
              <div key={i} className="h-1 flex-1 rounded bg-white/20 overflow-hidden">
                <div
                  className={`h-full ${i < active ? "w-full" : i > active ? "w-0" : ""} bg-white`}
                  style={i === active ? { width: `${progress * 100}%`, transition: "width 100ms linear" } : undefined}
                />
              </div>
            ))}
          </div>

          {/* close */}
          <button
            className="absolute top-3 right-3 rounded-full bg-white/10 hover:bg-white/20 p-2 focus-visible:ring-2 z-20"
            aria-label="Fermer"
            onClick={() => setOpen(false)}
          >
            <XIcon className="h-5 w-5" />
          </button>

          {/* content */}
          <div
            className="h-full w-full flex items-center justify-center select-none"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
          >
            <button
              aria-label="Précédent"
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 hover:bg-white/20 p-2 focus-visible:ring-2 z-20"
              onClick={() => go(-1)}
            >
              <ChevronLeftIcon className="h-6 w-6" />
            </button>

            <div className="w-full max-w-4xl px-4">
              <div className="relative aspect-[9/16] sm:aspect-[16/9] mx-auto rounded-2xl overflow-hidden bg-black/20">
                {/* image background */}
                {items[active].imageUrl ? (
                  <img
                    src={items[active].imageUrl!}
                    alt={`Visuel pour la story: ${items[active].title}`}
                    className="absolute inset-0 h-full w-full object-cover opacity-80"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0E6251] to-[#2C3E50]" />
                )}

                {/* info */}
                <div className="absolute inset-0 p-4 sm:p-6 flex flex-col justify-end bg-gradient-to-t from-black/60 via-black/30 to-transparent">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-flex items-center text-xs bg-white/90 text-[#0E6251] rounded-full px-2 py-1 font-semibold">
                      <GraduationCapIcon className="h-3.5 w-3.5 mr-1" /> Module
                    </span>
                    {items[active].dateISO && (
                      <span className="inline-flex items-center text-xs bg-black/40 text-white rounded-full px-2 py-1">
                        <CalendarDaysIcon className="h-3.5 w-3.5 mr-1" /> {items[active].dateISO}
                      </span>
                    )}
                  </div>

                  <h2 className="text-lg sm:text-2xl font-semibold drop-shadow">{items[active].title}</h2>
                  {items[active].subtitle && (
                    <p className="mt-1 text-sm sm:text-base text-white/90 line-clamp-3">{items[active].subtitle}</p>
                  )}

                  <div className="mt-3 flex gap-2 flex-wrap">
                    <Button
                      size="sm"
                      className="rounded-2xl"
                      onClick={() => onNavigateToModule(items[active].ctaTo)}
                      aria-label="Ouvrir le module"
                    >
                      <GraduationCapIcon className="h-4 w-4 mr-2" />
                      {items[active].ctaLabel}
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      className="rounded-2xl"
                      onClick={() => onNavigateToEvent(items[active].eventSlug)}
                    >
                      Voir l’événement
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <button
              aria-label="Suivant"
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 hover:bg-white/20 p-2 focus-visible:ring-2 z-20"
              onClick={() => go(1)}
            >
              <ChevronRightIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
