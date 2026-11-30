"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ArrowRight, Sparkles } from "lucide-react";

const COPOS = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  delay: `${(i * 0.7) % 6}s`,
  dur: `${7 + (i % 5)}s`,
  size: 4 + (i % 4) * 2,
}));

const sinSuscripcion = () => () => {};

/** Días que faltan para el 25 de diciembre (hora de Lima); null después de Navidad. */
function diasParaNavidad(): number | null {
  const lima = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Lima" }));
  const navidad = new Date(lima.getFullYear(), 11, 25);
  const hoy = new Date(lima.getFullYear(), lima.getMonth(), lima.getDate());
  const dias = Math.round((navidad.getTime() - hoy.getTime()) / 86400000);
  return dias >= 0 ? dias : null;
}

/** Banner lateral de Navidad: video corto del cuadro encendiéndose, nieve, destellos y cuenta regresiva. */
export function BannerNavidad({ href, desde }: { href: string; desde: string | null }) {
  // En el servidor no se muestra (evita desfase de fecha al hidratar); en el navegador, el día de Lima.
  const dias = useSyncExternalStore(sinSuscripcion, diasParaNavidad, () => null);

  return (
    <Link
      href={href}
      aria-label="Ver regalos de Navidad"
      className="group relative flex min-h-[460px] flex-col overflow-hidden rounded-[28px] bg-gradient-to-b from-[#7A1734] via-[#9E1C43] to-[#5c0f2a] p-5 text-white shadow-[0_20px_50px_-25px_rgba(90,15,45,0.8)] sm:p-6 lg:min-h-0"
    >
      {/* Nieve */}
      <span aria-hidden className="pointer-events-none absolute inset-0">
        {COPOS.map((c, i) => (
          <span
            key={i}
            className="nav-copo absolute -top-3 rounded-full bg-white/80"
            style={{ left: c.left, width: c.size, height: c.size, animationDelay: c.delay, animationDuration: c.dur }}
          />
        ))}
      </span>

      <div className="relative flex items-start justify-between gap-2">
        <span className="font-display text-[30px] font-bold leading-tight sm:text-[32px] xl:text-[34px]">
          Navidad <span className="whitespace-nowrap"><span className="italic text-[#FFD6E0]">2026</span>&nbsp;🎄</span>
        </span>
        {dias !== null && (
          <span className="shrink-0 rounded-2xl bg-white/15 px-3 py-1.5 text-center leading-tight ring-1 ring-white/30 backdrop-blur">
            <span className="block font-display text-2xl font-bold">{dias}</span>
            <span className="text-[10px] font-semibold uppercase tracking-wide text-white/80">{dias === 1 ? "día" : "días"}</span>
          </span>
        )}
      </div>
      <p className="relative mt-2 text-sm text-white/85">Regalos con sus fotos y lucecitas que se encienden ✨</p>

      {/* Cuadro completo, flotando, con destellos */}
      <div className="relative mx-auto mt-5 w-[74%] max-w-[270px] flex-1">
        <div className="nav-flotar relative overflow-hidden rounded-[18px] bg-white p-1.5 shadow-[0_25px_45px_-15px_rgba(0,0,0,0.6)] transition-transform duration-500 group-hover:rotate-[-2deg] group-hover:scale-[1.04]">
          {/* Video corto: el cuadro gira y se encienden sus luces (del video viral de la tienda) */}
          <video
            src="/videos/navidad-cuadro.mp4"
            poster="/videos/navidad-cuadro.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Cuadro 3D navideño girando y encendiendo sus luces"
            className="aspect-[3/4] w-full rounded-[13px] bg-stone-200 object-cover"
          />
        </div>
        <Sparkles className="nav-brillo absolute -right-3 -top-3 text-[#FFE08A]" size={26} />
        <Sparkles className="nav-brillo absolute -left-4 top-1/3 text-white" size={18} style={{ animationDelay: "0.8s" }} />
        <Sparkles className="nav-brillo absolute -bottom-2 right-2 text-[#FFD6E0]" size={20} style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="relative mt-5 flex items-center justify-between gap-3">
        {desde && (
          <span className="leading-tight">
            <span className="block text-[11px] uppercase tracking-wide text-white/70">Desde</span>
            <span className="font-display text-2xl font-bold">{desde}</span>
          </span>
        )}
        <span className="btn btn-claro btn-sm ml-auto">
          Ver regalos de Navidad
          <ArrowRight size={15} />
        </span>
      </div>
    </Link>
  );
}
