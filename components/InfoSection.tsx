import { negocio } from "@/data/negocio";

export default function InfoSection() {
  const waUrl = `https://wa.me/${negocio.whatsapp_pedidos}?text=${encodeURIComponent(
    "Hola, me gustaría hacer un pedido 😊"
  )}`;

  return (
    <section id="info" className="py-10 px-4 max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Horario card */}
        <div
          className="rounded-2xl p-6 shadow-sm border border-[#F2E9DC]"
          style={{ background: "#FFFFFF" }}
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">🕐</span>
            <h2
              className="text-lg font-bold"
              style={{ fontFamily: "var(--font-baloo)", color: "var(--brand-brown)" }}
            >
              Horario de atención
            </h2>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center py-2 border-b border-[#F2E9DC]">
              <span className="text-sm font-medium" style={{ color: "var(--brand-brown)", fontFamily: "var(--font-inter)" }}>
                Lunes – Viernes
              </span>
              <span
                className="text-sm font-semibold px-3 py-0.5 rounded-full"
                style={{ background: "rgba(242,129,29,0.12)", color: "var(--brand-orange-dark)", fontFamily: "var(--font-inter)" }}
              >
                {negocio.horario.lunes_viernes}
              </span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm font-medium" style={{ color: "var(--brand-brown)", fontFamily: "var(--font-inter)" }}>
                Sábado – Domingo
              </span>
              <span
                className="text-sm font-semibold px-3 py-0.5 rounded-full"
                style={{ background: "rgba(155,77,224,0.1)", color: "var(--brand-purple-dark)", fontFamily: "var(--font-inter)" }}
              >
                {negocio.horario.sabado_domingo}
              </span>
            </div>
          </div>

          {/* Delivery note */}
          <div
            className="mt-4 rounded-xl p-3 flex items-start gap-2"
            style={{ background: "rgba(242,129,29,0.08)" }}
          >
            <span className="text-lg mt-0.5">🛵</span>
            <div>
              <p className="text-xs font-semibold" style={{ color: "var(--brand-orange-dark)", fontFamily: "var(--font-inter)" }}>
                Delivery disponible
              </p>
              <p className="text-xs mt-0.5" style={{ color: "var(--brand-brown)", fontFamily: "var(--font-inter)" }}>
                {negocio.delivery.zona} · Mínimo Q{negocio.delivery.consumo_minimo}
              </p>
            </div>
          </div>
        </div>

        {/* Contact card */}
        <div
          className="rounded-2xl p-6 shadow-sm border border-[#F2E9DC]"
          style={{ background: "#FFFFFF" }}
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">📍</span>
            <h2
              className="text-lg font-bold"
              style={{ fontFamily: "var(--font-baloo)", color: "var(--brand-brown)" }}
            >
              Encuéntranos
            </h2>
          </div>

          <ul className="space-y-2 mb-5">
            {negocio.direcciones.map((dir, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-base mt-0.5 shrink-0" style={{ color: "var(--brand-orange)" }}>
                  📌
                </span>
                <p className="text-xs leading-relaxed" style={{ color: "var(--brand-brown)", fontFamily: "var(--font-inter)" }}>
                  {dir}
                </p>
              </li>
            ))}
          </ul>

          {/* CTA buttons */}
          <div className="flex flex-col gap-3">
            <a
              id="btn-whatsapp-info"
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 w-full py-3 rounded-full font-bold text-white text-sm transition-all duration-200 hover:opacity-90 hover:scale-[1.01] active:scale-95 wa-pulse"
              style={{ background: "#25D366", fontFamily: "var(--font-inter)" }}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Pedir por WhatsApp
            </a>

            <div className="flex gap-2">
              {negocio.telefonos_delivery.map((tel) => (
                <a
                  key={tel}
                  href={`tel:${tel.replace(/-/g, "")}`}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-full text-sm font-semibold border-2 transition-all duration-200 hover:scale-[1.01] active:scale-95"
                  style={{
                    borderColor: "var(--brand-orange)",
                    color: "var(--brand-orange)",
                    fontFamily: "var(--font-inter)",
                  }}
                >
                  📞 {tel}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
