import { negocio } from "@/data/negocio";
import LogoImage from "./LogoImage";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t"
      style={{ borderColor: "#F2E9DC", background: "var(--brand-brown)" }}
    >
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Top row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 bg-white rounded-full overflow-hidden">
              <LogoImage fill className="object-contain p-1" />
            </div>
            <div>
              <p
                className="font-extrabold text-white text-lg leading-none"
                style={{ fontFamily: "var(--font-baloo)" }}
              >
                RicoDeli Café
              </p>
              <p
                className="text-xs text-white/60 mt-0.5"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                30 años de sabor en Patulul
              </p>
            </div>
          </div>

          {/* Social / Contact */}
          <div className="flex flex-col gap-1 text-sm text-white/70" style={{ fontFamily: "var(--font-inter)" }}>
            <a
              href={`mailto:${negocio.email}`}
              className="hover:text-white transition-colors"
            >
              ✉️ {negocio.email}
            </a>
            <a
              href={`https://wa.me/${negocio.whatsapp_pedidos}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              📱 WhatsApp / Delivery: {negocio.telefonos_delivery[0]}
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="my-5 h-px bg-white/10" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40" style={{ fontFamily: "var(--font-inter)" }}>
          <p>© {year} RicoDeli Café. Todos los derechos reservados.</p>
          <p>Patulul, Suchitepéquez, Guatemala 🇬🇹</p>
        </div>
      </div>
    </footer>
  );
}
