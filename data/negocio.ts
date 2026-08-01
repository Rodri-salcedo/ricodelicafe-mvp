export const negocio = {
  nombre: "RicoDeli Café",
  historia_corta:
    "Hace más de 30 años, con amor y sazón guatemalteca, nació RicoDeli Café en el corazón de Patulul. Lo que empezó como un pequeño sueño familiar se convirtió en el lugar favorito de la comunidad: donde el café recién tostado, el pan artesanal y las recetas de siempre se encuentran cada mañana. Tres décadas después, seguimos siendo el mismo rincón cálido donde cada taza cuenta una historia.",
  email: "ricodeligt@gmail.com",
  direcciones: [
    "Entrada a colonia San Antonio, Patulul, Suchitepéquez, Guatemala",
    "3ra. Av. 3-96 zona 1, Patulul, Guatemala, 10014",
    "Kiosco en el parque central de Patulul, frente a la municipalidad",
  ],
  telefonos_delivery: ["7871-9201", "7871-9682"],
  whatsapp_pedidos: "50278719201",
  horario: {
    lunes_viernes: "7:00 a.m. a 8:00 p.m.",
    sabado_domingo: "7:00 a.m. a 9:00 p.m.",
  },
  delivery: {
    zona: "Solo área de Patulul, Suchitepéquez",
    consumo_minimo: 30,
  },
} as const;

export type Negocio = typeof negocio;
