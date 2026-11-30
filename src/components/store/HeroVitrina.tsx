"use client";

/* eslint-disable @next/next/no-img-element -- fotos de Cloudinary ya optimizadas con miniatura() */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

import { formatPrice } from "@/lib/format";
import { miniatura } from "@/lib/store/home-content";

export interface ItemVitrina {
  nombre: string;
  etiqueta: string;
  foto: string;
  href: string;
  precio: number | null;
}

const AUTO_MS = 3400;

/**
 * Mazo de tarjetas tipo polaroid que rota solo: la del frente muestra el
 * producto completo con su nombre y precio; las de atrás asoman a los lados.
 * Se puede tocar una tarjeta lateral, usar las flechas o deslizar.
 */
export function HeroVitrina({ items }: { items: ItemVitrina[] }) {
  const [actual, setActual] = useState(0);
  const [pausa, setPausa] = useState(false);
  const toque = useRef<number | null>(null);
  const n = items.length;

  useEffect(() => {
    if (pausa || n < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setActual((i) => (i + 1) % n), AUTO_MS);
    return () => window.clearInterval(t);
  }, [pausa, n]);

  if (n === 0) return null;
  const ir = (paso: number) => setActual((i) => (i + paso + n) % n);

  return (
    <div
      className="relative mx-auto w-full max-w-[520px]"
      onMouseEnter={() => setPausa(true)}
      onMouseLeave={() => setPausa(false)}
      onTouchStart={(e) => {
        toque.current = e.touches[0].clientX;
        setPausa(true);
      }}
      onTouchEnd={(e) => {
        if (toque.current !== null) {
          const dx = e.changedTouches[0].clientX - toque.current;
          if (Math.abs(dx) > 40) ir(dx < 0 ? 1 : -1);
        }
        toque.current = null;
      }}
    >
      {/* Mazo */}
      <div className="relative mx-auto aspect-[3/4] w-[62%] sm:w-[60%]">
        {items.map((item, i) => {
          const pos = (i - actual + n) % n;
          const lado = pos === 1 ? 1 : pos === n - 1 ? -1 : 0;
          const frente = pos === 0;
          const visible = frente || lado !== 0;
          const transform = frente
            ? "translateX(0) rotate(0deg) scale(1)"
            : lado !== 0
              ? `translateX(${lado * 50}%) rotate(${lado * 8}deg) scale(0.82)`
              : "translateX(0) rotate(0deg) scale(0.6)";
          const contenido = (
            <div className="relative h-full overflow-hidden rounded-[22px] bg-white p-2 shadow-[0_25px_50px_-20px_rgba(90,15,45,0.55)] ring-1 ring-black/5">
              <div className="relative h-full overflow-hidden rounded-[16px] bg-stone-100">
                <img
                  src={miniatura(item.foto, 600, 800)}
                  alt={item.nombre}
                  loading={i < 3 ? "eager" : "lazy"}
                  draggable={false}
                  className={`size-full object-cover transition-transform duration-[4000ms] ease-out ${frente ? "scale-[1.06]" : "scale-100"}`}
                />
                <span className="absolute left-2.5 top-2.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#A01C46] shadow-sm">
                  {item.etiqueta}
                </span>
                {frente && (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-3 pt-10 text-white">
                    <p className="line-clamp-2 font-display text-[15px] font-semibold leading-tight sm:text-base">{item.nombre}</p>
                    <div className="mt-1.5 flex items-center justify-between gap-2">
                      {item.precio !== null && (
                        <span className="font-display text-lg font-bold">{formatPrice(item.precio)}</span>
                      )}
                      <span className="ml-auto flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-[#A01C46]">
                        Ver <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
          return (
            <div
              key={item.nombre}
              className="absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
              style={{ transform, opacity: visible ? 1 : 0, zIndex: frente ? 30 : visible ? 20 : 10, filter: frente ? "none" : "saturate(0.85)" }}
              aria-hidden={!frente}
            >
              {frente ? (
                <Link href={item.href} className="block h-full" aria-label={`Ver ${item.nombre}`}>
                  {contenido}
                </Link>
              ) : (
                <button
                  type="button"
                  tabIndex={visible ? 0 : -1}
                  onClick={() => setActual(i)}
                  className="block h-full w-full cursor-pointer"
                  aria-label={`Mostrar ${item.nombre}`}
                >
                  {contenido}
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Controles */}
      <div className="mt-5 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => ir(-1)}
          aria-label="Anterior"
          className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-white text-[#A01C46] shadow-md transition hover:scale-110"
        >
          <ChevronLeft size={18} />
        </button>
        <div className="flex items-center gap-1.5">
          {items.map((item, i) => (
            <button
              key={item.nombre}
              type="button"
              onClick={() => setActual(i)}
              aria-label={`Ver ${item.nombre}`}
              className={`h-2 cursor-pointer rounded-full transition-all duration-500 ${i === actual ? "w-7 bg-[#C1375D]" : "w-2 bg-[#C1375D]/25 hover:bg-[#C1375D]/50"}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => ir(1)}
          aria-label="Siguiente"
          className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-white text-[#A01C46] shadow-md transition hover:scale-110"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
