import { Categoria, Producto } from "@/data/menu";
import ProductCard from "./ProductCard";

type Props = {
  categoria: Categoria;
  onOpenProduct: (producto: Producto) => void;
};

export default function ProductGrid({ categoria, onOpenProduct }: Props) {
  // Flatten products for categories with subcategories
  const renderProductos = (productos: Producto[], subLabel?: string) => (
    <div className="space-y-2.5">
      {subLabel && (
        <div className="flex items-center gap-3 mt-4 mb-1">
          <span
            className="text-xs font-bold uppercase tracking-widest"
            style={{ color: "var(--brand-orange-dark)", fontFamily: "var(--font-inter)" }}
          >
            {subLabel}
          </span>
          <div className="flex-1 h-px" style={{ background: "linear-gradient(to right, #F2811D33, transparent)" }} />
        </div>
      )}
      {productos.map((p) => (
        <ProductCard key={p.nombre} producto={p} onOpen={onOpenProduct} />
      ))}
    </div>
  );

  return (
    <div className="px-4 pb-8">
      {/* Category header */}
      <div className="mb-4 py-1">
        {categoria.nota && (
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium"
            style={{ background: "rgba(155,77,224,0.1)", color: "var(--brand-purple-dark)", fontFamily: "var(--font-inter)" }}
          >
            ℹ️ {categoria.nota}
          </div>
        )}
      </div>

      {/* Products */}
      {categoria.subcategorias ? (
        <div className="space-y-1">
          {categoria.subcategorias.map((sub) =>
            renderProductos(sub.productos, sub.nombre)
          )}
        </div>
      ) : (
        renderProductos(categoria.productos ?? [])
      )}

      {/* Extras (for pizzas) */}
      {categoria.extras && categoria.extras.length > 0 && (
        <div className="mt-6">
          <div className="flex items-center gap-3 mb-3">
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "var(--brand-purple)", fontFamily: "var(--font-inter)" }}
            >
              ➕ Extras disponibles
            </span>
            <div className="flex-1 h-px" style={{ background: "linear-gradient(to right, #9B4DE033, transparent)" }} />
          </div>
          <div className="flex flex-wrap gap-2">
            {categoria.extras.map((extra) => (
              <div
                key={extra.nombre}
                className="flex items-center gap-2 px-4 py-2 rounded-full border text-sm"
                style={{
                  borderColor: "var(--brand-purple-light)",
                  background: "rgba(155,77,224,0.06)",
                  fontFamily: "var(--font-inter)",
                }}
              >
                <span style={{ color: "var(--brand-brown)" }}>{extra.nombre}</span>
                <span className="font-bold" style={{ color: "var(--brand-purple)" }}>+Q{extra.precio}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
