"use client";

import { useEffect, useCallback } from "react";
import Image from "next/image";
import { Producto } from "@/data/menu";
import { negocio } from "@/data/negocio";

type Props = {
  producto: Producto;
  onClose: () => void;
};

export default function ProductModal({ producto, onClose }: Props) {
  const precioLabel = producto.precio === null ? "Consultar precio" : `Q${producto.precio}`;

  const waMessage = producto.precio === null
    ? `Hola, me gustaría saber el precio de: ${producto.nombre}`
    : `Hola, quiero pedir: ${producto.nombre} - Q${producto.precio}`;

  const waUrl = `https://wa.me/${negocio.whatsapp_pedidos}?text=${encodeURIComponent(waMessage)}`;

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown]);

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-label="Cerrar modal"
      />

      {/* Modal / Bottom sheet */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Detalle de ${producto.nombre}`}
        className="fixed bottom-0 left-0 right-0 z-50 max-w-lg mx-auto animate-slide-up"
      >
        <div
          className="relative rounded-t-3xl overflow-hidden"
          style={{ background: "#FFFFFF" }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-black/10 backdrop-blur-sm text-white font-bold text-lg transition-all duration-150 hover:bg-black/20 hover:scale-110 active:scale-95"
            aria-label="Cerrar"
          >
            ×
          </button>

          {/* Top — Logo mini */}
          <div className="flex justify-center pt-4 pb-2">
            <div className="relative w-8 h-8">
              <Image
                src="/logo.png"
                alt="RicoDeli Café"
                fill
                className="object-contain"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
          </div>

          {/* Product image */}
          <div className="relative w-full h-56 sm:h-64 bg-[#F2E9DC]">
            {producto.imagen ? (
              <Image
                src={producto.imagen}
                alt={producto.nombre}
                fill
                sizes="(max-width: 512px) 100vw, 512px"
                className="object-cover"
              />
            ) : (
              <div
                className="w-full h-full flex items-center justify-center text-6xl"
                style={{
                  background: "linear-gradient(135deg, #FBD5A5, #F2811D)",
                }}
              >
                🍽️
              </div>
            )}
            {/* Gradient at bottom */}
            <div
              className="absolute bottom-0 left-0 right-0 h-16"
              style={{
                background: "linear-gradient(to top, rgba(255,255,255,1), transparent)",
              }}
            />
          </div>

          {/* Content */}
          <div className="px-5 pb-8 pt-2">
            {/* Name + star */}
            <div className="flex items-start justify-between gap-2 mb-1">
              <h3
                className="text-2xl font-extrabold leading-tight flex-1"
                style={{ color: "var(--brand-brown)", fontFamily: "var(--font-baloo)" }}
              >
                {producto.nombre}
                {producto.destacado && (
                  <span className="ml-2 text-xl">⭐</span>
                )}
              </h3>
            </div>

            {/* Description */}
            {producto.descripcion && (
              <p
                className="text-sm leading-relaxed mb-3"
                style={{ color: "#8B6E5A", fontFamily: "var(--font-inter)" }}
              >
                {producto.descripcion}
              </p>
            )}

            {/* Price */}
            <div className="flex items-center gap-3 mb-5">
              <span
                className="text-3xl font-extrabold"
                style={{
                  background: "linear-gradient(135deg, #F2811D, #9B4DE0)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  fontFamily: "var(--font-baloo)",
                }}
              >
                {precioLabel}
              </span>
              {producto.precio !== null && (
                <span
                  className="text-xs text-white px-2 py-1 rounded-full"
                  style={{ background: "var(--brand-orange)", fontFamily: "var(--font-inter)" }}
                >
                  Quetzales guatemaltecos
                </span>
              )}
            </div>

            {/* WhatsApp CTA */}
            <a
              id={`modal-wa-${producto.nombre.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}`}
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 w-full py-4 rounded-full font-bold text-white text-base transition-all duration-200 hover:opacity-90 hover:scale-[1.01] active:scale-95 wa-pulse shadow-lg"
              style={{ background: "#25D366", fontFamily: "var(--font-inter)" }}
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Pedir por WhatsApp
            </a>

            {/* Safe area spacer for mobile */}
            <div className="h-2" />
          </div>
        </div>
      </div>
    </>
  );
}
