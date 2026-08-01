"use client";

import Image from "next/image";
import { Producto } from "@/data/menu";

type Props = {
  producto: Producto;
  onOpen: (producto: Producto) => void;
};

function ProductImagePlaceholder({ nombre }: { nombre: string }) {
  const colors = [
    ["#F2811D", "#FBD5A5"],
    ["#9B4DE0", "#D9B8F5"],
    ["#4A2E1F", "#C4A882"],
  ];
  const idx = nombre.charCodeAt(0) % colors.length;
  const [bg, text] = colors[idx];
  const initials = nombre
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <div
      className="w-full h-full flex items-center justify-center text-xl font-bold"
      style={{ background: `linear-gradient(135deg, ${text}, ${bg})`, color: "white", borderRadius: "inherit" }}
    >
      {initials}
    </div>
  );
}

export default function ProductCard({ producto, onOpen }: Props) {
  const precioLabel = producto.precio === null ? "Consultar" : `Q${producto.precio}`;

  return (
    <button
      id={`product-${producto.nombre.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}`}
      onClick={() => onOpen(producto)}
      className="w-full text-left flex items-center gap-3 p-3 rounded-2xl bg-white border border-[#F2E9DC] shadow-sm transition-all duration-200 hover:shadow-md hover:scale-[1.01] hover:border-[#F2811D]/30 active:scale-[0.99]"
    >
      {/* Thumbnail */}
      <div className="relative shrink-0 w-[72px] h-[72px] rounded-xl overflow-hidden bg-[#F2E9DC]">
        {producto.imagen ? (
          <Image
            src={producto.imagen}
            alt={producto.nombre}
            fill
            sizes="72px"
            className="object-cover"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
          />
        ) : (
          <ProductImagePlaceholder nombre={producto.nombre} />
        )}
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <p
                className="font-semibold text-sm leading-tight"
                style={{ color: "var(--brand-brown)", fontFamily: "var(--font-inter)" }}
              >
                {producto.nombre}
              </p>
              {producto.destacado && (
                <span className="text-xs">⭐</span>
              )}
            </div>
            {producto.descripcion && (
              <p
                className="text-xs mt-0.5 leading-relaxed line-clamp-2"
                style={{ color: "#8B6E5A", fontFamily: "var(--font-inter)" }}
              >
                {producto.descripcion}
              </p>
            )}
          </div>

          {/* Price */}
          <span
            className="shrink-0 text-sm font-bold px-2.5 py-1 rounded-full"
            style={{
              background: producto.precio === null
                ? "rgba(155,77,224,0.1)"
                : "rgba(242,129,29,0.12)",
              color: producto.precio === null
                ? "var(--brand-purple-dark)"
                : "var(--brand-orange-dark)",
              fontFamily: "var(--font-inter)",
            }}
          >
            {precioLabel}
          </span>
        </div>
      </div>
    </button>
  );
}
