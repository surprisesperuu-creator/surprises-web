"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import { BellRing, X } from "lucide-react";

import { formatPrice } from "@/lib/format";
import {
  FECHA_PREVENTA,
  PRODUCTOS_PREVENTA,
  ahoraReloj,
  preventaActiva,
  suscribirReloj,
  tiempoRestante,
} from "@/lib/store/preventa";

const CLAVE = "aviso-preventa-cerrado";
const DESDE = Math.min(...PRODUCTOS_PREVENTA.map((p) => p.preventa));
const dos = (n: number) => String(n).padStart(2, "0");

/**
 * Notificación de preventa que entra al abrir la tienda: campana que suena, precio "desde",
 * fecha límite y cuenta regresiva. Se cierra con la X (no vuelve en esa visita) y desaparece
 * sola cuando termina la preventa.
 */
export function AvisoPreventa() {
  const ahora = useSyncExternalStore(suscribirReloj, ahoraReloj, () => 0);
  const [estado, setEstado] = useState<"oculto" | "entrando" | "visible" | "saliendo">("oculto");
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    let cerrado = false;
    try {
      cerrado = sessionStorage.getItem(CLAVE) === "1";
    } catch {
      /* sin almacenamiento: se muestra igual */
    }
    if (cerrado) return;
    const a = window.setTimeout(() => setEstado("entrando"), 1100);
    const b = window.setTimeout(() => setEstado("visible"), 1800);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
  }, []);

  if (!ahora || !preventaActiva(ahora) || estado === "oculto") return null;
  const t = tiempoRestante(ahora);

  const cerrar = () => {
    setEstado("saliendo");
    try {
      sessionStorage.setItem(CLAVE, "1");
    } catch {
      /* nada */
    }
    window.setTimeout(() => setEstado("oculto"), 420);
  };

  const verPrecios = () => {
    if (pathname === "/") document.getElementById("preventa")?.scrollIntoView({ behavior: "smooth", block: "start" });
    else router.push("/#preventa");
    cerrar();
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className={`aviso-preventa fixed bottom-4 left-3 right-[84px] z-[60] sm:bottom-6 sm:left-6 sm:right-auto sm:w-[380px] ${
        estado === "saliendo" ? "aviso-salir" : "aviso-entrar"
      }`}
    >
      <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#7A1734] via-[#A01C46] to-[#C1375D] p-3.5 pr-9 text-white shadow-[0_20px_45px_-15px_rgba(90,15,45,0.85)] ring-1 ring-white/20 sm:p-4 sm:pr-10">
        <span aria-hidden className="aviso-reflejo pointer-events-none absolute inset-0" />
        <button
          type="button"
          onClick={cerrar}
          aria-label="Cerrar aviso de preventa"
          className="absolute right-2 top-2 flex size-7 cursor-pointer items-center justify-center rounded-full bg-white/15 transition-colors hover:bg-white/30"
        >
          <X className="size-4" />
        </button>

        <div className="relative flex items-start gap-3">
          <span className="relative mt-0.5 flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-[#C1375D] shadow-md">
            <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-white/60" />
            <BellRing className="aviso-campana relative size-5" />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFD6E0]">🎄 Preventa activa</p>
            <p className="mt-0.5 font-display text-[19px] font-bold leading-tight sm:text-xl">
              Precios especiales desde{" "}
              <span className="aviso-precio ml-0.5 inline-block origin-left whitespace-nowrap text-[#FFE4EC]">{formatPrice(DESDE)}</span>
            </p>
            <p className="mt-1 text-[12.5px] leading-snug text-white/90">
              Disponible <strong className="text-white">únicamente hasta el {FECHA_PREVENTA}</strong>.
            </p>
          </div>
        </div>

        <div className="relative mt-3 flex items-center justify-between gap-2">
          <span className="flex items-center gap-1 rounded-full bg-black/20 px-2.5 py-1 font-mono text-[12px] font-semibold tabular-nums ring-1 ring-white/15">
            ⏳ {t.dias > 0 && `${t.dias}d `}
            {dos(t.horas)}:{dos(t.minutos)}:{dos(t.segundos)}
          </span>
          <button type="button" onClick={verPrecios} className="btn btn-claro btn-xs px-3.5">
            Ver precios
          </button>
        </div>

        {/* Barra que se vacía: cuánto queda del día de hoy de preventa */}
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-white/15">
          <span className="aviso-barra block h-full bg-[#FFD6E0]" style={{ width: `${Math.max(4, ((t.ms % 86400000) / 86400000) * 100)}%` }} />
        </span>
      </div>
    </div>
  );
}
