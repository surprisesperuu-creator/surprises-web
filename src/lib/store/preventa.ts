/**
 * Preventa de Navidad 2026: precios especiales vigentes hasta el 18 de diciembre (hora de Lima).
 * Pasada la fecha, el comunicado, el aviso y los precios de preventa desaparecen solos
 * y la tienda vuelve a mostrar el precio normal.
 */
export const FIN_PREVENTA = new Date("2026-12-18T23:59:59-05:00").getTime();
export const FECHA_PREVENTA = "18 de diciembre";

export interface ProductoPreventa {
  id: string;
  nombre: string;
  /** Nombre exacto del producto en la tienda, si está publicado (enlaza y aplica el precio). */
  enTienda?: string;
  normal: number;
  preventa: number;
  foto: string;
  incluye: string[];
  etiqueta: string;
}

export const PRODUCTOS_PREVENTA: ProductoPreventa[] = [
  {
    id: "calendario",
    nombre: "Pack cuadro calendario 2027",
    enTienda: "Pack Cuadro Calendario 2027",
    normal: 59,
    preventa: 55,
    foto: "/preventa/calendario-v2.webp",
    incluye: ["Cuadro 22 × 32 cm con sus fotos", "Carta “¿Quieres empezar el 2027 conmigo?”", "Calendario de escritorio y chocolate"],
    etiqueta: "Para empezar el año juntos",
  },
  {
    id: "box-4-regalos",
    nombre: "Box 4 regalos mágicos",
    normal: 85,
    preventa: 79,
    foto: "/preventa/box-4-regalos-v2.webp",
    incluye: ["Carta navideña", "Foto esfera polaroid personalizada", "Cuadro jumbo con foto acrílica", "Caja de chocolates"],
    etiqueta: "El más completo",
  },
  {
    id: "album-scrapbook",
    nombre: "Álbum personalizado scrapbook",
    normal: 63,
    preventa: 59,
    foto: "/preventa/album-scrapbook-v2.webp",
    incluye: ["Álbum A5 tapa dura, 30 páginas", "10 páginas personalizadas", "Carta temática", "De regalo: pulseras para compartir"],
    etiqueta: "Sus recuerdos en un libro",
  },
  {
    id: "arbol-navidad",
    nombre: "Cuadro 3D Árbol de Navidad de Amor",
    enTienda: "Cuadro 3D Navideño con luces",
    normal: 79,
    preventa: 69,
    foto: "/preventa/arbol-navidad-v2.webp",
    incluye: ["Cuadro 3D 22 × 32 cm con luces doradas", "Arbolito artesanal y sus fotos", "Carta navideña y calendario de escritorio"],
    etiqueta: "Ahorra S/ 10",
  },
];

export function preventaActiva(ahora: number = Date.now()): boolean {
  return ahora < FIN_PREVENTA;
}

/** Datos de preventa de un producto de la tienda (por nombre), solo mientras la preventa siga activa. */
export function preventaDe(nombre: string, ahora: number = Date.now()): ProductoPreventa | null {
  if (!preventaActiva(ahora)) return null;
  return PRODUCTOS_PREVENTA.find((p) => p.enTienda === nombre) ?? null;
}

/** Precio a cobrar: el de preventa si corresponde, si no el normal de la tienda. */
export function precioVigente(producto: { name: string; price: number }): { precio: number; antes: number | null } {
  const p = preventaDe(producto.name);
  return p ? { precio: p.preventa, antes: producto.price } : { precio: producto.price, antes: null };
}

/** Tiempo que falta para el fin de la preventa, en partes. */
export function tiempoRestante(ahora: number = Date.now()) {
  const ms = Math.max(0, FIN_PREVENTA - ahora);
  const s = Math.floor(ms / 1000);
  return { dias: Math.floor(s / 86400), horas: Math.floor((s % 86400) / 3600), minutos: Math.floor((s % 3600) / 60), segundos: s % 60, ms };
}

/* Reloj compartido: un solo intervalo para todos los componentes que muestran la cuenta regresiva. */
let ahoraCache = 0;
const oyentes = new Set<() => void>();
let intervalo: ReturnType<typeof setInterval> | null = null;

export function suscribirReloj(fn: () => void) {
  oyentes.add(fn);
  if (!intervalo) {
    ahoraCache = Date.now();
    intervalo = setInterval(() => {
      ahoraCache = Date.now();
      oyentes.forEach((o) => o());
    }, 1000);
  }
  return () => {
    oyentes.delete(fn);
    if (!oyentes.size && intervalo) {
      clearInterval(intervalo);
      intervalo = null;
    }
  };
}

/** Segundo actual (redondeado) para useSyncExternalStore; 0 en el servidor. */
export function ahoraReloj(): number {
  if (!ahoraCache) ahoraCache = Date.now();
  return Math.floor(ahoraCache / 1000) * 1000;
}
