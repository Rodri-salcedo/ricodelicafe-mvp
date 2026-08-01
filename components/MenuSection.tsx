"use client";

import { useState, useRef, useEffect } from "react";
import { categorias, Categoria, Producto } from "@/data/menu";
import ProductGrid from "./ProductGrid";
import ProductModal from "./ProductModal";

export default function MenuSection() {
  const [activeCatId, setActiveCatId] = useState<string>(categorias[0].id);
  const [selectedProduct, setSelectedProduct] = useState<Producto | null>(null);
  const tabsRef = useRef<HTMLDivElement>(null);

  const activeCategoria: Categoria =
    categorias.find((c) => c.id === activeCatId) ?? categorias[0];

  // Scroll active tab into view when it changes
  useEffect(() => {
    if (!tabsRef.current) return;
    const activeBtn = tabsRef.current.querySelector<HTMLButtonElement>(
      `[data-cat="${activeCatId}"]`
    );
    activeBtn?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [activeCatId]);

  return (
    <section id="menu" className="pb-20">
      {/* Section header */}
      <div className="px-4 mb-4 max-w-5xl mx-auto">
        <div className="flex items-center gap-3">
          <h2
            className="text-2xl sm:text-3xl font-extrabold"
            style={{ color: "var(--brand-brown)", fontFamily: "var(--font-baloo)" }}
          >
            Nuestro Menú
          </h2>
          <div
            className="flex-1 h-0.5 rounded-full"
            style={{ background: "linear-gradient(to right, #F2811D44, transparent)" }}
          />
        </div>
        <p
          className="text-sm mt-1"
          style={{ color: "#8B6E5A", fontFamily: "var(--font-inter)" }}
        >
          Toca cualquier producto para ver detalles y pedir
        </p>
      </div>

      {/* Tabs — horizontal scroll pills */}
      <div
        ref={tabsRef}
        className="flex gap-2 px-4 pb-3 overflow-x-auto scrollbar-hide"
        style={{ scrollSnapType: "x mandatory" }}
        role="tablist"
        aria-label="Categorías del menú"
      >
        {categorias.map((cat) => {
          const isActive = cat.id === activeCatId;
          return (
            <button
              key={cat.id}
              id={`tab-${cat.id}`}
              data-cat={cat.id}
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${cat.id}`}
              onClick={() => setActiveCatId(cat.id)}
              className="shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-200 hover:scale-[1.03] active:scale-95"
              style={{
                scrollSnapAlign: "start",
                background: isActive
                  ? "linear-gradient(135deg, #F2811D, #D96B0A)"
                  : "rgba(255,255,255,0.9)",
                color: isActive ? "#FFFFFF" : "var(--brand-brown)",
                boxShadow: isActive
                  ? "0 4px 12px rgba(242,129,29,0.35)"
                  : "0 1px 4px rgba(0,0,0,0.08)",
                border: isActive ? "none" : "1.5px solid #F2E9DC",
                fontFamily: "var(--font-inter)",
              }}
            >
              <span>{cat.emoji}</span>
              <span>{cat.nombre}</span>
            </button>
          );
        })}
      </div>

      {/* Product panel */}
      <div
        id={`panel-${activeCategoria.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeCategoria.id}`}
        className="max-w-2xl mx-auto animate-scale-in"
      >
        <ProductGrid
          categoria={activeCategoria}
          onOpenProduct={setSelectedProduct}
        />
      </div>

      {/* Product modal */}
      {selectedProduct && (
        <ProductModal
          producto={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </section>
  );
}
