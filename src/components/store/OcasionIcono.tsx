import { Cake, Car, Flower2, GraduationCap, Heart, Sparkles, TreePine, type LucideIcon } from "lucide-react";

/** Ilustración animada de cada ocasión (silueta en la paleta de Surprises, sin fotos). */
const ICONOS: Record<string, { Icono: LucideIcon; anim: string; fondo: string; acento: string }> = {
  navidad: { Icono: TreePine, anim: "oc-balanceo", fondo: "from-[#FFE4EC] to-[#F5BECC]", acento: "text-[#E6A817]" },
  amor: { Icono: Heart, anim: "oc-latir", fondo: "from-[#FFD6E0] to-[#F5BECC]", acento: "text-white" },
  cumpleanos: { Icono: Cake, anim: "oc-flotar", fondo: "from-[#FFF2F5] to-[#FFD6E0]", acento: "text-[#E64980]" },
  graduacion: { Icono: GraduationCap, anim: "oc-saltar", fondo: "from-[#FFE4EC] to-[#FFF2F5]", acento: "text-[#E6A817]" },
  "para-ella": { Icono: Flower2, anim: "oc-girar", fondo: "from-[#FFF2F5] to-[#F5BECC]", acento: "text-[#E64980]" },
  "para-el": { Icono: Car, anim: "oc-avanzar", fondo: "from-[#FFE4EC] to-[#FFD6E0]", acento: "text-[#A01C46]" },
};

export function OcasionIcono({ slug, indice = 0, activa = false }: { slug: string; indice?: number; activa?: boolean }) {
  const datos = ICONOS[slug] ?? ICONOS.amor;
  const { Icono } = datos;
  const retraso = { animationDelay: `${indice * 0.35}s` };
  return (
    <span
      className={`relative flex size-full items-center justify-center overflow-hidden rounded-full bg-gradient-to-br ${
        activa ? "from-[#C1375D] to-[#7A1734]" : datos.fondo
      }`}
    >
      {/* brillo suave */}
      <span aria-hidden className="absolute -left-1/4 -top-1/4 size-3/4 rounded-full bg-white/50 blur-xl" />
      <Icono
        aria-hidden
        strokeWidth={1.6}
        className={`${datos.anim} relative size-[46%] transition-transform duration-300 group-hover:scale-110 ${
          activa ? "fill-white/20 text-white" : "fill-[#C1375D]/15 text-[#C1375D]"
        }`}
        style={retraso}
      />
      <Sparkles
        aria-hidden
        className={`oc-destello absolute right-[16%] top-[16%] size-[20%] ${activa ? "text-[#FFD6E0]" : datos.acento}`}
        style={{ animationDelay: `${indice * 0.35 + 0.6}s` }}
      />
    </span>
  );
}
