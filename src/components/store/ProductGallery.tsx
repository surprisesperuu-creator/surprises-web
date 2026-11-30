"use client";

/* eslint-disable @next/next/no-img-element -- fotos remotas de Cloudinary con zoom (ver AppImage) */
import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Expand, X, ZoomIn, ZoomOut } from "lucide-react";

import { AppImage } from "@/components/AppImage";

interface ProductGalleryProps {
  images: string[];
  alt: string;
  /** Etiqueta sobre la foto principal (p. ej. la categoría). */
  badge?: string | null;
}

const ZOOM = 2.5;

/**
 * Galería del detalle de producto.
 * - Foto principal grande; en computadora se acerca (lupa) al pasar el mouse.
 * - Al hacer clic o tocar se abre a pantalla completa: tocar = acercar/alejar,
 *   arrastrar = recorrer el detalle, deslizar = cambiar de foto, Esc = cerrar.
 */
export function ProductGallery({ images, alt, badge }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const [abierto, setAbierto] = useState(false);
  const [lupa, setLupa] = useState<{ x: number; y: number } | null>(null);
  const current = images[active] ?? images[0] ?? null;
  const total = images.length;

  const ir = useCallback(
    (paso: number) => setActive((i) => (total ? (i + paso + total) % total : 0)),
    [total],
  );

  const moverLupa = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    setLupa({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };

  return (
    <div>
      <div className="relative overflow-hidden rounded-[28px] border border-stone-200/80 bg-white shadow-sm">
        <div
          role="button"
          tabIndex={0}
          aria-label="Ampliar foto"
          onClick={() => current && setAbierto(true)}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && current && setAbierto(true)}
          onPointerMove={moverLupa}
          onPointerLeave={() => setLupa(null)}
          className="group relative flex aspect-[4/5] cursor-zoom-in items-center justify-center overflow-hidden bg-stone-100 sm:aspect-[5/6]"
        >
          {current ? (
            <img
              key={current}
              src={current}
              alt={alt}
              className="animate-fade-in size-full object-contain transition-transform duration-200 ease-out"
              style={
                lupa
                  ? { transform: `scale(${ZOOM})`, transformOrigin: `${lupa.x}% ${lupa.y}%` }
                  : { transform: "scale(1)" }
              }
              draggable={false}
            />
          ) : (
            <AppImage src={null} alt={alt} className="size-full" />
          )}

          <span className="pointer-events-none absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-stone-800 shadow-md backdrop-blur transition-opacity group-hover:opacity-0">
            <Expand className="size-3.5" />
            Toca para ampliar
          </span>

          {total > 1 && (
            <>
              <button
                type="button"
                aria-label="Foto anterior"
                onClick={(e) => {
                  e.stopPropagation();
                  ir(-1);
                }}
                className="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-stone-800 shadow-md transition hover:scale-110 sm:opacity-0 sm:group-hover:opacity-100"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Foto siguiente"
                onClick={(e) => {
                  e.stopPropagation();
                  ir(1);
                }}
                className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-stone-800 shadow-md transition hover:scale-110 sm:opacity-0 sm:group-hover:opacity-100"
              >
                <ChevronRight className="size-5" />
              </button>
              <span className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-stone-900/70 px-2.5 py-1 text-[11px] font-semibold text-white">
                {active + 1} / {total}
              </span>
            </>
          )}
        </div>
        {badge && (
          <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#A01C46] shadow-sm backdrop-blur">
            {badge}
          </span>
        )}
      </div>

      {total > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Ver foto ${index + 1} de ${total}`}
              aria-current={index === active}
              className={`size-16 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 bg-stone-100 transition-all sm:size-20 ${
                index === active
                  ? "scale-105 border-[#C1375D] shadow-md"
                  : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <AppImage src={src} alt={`${alt} (foto ${index + 1})`} className="size-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {abierto && current && createPortal(
        <VisorPantallaCompleta
          images={images}
          active={active}
          alt={alt}
          onCambiar={ir}
          onElegir={setActive}
          onCerrar={() => setAbierto(false)}
        />,
        document.body,
      )}
    </div>
  );
}

/** Visor a pantalla completa con zoom por toque/clic y arrastre. */
function VisorPantallaCompleta({
  images,
  active,
  alt,
  onCambiar,
  onElegir,
  onCerrar,
}: {
  images: string[];
  active: number;
  alt: string;
  onCambiar: (paso: number) => void;
  onElegir: (i: number) => void;
  onCerrar: () => void;
}) {
  // El zoom vale solo para la foto donde se activó: al cambiar de foto se ve completa.
  const [zoomEn, setZoomEn] = useState<number | null>(null);
  const zoom = zoomEn === active;
  const [origen, setOrigen] = useState({ x: 50, y: 50 });
  const inicio = useRef<{ x: number; y: number; t: number } | null>(null);
  const arrastro = useRef(false);
  const total = images.length;

  // Teclado y bloqueo del scroll de fondo.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCerrar();
      if (e.key === "ArrowRight") onCambiar(1);
      if (e.key === "ArrowLeft") onCambiar(-1);
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [onCambiar, onCerrar]);

  const punto = (e: ReactPointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return {
      x: Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)),
      y: Math.min(100, Math.max(0, ((e.clientY - r.top) / r.height) * 100)),
    };
  };

  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    inicio.current = { x: e.clientX, y: e.clientY, t: Date.now() };
    arrastro.current = false;
  };
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!inicio.current) {
      if (zoom && e.pointerType === "mouse") setOrigen(punto(e));
      return;
    }
    const dx = e.clientX - inicio.current.x;
    const dy = e.clientY - inicio.current.y;
    if (Math.abs(dx) > 8 || Math.abs(dy) > 8) arrastro.current = true;
    if (zoom) setOrigen(punto(e));
  };
  const onUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const ini = inicio.current;
    inicio.current = null;
    if (!ini) return;
    const dx = e.clientX - ini.x;
    // Deslizar para cambiar de foto (solo sin zoom).
    if (!zoom && arrastro.current && Math.abs(dx) > 50 && total > 1) {
      onCambiar(dx < 0 ? 1 : -1);
      return;
    }
    if (!arrastro.current) {
      setOrigen(punto(e));
      setZoomEn(zoom ? null : active);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${alt}: foto ${active + 1} de ${total}`}
      className="animate-fade-in fixed inset-0 z-[1000] flex flex-col bg-stone-950/95 backdrop-blur-sm"
    >
      <div className="flex items-center justify-between p-4 text-white">
        <span className="text-sm font-semibold">
          {active + 1} / {total}
        </span>
        <span className="hidden items-center gap-1.5 text-xs text-white/70 sm:flex">
          {zoom ? <ZoomOut className="size-4" /> : <ZoomIn className="size-4" />}
          {zoom ? "Mueve para ver el detalle · toca para alejar" : "Toca la foto para acercar"}
        </span>
        <button
          type="button"
          onClick={onCerrar}
          aria-label="Cerrar"
          className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
        >
          <X className="size-6" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-16">
        <div
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={() => (inicio.current = null)}
          className={`relative h-full w-full touch-none select-none overflow-hidden ${zoom ? "cursor-zoom-out" : "cursor-zoom-in"}`}
        >
          <div key={images[active]} className="animate-scale-in absolute inset-0">
            <img
              src={images[active]}
              alt={`${alt} (foto ${active + 1})`}
              draggable={false}
              className="absolute inset-0 m-auto max-h-full max-w-full object-contain transition-transform duration-300 ease-out"
              style={{ transform: zoom ? `scale(${ZOOM})` : "scale(1)", transformOrigin: `${origen.x}% ${origen.y}%` }}
            />
          </div>
        </div>

        {total > 1 && (
          <>
            <button
              type="button"
              aria-label="Foto anterior"
              onClick={() => onCambiar(-1)}
              className="absolute left-2 top-1/2 hidden size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25 sm:flex"
            >
              <ChevronLeft className="size-7" />
            </button>
            <button
              type="button"
              aria-label="Foto siguiente"
              onClick={() => onCambiar(1)}
              className="absolute right-2 top-1/2 hidden size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25 sm:flex"
            >
              <ChevronRight className="size-7" />
            </button>
          </>
        )}
      </div>

      {total > 1 && (
        <div className="flex justify-center gap-2 overflow-x-auto p-4">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => onElegir(i)}
              aria-label={`Ver foto ${i + 1}`}
              className={`size-14 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition ${
                i === active ? "border-white" : "border-transparent opacity-50 hover:opacity-100"
              }`}
            >
              <img src={src} alt="" className="size-full object-cover" />
            </button>
          ))}
        </div>
      )}
      <p className="pb-4 text-center text-xs text-white/60 sm:hidden">
        Toca para acercar · desliza para ver más fotos
      </p>
    </div>
  );
}
