"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, HandCoins, MessageCircle, Minus, Plus, ShoppingCart, Truck } from "lucide-react";

import { ProductCard } from "@/components/store/ProductCard";
import { useCartStore } from "@/store/cart.store";
import { formatPrice } from "@/lib/format";
import { buildWhatsAppUrl } from "@/lib/store/whatsapp";
import { descripcionDeProducto, fotosDeProducto } from "@/lib/store/product-extras";
import { ProductGallery } from "@/components/store/ProductGallery";
import { FECHA_PREVENTA, precioVigente } from "@/lib/store/preventa";
import type { ProductWithCategory } from "@/types/product";

interface ProductDetailViewProps {
  product: ProductWithCategory;
  related: ProductWithCategory[];
}

/**
 * Detalle de producto de la tienda pública.
 * Muestra únicamente datos reales del backend: imagen, nombre, precio y
 * categoría. El botón agrega al carrito (Zustand), abre el sidebar y
 * muestra feedback visual.
 */
export function ProductDetailView({ product, related }: ProductDetailViewProps) {
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useCartStore((state) => state.openCart);
  const [added, setAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const description = descripcionDeProducto(product.id);
  const images = Array.from(
    new Set([product.image_url, ...fotosDeProducto(product.id)].filter((src): src is string => Boolean(src)))
  );

  const { precio, antes } = precioVigente(product);
  const whatsappUrl = buildWhatsAppUrl(
    `Hola, me interesa el producto "${product.name}" (${formatPrice(precio)}${antes !== null ? ", precio de preventa" : ""}). ¿Sigue disponible?`
  );

  const preguntas = [
    "¿Puedo ponerle mis fotos y un mensaje?",
    "¿Para cuándo estaría listo?",
    "¿Hacen envío a mi distrito?",
  ];
  const urlPregunta = (pregunta: string) =>
    buildWhatsAppUrl(`Hola 👋 Me interesa el "${product.name}" (${formatPrice(precio)}). ${pregunta}`);

  // En celular la barra fija de compra reemplaza al botón flotante de WhatsApp.
  useEffect(() => {
    document.body.dataset.ficha = "1";
    return () => {
      delete document.body.dataset.ficha;
    };
  }, []);

  const handleAddToCart = () => {
    for (let index = 0; index < quantity; index += 1) {
      addItem({
        id: product.id,
        name: product.name,
        price: precio,
        image_url: product.image_url,
      });
    }
    setAdded(true);
    openCart();
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="w-full bg-background">
      <div className="mx-auto w-full max-w-[1280px] px-4 pb-28 pt-6 sm:px-6 lg:py-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Ruta de navegación"
          className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-stone-500"
        >
          <Link href="/" className="transition-colors hover:text-[#C1375D]">
            Inicio
          </Link>
          <span>/</span>
          <Link href="/tienda" className="transition-colors hover:text-[#C1375D]">
            Tienda
          </Link>
          {product.category && (
            <>
              <span>/</span>
              <Link
                href={`/tienda?category=${product.category.slug}`}
                className="transition-colors hover:text-[#C1375D]"
              >
                {product.category.name}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="font-medium text-stone-800">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-10">
          {/* Imagen (compacta, producto completo sin recorte gigante) */}
          <div className="lg:sticky lg:top-24">
            <ProductGallery
              images={images}
              alt={product.name}
              badge={product.category?.name}
            />
            <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-stone-600">
              <div className="flex items-center gap-2 rounded-2xl border border-stone-200/80 bg-white px-3 py-2.5">
                <Truck className="size-4 shrink-0 text-[#C1375D]" />
                Envíos a Lima y provincias
              </div>
              <div className="flex items-center gap-2 rounded-2xl border border-stone-200/80 bg-white px-3 py-2.5">
                <HandCoins className="size-4 shrink-0 text-[#C1375D]" />
                Pago contraentrega en Lima
              </div>
            </div>
          </div>

          {/* Información */}
          <div className="flex min-w-0 flex-col gap-5 rounded-[28px] border border-stone-200/80 bg-white p-5 shadow-sm sm:p-7">
            {product.category && (
              <Link
                href={`/tienda?category=${product.category.slug}`}
                className="self-start rounded-full bg-accent/60 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-secondary transition-colors hover:bg-accent"
              >
                {product.category.name}
              </Link>
            )}

            <h1 className="font-display text-2xl font-semibold leading-tight text-stone-900 sm:text-3xl">
              {product.name}
            </h1>

            <div className="flex flex-col gap-2 border-b border-stone-200 pb-4">
              <div className="flex flex-wrap items-baseline gap-2">
                {antes !== null && (
                  <span className="text-lg font-semibold text-stone-400 line-through decoration-[#C1375D] decoration-2">
                    {formatPrice(antes)}
                  </span>
                )}
                <span className="font-display text-2xl font-semibold text-[#C1375D] sm:text-3xl">
                  {formatPrice(precio)}
                </span>
                <span className="text-xs text-stone-500">{antes !== null ? "Precio de preventa" : "Precio unitario"}</span>
              </div>
              {antes !== null && (
                <span className="prev-etiqueta w-fit rounded-full bg-[#C1375D] px-3 py-1 text-xs font-bold text-white shadow">
                  🎄 Preventa: ahorras {formatPrice(antes - precio)} · solo hasta el {FECHA_PREVENTA}
                </span>
              )}
            </div>

            {description && (
              <p className="whitespace-pre-line text-sm leading-relaxed text-stone-700 sm:text-base">
                {description}
              </p>
            )}

            {/* Cantidad + agregar */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="inline-flex items-center justify-between gap-1 rounded-full border border-stone-200 bg-stone-50 p-1 sm:w-36">
                <button
                  type="button"
                  aria-label="Disminuir cantidad"
                  disabled={quantity <= 1}
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                  className="flex size-9 cursor-pointer items-center justify-center rounded-full text-stone-700 transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Minus className="size-4" />
                </button>
                <span className="min-w-8 text-center text-sm font-bold text-stone-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Aumentar cantidad"
                  disabled={quantity >= 9}
                  onClick={() => setQuantity((value) => Math.min(9, value + 1))}
                  className="flex size-9 cursor-pointer items-center justify-center rounded-full text-stone-700 transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Plus className="size-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className={`btn flex-1 ${added ? "btn-exito" : "btn-primario"}`}
              >
                {added ? (
                  <>
                    <Check className="size-4" />
                    Agregado al carrito
                  </>
                ) : (
                  <>
                    <ShoppingCart className="size-4" />
                    Agregar al carrito
                  </>
                )}
              </button>
            </div>

            {whatsappUrl && (
              <div className="relative overflow-hidden rounded-[22px] border border-[#25D366]/30 bg-gradient-to-br from-[#E9FBF0] to-white p-4 sm:p-5">
                <div className="flex items-center gap-3">
                  <span className="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
                    <MessageCircle className="wa-saludo size-5" />
                    <span className="wa-onda absolute inset-0 rounded-full" />
                  </span>
                  <div className="leading-tight">
                    <p className="font-display text-lg font-semibold text-stone-900">¿Lo quieres personalizado?</p>
                    <p className="text-xs text-stone-600 sm:text-sm">Escríbenos y lo armamos contigo, paso a paso 💚</p>
                  </div>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-latido mt-4 w-full text-base"
                >
                  <MessageCircle className="size-5" />
                  Pídelo por WhatsApp
                </a>

                <p className="mt-4 text-[11px] font-semibold uppercase tracking-wide text-stone-500">Pregúntanos al toque</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {preguntas.map((pregunta) => {
                    const url = urlPregunta(pregunta);
                    return url ? (
                      <a
                        key={pregunta}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="chip-pregunta rounded-full border border-[#25D366]/40 bg-white px-3 py-1.5 text-xs font-medium text-emerald-900 transition hover:-translate-y-0.5 hover:border-[#25D366] hover:bg-[#25D366] hover:text-white hover:shadow-md"
                      >
                        {pregunta}
                      </a>
                    ) : null;
                  })}
                </div>
              </div>
            )}

            <p className="text-xs leading-relaxed text-stone-500">
              ¿Vas a llevar varios? Agrégalos al carrito y al final envías tu pedido completo por WhatsApp.
            </p>
          </div>
        </div>

        {/* Relacionados (misma categoría) */}
        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-6 font-display text-2xl font-semibold text-stone-900 sm:text-3xl">
              También te podría gustar
            </h2>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Barra fija de compra en celular */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-white/95 px-4 pb-[calc(env(safe-area-inset-bottom)+10px)] pt-2.5 shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.25)] backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-[640px] items-center gap-2">
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-[11px] text-stone-500">{product.name}</p>
            <p className="font-display text-lg font-semibold text-[#C1375D]">{formatPrice(precio)}</p>
          </div>
          <button
            type="button"
            onClick={handleAddToCart}
            aria-label="Agregar al carrito"
            className={`btn btn-sm px-3 ${added ? "btn-exito" : "btn-secundario"}`}
          >
            {added ? <Check className="size-5" /> : <ShoppingCart className="size-5" />}
          </button>
          {whatsappUrl && (
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-latido btn-sm">
              <MessageCircle className="size-4" />
              Pedir
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
