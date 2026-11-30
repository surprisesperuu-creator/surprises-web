"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

import { useApiData } from "@/lib/api/use-api-data";
import { storeApi } from "@/lib/store/api";
import { buildWhatsAppUrl } from "@/lib/store/whatsapp";
import { formatPrice } from "@/lib/format";
import {
  OCASIONES,
  VITRINA_HERO,
  VITRINAS,
  destinoEditorial,
  miniatura,
  type EnlaceEditorial,
} from "@/lib/store/home-content";
import type { ProductWithCategory } from "@/types/product";
import { AppImage } from "@/components/AppImage";
import { BannerNavidad } from "@/components/store/BannerNavidad";
import { HeroVitrina, type ItemVitrina } from "@/components/store/HeroVitrina";
import { ProductCard } from "@/components/store/ProductCard";
import { SeccionConfianza } from "@/components/store/SeccionConfianza";
import { StoreEmpty, StoreError } from "@/components/store/StoreStates";

/** Título de sección: etiqueta con el lazo del logo, título y bajada. */
function TituloSeccion({ etiqueta, titulo, bajada }: { etiqueta: string; titulo: string; bajada?: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#C1375D]">
        <Image src="/surprises.png" alt="" width={22} height={22} className="h-[22px] w-[22px] object-contain" />
        {etiqueta}
      </span>
      <h2 className="mt-2 font-display text-[28px] font-semibold leading-tight text-stone-900 sm:text-4xl">{titulo}</h2>
      {bajada && <p className="mt-2 max-w-[580px] text-sm text-stone-500 sm:text-base">{bajada}</p>}
    </div>
  );
}

/** Enlace interno (tienda) o externo (WhatsApp) según el destino. */
function EnlaceDestino({
  destino,
  className,
  children,
  label,
}: {
  destino: { href: string; externo: boolean };
  className?: string;
  children: React.ReactNode;
  label?: string;
}) {
  if (destino.externo) {
    return (
      <a href={destino.href} target="_blank" rel="noopener noreferrer" className={className} aria-label={label}>
        {children}
      </a>
    );
  }
  return (
    <Link href={destino.href} className={className} aria-label={label}>
      {children}
    </Link>
  );
}

export default function Home() {
  const productsQuery = useApiData<ProductWithCategory[]>(() => storeApi.getProducts(), []);

  // GET /api/products devuelve los activos más recientes primero.
  const products = productsQuery.data ?? [];
  const featuredProducts = products.slice(0, 8);
  const nombres = products.map((product) => product.name);
  const destino = (item: EnlaceEditorial) => destinoEditorial(item, nombres, buildWhatsAppUrl);

  const whatsappUrl = buildWhatsAppUrl("¡Hola! Quiero personalizar un regalo 🎁");
  const navidad = OCASIONES[0];

  // Vitrina del hero: foto elegida + enlace y precio reales del producto (por nombre).
  const vitrina: ItemVitrina[] = VITRINA_HERO.map((item) => {
    const producto = products.find((p) => p.name === item.nombre);
    return { ...item, href: producto ? `/tienda/${producto.id}` : "/tienda", precio: producto?.price ?? null };
  });
  const sinTildes = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const preciosNavidad = products
    .filter((p) => navidad.claves.some((clave) => sinTildes(p.name).includes(clave)))
    .map((p) => p.price);
  const desdeNavidad = preciosNavidad.length ? formatPrice(Math.min(...preciosNavidad)) : null;

  return (
    <div className="w-full overflow-x-hidden bg-white">
      {/* HERO: vitrina dinámica + banner de Navidad */}
      <section className="mx-auto grid w-full max-w-[1280px] gap-4 px-4 pt-4 sm:px-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:pt-6">
        <div className="relative grid items-center gap-6 overflow-hidden rounded-[32px] bg-gradient-to-br from-[#FFE4EC] via-[#FFF2F5] to-white p-5 shadow-[0_10px_40px_-20px_rgba(160,28,70,0.35)] sm:p-10 lg:grid-cols-[1fr_1.15fr] lg:grid-rows-[auto_auto] lg:gap-x-6 lg:gap-y-0">
          <div aria-hidden className="conf-flotar-lento pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-[#F5BECC]/50 blur-3xl" />
          <div aria-hidden className="conf-flotar pointer-events-none absolute -bottom-24 left-1/3 size-72 rounded-full bg-white/70 blur-3xl" />

          {/* Texto */}
          <div className="relative flex flex-col gap-4 lg:col-start-1 lg:row-start-1 lg:self-end">
            <span className="w-fit rounded-full bg-[#A01C46] px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-white">
              Regalos personalizados · Lima
            </span>
            <h1 className="font-display text-[34px] font-bold leading-[1.06] text-stone-900 sm:text-[44px] xl:text-[50px]">
              Regalos con <span className="italic text-[#C1375D]">SUS fotos</span>, hechos a mano
            </h1>
            <p className="max-w-[440px] text-[15px] leading-relaxed text-stone-600 sm:text-base">
              Cuadros 3D con luces, calendarios y cajas sorpresa que no va a encontrar en ninguna otra tienda.
            </p>
          </div>

          {/* Acción principal: ver todo el catálogo */}
          <div className="relative flex w-full max-w-[420px] flex-col gap-3 lg:col-start-1 lg:row-start-2 lg:mt-6 lg:self-start">
            <Link href="/tienda" className="btn btn-primario btn-xl btn-latido-rosa w-full gap-2 whitespace-normal px-4 text-center text-[15px] sm:px-8 sm:text-[17px]">
              Ver todos los productos
              {products.length > 0 && (
                <span className="hidden rounded-full bg-white/25 px-2.5 py-0.5 text-sm font-bold min-[360px]:inline">{products.length}</span>
              )}
              <ArrowRight size={20} />
            </Link>
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-1.5 text-sm font-semibold text-stone-600 transition-colors hover:text-[#1a9e50]"
              >
                <MessageCircle size={16} className="text-[#25D366]" />
                o personalízalo por WhatsApp
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </a>
            )}
          </div>
          {/* Vitrina */}
          <div className="relative lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <HeroVitrina items={vitrina} />
          </div>

        </div>

        {/* Banner lateral de Navidad */}
        <BannerNavidad href={`/ocasion/${navidad.slug}`} foto={navidad.imagen} desde={desdeNavidad} />
      </section>

      {/* OCASIONES */}
      <section id="ocasiones" className="mx-auto w-full max-w-[1280px] scroll-mt-40 px-4 pt-14 sm:px-6 sm:pt-16">
        <TituloSeccion etiqueta="Ocasiones" titulo="Regalos para cada ocasión" bajada="Elige para quién es y te mostramos ideas reales." />
        <div className="mt-8 grid grid-cols-3 justify-items-center gap-x-3 gap-y-6 sm:flex sm:justify-center sm:gap-8">
          {OCASIONES.map((ocasion) => (
            <Link
              key={ocasion.slug}
              href={`/ocasion/${ocasion.slug}`}
              className="group flex w-[96px] flex-col items-center gap-2.5 sm:w-[118px]"
            >
              <span className="block rounded-full bg-gradient-to-tr from-[#F5BECC] via-[#E64980] to-[#A01C46] p-[3px] transition-transform duration-300 group-hover:scale-105">
                <span className="block size-[84px] overflow-hidden rounded-full border-[3px] border-white bg-rose-100 sm:size-[112px]">
                  <AppImage
                    src={miniatura(ocasion.imagen, 300, 300)}
                    alt={ocasion.nombre}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </span>
              </span>
              <span className="font-display text-[15px] font-semibold text-[#C1375D] sm:text-base">
                {ocasion.nombre}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* FAVORITOS */}
      <section className="mx-auto w-full max-w-[1280px] px-4 pt-14 sm:px-6 sm:pt-16">
        <TituloSeccion etiqueta="Los más pedidos" titulo="Los favoritos de Surprises" bajada="Elige tu regalo y nosotros lo armamos con sus fotos." />

        <div className="mt-8">
          {productsQuery.loading ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
              {[0, 1, 2, 3].map((index) => (
                <div key={index} className="overflow-hidden rounded-[20px] border border-stone-200/80 bg-white">
                  <div className="aspect-square animate-pulse bg-stone-200" />
                  <div className="space-y-2 p-4">
                    <div className="mx-auto h-4 w-3/4 animate-pulse rounded bg-stone-200" />
                    <div className="mx-auto h-4 w-1/3 animate-pulse rounded bg-stone-200" />
                  </div>
                </div>
              ))}
            </div>
          ) : productsQuery.error ? (
            <StoreError message={productsQuery.error} retryHref="/" />
          ) : featuredProducts.length === 0 ? (
            <StoreEmpty
              title="Aún no hay productos"
              description="Vuelve pronto: estamos preparando nuevas sorpresas."
            />
          ) : (
            <div className="grid grid-cols-2 items-stretch gap-3 sm:gap-6 lg:grid-cols-4">
              {featuredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} delay={index * 80} />
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/tienda"
            className="btn btn-secundario"
          >
            Ver toda la colección
          </Link>
        </div>
      </section>

      {/* VITRINAS */}
      <section className="mx-auto grid w-full max-w-[1280px] gap-4 px-4 pt-14 sm:px-6 sm:pt-16 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
        {VITRINAS.map((vitrina, index) => (
          <EnlaceDestino
            key={vitrina.nombre}
            destino={destino(vitrina)}
            label={vitrina.nombre}
            className="group relative block h-44 overflow-hidden rounded-[24px] bg-rose-100 sm:h-64"
          >
            <AppImage
              src={miniatura(vitrina.imagen, index === 0 ? 900 : 500, 520)}
              alt={vitrina.nombre}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-[#C1375D]/80 via-[#C1375D]/35 to-transparent" />
            <div className="absolute inset-y-0 right-0 flex flex-col items-end justify-center gap-0 p-6 text-right text-white">
              <span className="font-display text-2xl font-medium italic leading-none sm:text-3xl">{vitrina.linea1}</span>
              <span className="font-display text-3xl font-bold leading-tight sm:text-4xl">{vitrina.linea2}</span>
              <span className="mt-3 flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#A01C46] shadow-sm transition-transform group-hover:translate-x-[-4px]">
                Ver más
                <ArrowRight size={14} />
              </span>
            </div>
          </EnlaceDestino>
        ))}
      </section>

      {/* CONFIANZA: cifras, prueba en redes y garantías */}
      <SeccionConfianza />

      {/* BANDA WHATSAPP */}
      {whatsappUrl && (
        <section className="w-full bg-[#FFF2F5] px-4 pb-14 sm:px-6">
          <div className="mx-auto flex w-full max-w-[1280px] flex-col items-start gap-5 rounded-[28px] bg-[#C1375D] p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <h2 className="font-display text-[28px] font-semibold sm:text-4xl">¿Tienes una idea en mente?</h2>
              <p className="mt-1 text-sm text-white/85 sm:text-base">
                Cuéntanos qué quieres regalar y lo personalizamos contigo.
              </p>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-claro shrink-0"
            >
              <MessageCircle size={18} />
              Escríbenos por WhatsApp
            </a>
          </div>
        </section>
      )}
    </div>
  );
}
