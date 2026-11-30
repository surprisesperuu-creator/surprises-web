"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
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

/** Corazones que suben junto al celular, como los "me gusta" de TikTok. */
const CORAZONES = [
  { left: "8%", delay: 0, dx: "-30px", size: 22, color: "#fff" },
  { left: "78%", delay: 0.7, dx: "26px", size: 18, color: "#F5BECC" },
  { left: "40%", delay: 1.4, dx: "-12px", size: 26, color: "#ff3b6b" },
  { left: "90%", delay: 2.1, dx: "-34px", size: 16, color: "#fff" },
  { left: "20%", delay: 2.8, dx: "18px", size: 20, color: "#F5BECC" },
  { left: "62%", delay: 3.5, dx: "30px", size: 24, color: "#ff3b6b" },
];

/** Retraso de entrada en milisegundos. */
function d(ms: number): CSSProperties {
  return { transitionDelay: `${ms}ms`, animationDelay: `${ms}ms` };
}

/** 10000 → "10.000" (separador de miles peruano en textos de marketing). */
function miles(n: number): string {
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/** Número que sube desde 0 cuando `activo` pasa a true (respeta "reducir movimiento"). */
function Contador({ valor, prefijo, sufijo, activo }: { valor: number; prefijo: string; sufijo: string; activo: boolean }) {
  const [actual, setActual] = useState(valor);

  useEffect(() => {
    if (!activo || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const inicio = performance.now();
    const duracion = 2000;
    const paso = (ahora: number) => {
      const t = Math.min(1, (ahora - inicio) / duracion);
      setActual(valor * (1 - Math.pow(1 - t, 3)));
      if (t < 1) raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf);
  }, [activo, valor]);

  return (
    <span className="tabular-nums">
      {prefijo}
      {miles(actual)}
      {sufijo}
    </span>
  );
}

/** Bloque de confianza del Home: cifras reales, captura del TikTok, mensaje del equipo y garantías. */
export function SeccionConfianza() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [escribiendo, setEscribiendo] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // El equipo "escribe" un momento y luego aparece su mensaje.
  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => setEscribiendo(false), 1900);
    return () => clearTimeout(t);
  }, [visible]);

  return (
    <section
      ref={ref}
      className={`relative mt-16 w-full overflow-hidden bg-gradient-to-b from-white via-[#FFF7F9] to-[#FFF2F5] py-14 sm:mt-20 sm:py-20 ${
        visible ? "conf-visible" : ""
      }`}
    >
      {/* Fondo vivo */}
      <div aria-hidden className="conf-flotar-lento pointer-events-none absolute -left-24 top-10 size-72 rounded-full bg-[#F5BECC]/40 blur-3xl" />
      <div aria-hidden className="conf-flotar pointer-events-none absolute -right-24 bottom-0 size-80 rounded-full bg-[#FFD6E0]/50 blur-3xl" />

      <div className="relative mx-auto w-full max-w-[1280px] px-4 sm:px-6">
        {/* Encabezado */}
        <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <span className="conf-oculto inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A01C46] shadow-sm ring-1 ring-rose-100">
            <span className="conf-pulso size-2 rounded-full bg-[#C1375D]" />
            Más de 5 años en el mercado
          </span>
          <h2
            className="conf-oculto mt-4 font-display text-[32px] font-semibold leading-tight text-balance text-stone-900 sm:text-[48px]"
            style={d(120)}
          >
            Miles de sorpresas entregadas en <span className="italic text-[#C1375D]">Lima</span> 💗
          </h2>
          <p className="conf-oculto mt-3 text-sm leading-relaxed text-stone-600 sm:text-base" style={d(220)}>
            Desde hace más de 5 años armamos regalos a mano, uno por uno. No nos creas solo a nosotros:
            mira lo que dicen nuestras redes.
          </p>
        </div>

        {/* Tarjeta: cifras + mensaje del equipo + captura del TikTok */}
        <div
          className="conf-oculto conf-fondo-vivo relative mt-10 overflow-hidden rounded-[32px] bg-[linear-gradient(120deg,#6B1230,#A01C46,#C1375D,#8E1A3F)] p-6 text-white shadow-2xl shadow-[#7A1734]/30 sm:p-10"
          style={d(300)}
        >
          <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-white/10 blur-2xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-28 -left-16 size-72 rounded-full bg-[#F5BECC]/20 blur-3xl" />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-16">
            <div>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-8">
                {CONFIANZA.cifras.map((c, i) => {
                  const Icono = ICONO_CIFRA[c.clave];
                  return (
                    <div
                      key={c.clave}
                      className="conf-oculto flex flex-col items-center gap-2 text-center lg:items-start lg:text-left"
                      style={d(420 + i * 120)}
                    >
                      <span className="flex size-11 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/25">
                        <Icono size={20} />
                      </span>
                      <dd className="font-display text-[34px] font-bold leading-none sm:text-5xl">
                        <Contador valor={c.valor} prefijo={c.prefijo} sufijo={c.sufijo} activo={visible} />
                      </dd>
                      <dt className="text-xs font-medium text-white/80 sm:text-sm">{c.etiqueta}</dt>
                    </div>
                  );
                })}
              </dl>

              {/* Mensaje del equipo (cercanía) */}
              <div className="conf-oculto mt-9 flex items-end gap-3" style={d(900)}>
                <span className="relative shrink-0">
                  <span className="flex size-12 items-center justify-center overflow-hidden rounded-full bg-white ring-2 ring-white/60">
                    <Image src="/surprises.png" alt="" width={48} height={48} className="size-10 object-contain" />
                  </span>
                  <span className="absolute bottom-0 right-0 size-3.5 rounded-full bg-[#25D366] ring-2 ring-[#A01C46]" />
                </span>
                <div className="min-h-[76px] max-w-[440px] rounded-[22px] rounded-bl-md bg-white px-4 py-3 text-stone-800 shadow-lg">
                  <p className="text-[11px] font-semibold text-[#C1375D]">Equipo Surprises · en línea</p>
                  {escribiendo ? (
                    <p className="flex h-6 items-center gap-1" aria-label="Escribiendo…">
                      {[0, 150, 300].map((ms) => (
                        <span key={ms} className="conf-punto size-2 rounded-full bg-stone-400" style={{ animationDelay: `${ms}ms` }} />
                      ))}
                    </p>
                  ) : (
                    <p className="animate-fade-in text-sm leading-relaxed">
                      ¡Hola! <span className="conf-saludo">👋</span> Detrás de cada regalo estamos nosotros: lo armamos a mano,
                      como si fuera para alguien de nuestra familia 💗
                    </p>
                  )}
                </div>
              </div>

              {/* Prueba pública */}
              <div
                className="conf-oculto mt-8 flex flex-col items-center gap-4 border-t border-white/15 pt-7 text-center lg:items-start lg:text-left"
                style={d(1050)}
              >
                <p className="flex items-start gap-2 text-sm text-white/90">
                  <PlayCircle size={18} className="mt-0.5 hidden shrink-0 sm:block" />
                  <span>
                    Nuestro video más visto supera las{" "}
                    <strong className="font-semibold text-white">{CONFIANZA.videoMasVisto} reproducciones</strong>.
                    <span className="block text-xs text-white/65">
                      Captura real de nuestro TikTok @surprises_peru, {CONFIANZA.fechaCifras}.
                    </span>
                  </span>
                </p>
                <div className="grid w-full grid-cols-2 gap-3 sm:flex sm:w-auto">
                  <a href={REDES.tiktok} target="_blank" rel="noopener noreferrer" className="btn btn-claro btn-sm">
                    Ver en TikTok
                  </a>
                  <a href={REDES.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-vidrio btn-sm">
                    Ver en Instagram
                  </a>
                </div>
              </div>
            </div>

            {/* Celular con la captura real del perfil */}
            <a
              href={REDES.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ver el perfil de Surprises en TikTok"
              className="conf-oculto group relative mx-auto mb-6 mt-4 block w-[250px] sm:w-[290px] lg:my-0 lg:mr-8"
              style={d(500)}
            >
              {/* Corazones que suben */}
              <span aria-hidden className="absolute inset-x-0 bottom-0 top-[-20%]">
                {CORAZONES.map((c, i) => (
                  <Heart
                    key={i}
                    className="conf-corazon drop-shadow"
                    size={c.size}
                    fill={c.color}
                    color={c.color}
                    style={{ left: c.left, animationDelay: `${c.delay}s`, ["--dx" as string]: c.dx } as CSSProperties}
                  />
                ))}
              </span>

              <div className="conf-flotar">
                <div className="relative rotate-[3deg] rounded-[44px] bg-stone-950 p-[10px] shadow-[0_30px_60px_-20px_rgba(40,5,20,0.8)] ring-1 ring-white/20 transition-transform duration-500 group-hover:rotate-0 group-hover:scale-[1.03]">
                  <div className="absolute left-1/2 top-[18px] z-10 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-stone-950" />
                  <div className="overflow-hidden rounded-[34px] bg-white pt-8">
                    <Image
                      src="/prueba/tiktok-surprises.webp"
                      alt="Perfil de TikTok de Surprises Perú: 26.3K seguidores y 375.8K me gusta, con videos de 855.9K y 746.6K vistas"
                      width={1170}
                      height={1557}
                      sizes="290px"
                      className="h-auto w-full"
                    />
                  </div>
                </div>
              </div>

              {/* Insignias */}
              <span className="conf-pop absolute -left-4 -top-7 z-10 lg:-left-14 lg:top-[20%]" style={d(1100)}>
                <span className="conf-flotar-lento flex items-center gap-2 rounded-2xl bg-white px-3 py-2 text-stone-900 shadow-xl">
                  <span className="flex size-9 items-center justify-center rounded-full bg-[#C1375D] text-white">
                    <Users size={17} />
                  </span>
                  <span className="leading-tight">
                    <strong className="block font-display text-lg">26,3 mil</strong>
                    <span className="text-[11px] text-stone-500">seguidores</span>
                  </span>
                </span>
              </span>
              <span className="conf-pop absolute -bottom-8 -right-3 z-10 lg:-right-12 lg:bottom-[18%]" style={d(1350)}>
                <span className="conf-flotar flex items-center gap-2 rounded-2xl bg-white px-3 py-2 text-stone-900 shadow-xl">
                  <span className="flex size-9 items-center justify-center rounded-full bg-stone-900 text-white">
                    <PlayCircle size={17} />
                  </span>
                  <span className="leading-tight">
                    <strong className="block font-display text-lg">855 mil</strong>
                    <span className="text-[11px] text-stone-500">vistas en 1 video</span>
                  </span>
                </span>
              </span>
              <span className="conf-pop absolute -bottom-6 -left-3 z-10 lg:-left-8 lg:bottom-[4%]" style={d(1600)}>
                <span className="flex items-center gap-1.5 rounded-full bg-[#ff3b6b] px-3 py-1.5 text-xs font-bold text-white shadow-lg">
                  <Heart size={13} fill="#fff" />
                  +375 mil me gusta
                </span>
              </span>
            </a>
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
                className={`conf-oculto group flex items-center gap-4 rounded-[24px] border p-5 hover:-translate-y-1 hover:shadow-lg ${
                  destacado
                    ? "border-[#C1375D]/30 bg-white shadow-md shadow-[#C1375D]/10"
                    : "border-rose-100 bg-white/80 shadow-sm"
                }`}
                style={d(500 + i * 140)}
              >
                <span
                  className={`flex size-14 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${
                    destacado ? "conf-pulso bg-[#C1375D] text-white" : "bg-rose-100 text-[#C1375D]"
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
