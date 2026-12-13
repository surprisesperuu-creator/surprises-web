"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { ArrowRight, Check, Megaphone } from "lucide-react";

import { WhatsAppIcon } from "@/components/cart/WhatsAppIcon";

import { formatPrice } from "@/lib/format";
import { buildWhatsAppUrl } from "@/lib/store/whatsapp";
import {
  FECHA_PREVENTA,
  PRODUCTOS_PREVENTA,
  ahoraReloj,
  preventaActiva,
  suscribirReloj,
  tiempoRestante,
  type ProductoPreventa,
} from "@/lib/store/preventa";

const BRILLOS = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 41) % 100}%`,
  top: `${(i * 23) % 100}%`,
  delay: `${(i * 0.45) % 5}s`,
  size: 3 + (i % 3) * 2,
}));

/** Se activa una sola vez cuando el elemento entra en pantalla. */
function useEnVista<T extends Element>(margen = "-12% 0px") {
  // Ref de callback: observa el elemento cuando de verdad existe (el comunicado se monta después de hidratar).
  const [nodo, setNodo] = useState<T | null>(null);
  const [visto, setVisto] = useState(false);
  useEffect(() => {
    if (!nodo) return;
    const io = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          setVisto(true);
          io.disconnect();
        }
      },
      { rootMargin: margen }
    );
    io.observe(nodo);
    return () => io.disconnect();
  }, [nodo, margen]);
  return [setNodo, visto] as const;
}

/** Precio que baja del normal al de preventa (contador) cuando la tarjeta se ve. */
function PrecioAnimado({ normal, preventa, activo, retraso }: { normal: number; preventa: number; activo: boolean; retraso: number }) {
  const [valor, setValor] = useState(normal);
  const [listo, setListo] = useState(false);
  useEffect(() => {
    if (!activo) return;
    let raf = 0;
    const inicio = performance.now() + retraso + 550; // primero se tacha el precio normal
    const dur = 900;
    const paso = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - inicio) / dur));
      const e = 1 - (1 - k) ** 3;
      setValor(Math.round(normal - (normal - preventa) * e));
      if (k < 1) raf = requestAnimationFrame(paso);
      else setListo(true);
    };
    raf = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf);
  }, [activo, normal, preventa, retraso]);

  return (
    <div className="flex flex-col items-center gap-1">
      <span className="relative text-sm font-semibold text-stone-400">
        Antes {formatPrice(normal)}
        <span
          aria-hidden
          className="prev-tachar absolute left-[-4%] top-1/2 h-[2px] w-[108%] origin-left -rotate-6 rounded bg-[#C1375D]"
          style={{ animationPlayState: activo ? "running" : "paused", animationDelay: `${retraso + 150}ms` }}
        />
      </span>
      <span
        className={`prev-precio relative font-display text-[40px] font-bold leading-none text-[#A01C46] sm:text-[44px] ${listo ? "prev-precio-listo" : ""}`}
        aria-label={`Precio de preventa ${formatPrice(preventa)}`}
      >
        {formatPrice(valor)}
      </span>
      <span
        className={`rounded-full bg-[#FFE4EC] px-3 py-1 text-xs font-bold text-[#A01C46] transition-all duration-500 ${listo ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}
      >
        Ahorras {formatPrice(normal - preventa)} 🎁
      </span>
    </div>
  );
}

function TarjetaPreventa({ p, i, href }: { p: ProductoPreventa; i: number; href: string | null }) {
  const [ref, visto] = useEnVista<HTMLDivElement>();
  const retraso = i * 160;
  const mensaje = `Hola 👋 Quiero el "${p.nombre}" a precio de preventa (${formatPrice(p.preventa)}) 🎄`;
  const whatsapp = buildWhatsAppUrl(mensaje);

  return (
    <div
      ref={ref}
      className={`prev-tarjeta group relative flex flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_18px_40px_-22px_rgba(90,15,45,0.7)] ${visto ? "prev-tarjeta-visible" : ""}`}
      style={{ animationDelay: `${retraso}ms` }}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-rose-50">
        <Image
          src={p.foto}
          alt={p.nombre}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 420px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#A01C46] shadow">
          {p.etiqueta}
        </span>
        {/* Sello de descuento girando */}
        <span
          className={`prev-sello absolute right-2 top-2 flex size-[74px] flex-col items-center justify-center rounded-full bg-[#C1375D] text-white shadow-lg ring-4 ring-white/70 ${visto ? "prev-sello-visible" : ""}`}
          style={{ animationDelay: `${retraso + 1300}ms` }}
        >
          <span className="text-[9px] font-bold uppercase tracking-wider">Preventa</span>
          <span className="font-display text-lg font-bold leading-none">-S/{p.normal - p.preventa}</span>
        </span>
        <span aria-hidden className="prev-reflejo pointer-events-none absolute inset-0" />
      </div>

      <div className="flex flex-1 flex-col items-center gap-3 p-4 text-center">
        <h3 className="font-display text-lg font-semibold leading-tight text-stone-900">{p.nombre}</h3>
        <ul className="flex flex-col gap-1 text-left text-[13px] leading-snug text-stone-600">
          {p.incluye.map((linea) => (
            <li key={linea} className="flex gap-1.5">
              <Check className="mt-0.5 size-3.5 shrink-0 text-[#C1375D]" />
              {linea}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-1">
          <PrecioAnimado normal={p.normal} preventa={p.preventa} activo={visto} retraso={retraso} />
        </div>
        {whatsapp && (
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-latido w-full gap-2 text-[15px]"
            aria-label={`Pedir ${p.nombre} por WhatsApp a ${formatPrice(p.preventa)}`}
          >
            <WhatsAppIcon className="size-5" /> Pídelo por WhatsApp
          </a>
        )}
        {href && (
          <Link href={href} className="-mt-1 flex items-center gap-1 text-xs font-semibold text-[#A01C46] hover:underline">
            Ver detalles del producto <ArrowRight className="size-3.5" />
          </Link>
        )}
      </div>
    </div>
  );
}

function Cuenta({ valor, etiqueta }: { valor: number; etiqueta: string }) {
  const txt = String(valor).padStart(2, "0");
  return (
    <span className="flex min-w-[62px] flex-col items-center rounded-2xl bg-white/12 px-2 py-2 ring-1 ring-white/25 backdrop-blur sm:min-w-[74px]">
      <span key={txt} className="prev-giro font-display text-[28px] font-bold leading-none tabular-nums sm:text-[34px]">
        {txt}
      </span>
      <span className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-white/75">{etiqueta}</span>
    </span>
  );
}

/**
 * Comunicado especial de la preventa: cuenta regresiva y los 4 productos con su precio de preventa
 * (el precio normal se tacha y el de preventa baja con un contador). Se oculta solo al terminar la preventa.
 */
export function ComunicadoPreventa({ enlaces }: { enlaces: Record<string, string> }) {
  // En el servidor no se pinta (evita desfase de hora al hidratar).
  const ahora = useSyncExternalStore(suscribirReloj, ahoraReloj, () => 0);
  const [ref, visto] = useEnVista<HTMLDivElement>("0px");
  if (!ahora || !preventaActiva(ahora)) return null;
  const t = tiempoRestante(ahora);
  const waGeneral = buildWhatsAppUrl(`Hola 👋 Quiero aprovechar la preventa de Navidad 🎄 (válida hasta el ${FECHA_PREVENTA}). ¿Me ayudan a separar mi regalo?`);

  return (
    <section id="preventa" className="mx-auto w-full max-w-[1280px] scroll-mt-40 px-4 pt-6 sm:px-6 sm:pt-10">
      <div
        ref={ref}
        className={`prev-caja relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#5c0f2a] via-[#A01C46] to-[#C1375D] px-4 pb-6 pt-8 text-white shadow-[0_30px_60px_-30px_rgba(90,15,45,0.9)] sm:px-8 sm:pb-10 sm:pt-12 ${visto ? "prev-caja-visible" : ""}`}
      >
        {/* Brillos y lazo de fondo */}
        <span aria-hidden className="pointer-events-none absolute inset-0">
          {BRILLOS.map((b, i) => (
            <span
              key={i}
              className="prev-brillo absolute rounded-full bg-white"
              style={{ left: b.left, top: b.top, width: b.size, height: b.size, animationDelay: b.delay }}
            />
          ))}
        </span>
        <span aria-hidden className="conf-flotar-lento pointer-events-none absolute -left-24 -top-24 size-80 rounded-full bg-[#F5BECC]/25 blur-3xl" />
        <span aria-hidden className="conf-flotar pointer-events-none absolute -bottom-28 -right-16 size-96 rounded-full bg-[#FFD6E0]/20 blur-3xl" />
        <span aria-hidden className="pointer-events-none absolute inset-y-0 left-[18%] w-6 bg-white/[0.06]" />
        <span aria-hidden className="pointer-events-none absolute inset-x-0 top-[38%] h-6 bg-white/[0.06]" />

        <div className="relative flex flex-col items-center text-center">
          <span className="prev-chip flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#A01C46] shadow-lg">
            <Megaphone className="prev-megafono size-4" /> Comunicado especial
          </span>
          <h2 className="prev-titulo mt-4 font-display text-[34px] font-bold leading-[1.05] sm:text-5xl">
            Precios de <span className="prev-brillo-texto italic">preventa</span> 🎄
          </h2>
          <p className="mt-3 max-w-[560px] text-sm text-white/85 sm:text-base">
            Separa tu regalo de Navidad a precio especial. <strong className="text-white">Solo hasta el {FECHA_PREVENTA}</strong>;
            después vuelven a su precio normal.
          </p>

          <div className="mt-5 flex items-center gap-2 sm:gap-3" role="timer" aria-label="Tiempo que queda de preventa">
            <Cuenta valor={t.dias} etiqueta={t.dias === 1 ? "día" : "días"} />
            <Cuenta valor={t.horas} etiqueta="horas" />
            <Cuenta valor={t.minutos} etiqueta="min" />
            <Cuenta valor={t.segundos} etiqueta="seg" />
          </div>
        </div>

        <div className="relative mt-8 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {PRODUCTOS_PREVENTA.map((p, i) => (
            <TarjetaPreventa key={p.id} p={p} i={i} href={(p.enTienda && enlaces[p.enTienda]) || null} />
          ))}
        </div>

        {waGeneral && (
          <div className="relative mt-8 flex flex-col items-center gap-2 text-center">
            <p className="font-display text-xl font-semibold sm:text-2xl">¿Quieres separar el tuyo? 🎁</p>
            <a href={waGeneral} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-latido btn-xl gap-2.5 px-8">
              <WhatsAppIcon className="size-6" /> Pídelo por WhatsApp
            </a>
          </div>
        )}

        <p className="relative mt-6 text-center text-xs text-white/75">
          Precios de preventa válidos hasta el {FECHA_PREVENTA} a las 11:59 p. m. (hora de Lima).
        </p>
      </div>
    </section>
  );
}
