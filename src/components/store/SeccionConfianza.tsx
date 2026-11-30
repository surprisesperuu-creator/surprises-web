"use client";

import { useEffect, useRef, useState } from "react";
import {
  BadgeCheck,
  Gift,
  HandCoins,
  Heart,
  MessageCircle,
  PlayCircle,
  Smartphone,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";

import { CONFIANZA, REDES } from "@/lib/store/home-content";

type Clave = (typeof CONFIANZA.cifras)[number]["clave"];
type ClaveGarantia = (typeof CONFIANZA.garantias)[number]["clave"];

const ICONO_CIFRA: Record<Clave, LucideIcon> = {
  regalos: Gift,
  anios: Sparkles,
  seguidores: Users,
  megusta: Heart,
};

const ICONO_GARANTIA: Record<ClaveGarantia, LucideIcon> = {
  contraentrega: HandCoins,
  pagos: Smartphone,
  whatsapp: MessageCircle,
};

/** 10000 → "10.000" (separador de miles peruano en textos de marketing). */
function miles(n: number): string {
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/** Número que sube desde 0 cuando entra en pantalla (respeta "reducir movimiento"). */
function Contador({ valor, prefijo, sufijo }: { valor: number; prefijo: string; sufijo: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [actual, setActual] = useState(valor);

  useEffect(() => {
    const el = ref.current;
    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || reducir || typeof IntersectionObserver === "undefined") return;

    let raf = 0;
    setActual(0);
    const obs = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        obs.disconnect();
        const inicio = performance.now();
        const duracion = 1800;
        const paso = (ahora: number) => {
          const t = Math.min(1, (ahora - inicio) / duracion);
          setActual(valor * (1 - Math.pow(1 - t, 3)));
          if (t < 1) raf = requestAnimationFrame(paso);
        };
        raf = requestAnimationFrame(paso);
      },
      { threshold: 0.1, rootMargin: "0px 0px -10% 0px" },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [valor]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefijo}
      {miles(actual)}
      {sufijo}
    </span>
  );
}

/** Bloque de confianza del Home: cifras reales, prueba en redes y garantías de pago. */
export function SeccionConfianza() {
  return (
    <section className="relative mt-16 w-full overflow-hidden bg-gradient-to-b from-white via-[#FFF7F9] to-[#FFF2F5] py-14 sm:mt-20 sm:py-20">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6">
        {/* Encabezado */}
        <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A01C46]">
            <BadgeCheck size={14} />
            Más de 5 años en el mercado
          </span>
          <h2 className="mt-4 font-display text-[30px] font-semibold leading-tight text-balance text-stone-900 sm:text-[44px]">
            Miles de sorpresas entregadas en Lima
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
            Desde hace más de 5 años armamos regalos a mano, uno por uno. No nos creas solo a nosotros:
            mira lo que dicen nuestras redes.
          </p>
        </div>

        {/* Cifras */}
        <div className="relative mt-10 overflow-hidden rounded-[32px] bg-gradient-to-br from-[#7A1734] via-[#A01C46] to-[#C1375D] p-6 text-white shadow-2xl shadow-[#7A1734]/25 sm:p-10">
          <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-white/10 blur-2xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-28 -left-16 size-72 rounded-full bg-[#F5BECC]/20 blur-3xl" />

          <dl className="relative grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:divide-x lg:divide-white/15">
            {CONFIANZA.cifras.map((c) => {
              const Icono = ICONO_CIFRA[c.clave];
              return (
                <div key={c.clave} className="flex flex-col items-center gap-2 text-center lg:px-4">
                  <span className="flex size-11 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/25">
                    <Icono size={20} />
                  </span>
                  <dd className="font-display text-[34px] font-bold leading-none sm:text-5xl">
                    <Contador valor={c.valor} prefijo={c.prefijo} sufijo={c.sufijo} />
                  </dd>
                  <dt className="text-xs font-medium text-white/80 sm:text-sm">{c.etiqueta}</dt>
                </div>
              );
            })}
          </dl>

          {/* Prueba pública */}
          <div className="relative mt-9 flex flex-col items-center gap-4 border-t border-white/15 pt-7 text-center lg:flex-row lg:justify-between lg:text-left">
            <p className="flex items-center gap-2 text-sm text-white/90">
              <PlayCircle size={18} className="hidden shrink-0 sm:block" />
              <span>
                Nuestro video más visto supera las <strong className="font-semibold text-white">{CONFIANZA.videoMasVisto} reproducciones</strong>.
                <span className="block text-xs text-white/65 sm:inline sm:pl-1">
                  Cifras públicas de @surprises_peru, {CONFIANZA.fechaCifras}.
                </span>
              </span>
            </p>
            <div className="grid w-full grid-cols-2 gap-3 sm:flex sm:w-auto sm:justify-center">
              <a href={REDES.tiktok} target="_blank" rel="noopener noreferrer" className="btn btn-claro btn-sm">
                Ver en TikTok
              </a>
              <a href={REDES.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-vidrio btn-sm">
                Ver en Instagram
              </a>
            </div>
          </div>
        </div>

        {/* Garantías */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {CONFIANZA.garantias.map((g, i) => {
            const Icono = ICONO_GARANTIA[g.clave];
            const destacado = i === 0;
            return (
              <div
                key={g.clave}
                className={`group flex items-center gap-4 rounded-[24px] border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                  destacado
                    ? "border-[#C1375D]/30 bg-white shadow-md shadow-[#C1375D]/10"
                    : "border-rose-100 bg-white/80 shadow-sm"
                }`}
              >
                <span
                  className={`flex size-14 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${
                    destacado ? "bg-[#C1375D] text-white" : "bg-rose-100 text-[#C1375D]"
                  }`}
                >
                  <Icono size={26} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-stone-900">{g.titulo}</h3>
                  <p className="text-xs leading-relaxed text-stone-600 sm:text-sm">{g.texto}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
