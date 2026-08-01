export type Producto = {
  nombre: string;
  precio: number | null;
  descripcion?: string;
  destacado?: boolean;
  imagen?: string;
};

export type Extra = {
  nombre: string;
  precio: number;
};

export type Subcategoria = {
  nombre: string;
  productos: Producto[];
};

export type Categoria = {
  id: string;
  nombre: string;
  emoji: string;
  productos?: Producto[];
  subcategorias?: Subcategoria[];
  extras?: Extra[];
  nota?: string;
};

export const categorias: Categoria[] = [
  {
    id: "bebidas-calientes",
    nombre: "Bebidas calientes",
    emoji: "☕",
    productos: [
      { nombre: "Espresso", precio: 10, imagen: "/images/productos/espresso.jpg" },
      { nombre: "Cafecito", precio: 12, imagen: "/images/productos/cafecito.jpg" },
      { nombre: "Americano", precio: 15, imagen: "/images/productos/americano.jpg" },
      { nombre: "Cappuccino", precio: 20, destacado: true, imagen: "/images/productos/cappuccino.jpg" },
      { nombre: "Latte", precio: 25, imagen: "/images/productos/latte.jpg" },
      { nombre: "Caramel Macchiato", precio: 30, destacado: true, imagen: "/images/productos/caramel-macchiato.jpg" },
      { nombre: "Mocca", precio: 30, imagen: "/images/productos/mocca.jpg" },
      { nombre: "Chocolate Artesanal", precio: 20, imagen: "/images/productos/chocolate-artesanal.jpg" },
    ],
  },
  {
    id: "bebidas-frias",
    nombre: "Bebidas frías",
    emoji: "🧊",
    productos: [
      { nombre: "Café frío", precio: 15, imagen: "/images/productos/cafe-frio.jpg" },
      { nombre: "Latte frío", precio: 20, imagen: "/images/productos/latte-frio.jpg" },
      { nombre: "Frappé", precio: 25, destacado: true, imagen: "/images/productos/frappe.jpg" },
      { nombre: "Cremita con café", precio: 10, destacado: true, imagen: "/images/productos/cremita-con-cafe.jpg" },
      { nombre: "Horchata con café", precio: 10, imagen: "/images/productos/horchata-con-cafe.jpg" },
      { nombre: "Sodas italianas", precio: 15, imagen: "/images/productos/sodas-italianas.jpg" },
      { nombre: "Licuado de frutas", precio: 20, imagen: "/images/productos/licuado-de-frutas.jpg" },
      {
        nombre: "Frescos",
        precio: 5,
        descripcion: "Crema, Tamarindo, Horchata o Jamaica",
        imagen: "/images/productos/frescos.jpg",
      },
      { nombre: "Agua pura", precio: 5, imagen: "/images/productos/agua-pura.jpg" },
      {
        nombre: "Gaseosas",
        precio: 8,
        descripcion: "Coca-Cola, Sprite, Fanta o Fresca",
        imagen: "/images/productos/gaseosas.jpg",
      },
    ],
  },
  {
    id: "panaderia",
    nombre: "Panadería",
    emoji: "🥐",
    productos: [
      {
        nombre: "Volován",
        precio: 12,
        descripcion: "Relleno de pollo o carne",
        imagen: "/images/productos/volovan.jpg",
      },
      { nombre: "Concha", precio: 7, imagen: "/images/productos/concha.jpg" },
      {
        nombre: "Strudel",
        precio: 12,
        descripcion: "Piña, manzana o banano",
        imagen: "/images/productos/strudel.jpg",
      },
      {
        nombre: "Champurradas",
        precio: 5,
        descripcion: "3 unidades",
        imagen: "/images/productos/champurradas.jpg",
      },
      { nombre: "Pastel frío", precio: 17, imagen: "/images/productos/pastel-frio.jpg" },
      { nombre: "Tartaleta", precio: 25, destacado: true, imagen: "/images/productos/tartaleta.jpg" },
      { nombre: "Flan de queso", precio: 20, imagen: "/images/productos/flan-de-queso.jpg" },
    ],
  },
  {
    id: "menu",
    nombre: "Menú",
    emoji: "🍔",
    subcategorias: [
      {
        nombre: "Panes",
        productos: [
          { nombre: "Pan de pierna", precio: null, imagen: "/images/productos/pan-de-pierna.jpg" },
          { nombre: "Pan de pollo", precio: null, imagen: "/images/productos/pan-de-pollo.jpg" },
          { nombre: "Chile relleno", precio: 15, imagen: "/images/productos/chile-relleno.jpg" },
        ],
      },
      {
        nombre: "Otros",
        productos: [
          { nombre: "Hamburguesa con papas", precio: 30, imagen: "/images/productos/hamburguesa-con-papas.jpg" },
          { nombre: "Torito con papas", precio: 45, destacado: true, imagen: "/images/productos/torito-con-papas.jpg" },
          { nombre: "Hot-Dog", precio: 15, imagen: "/images/productos/hot-dog.jpg" },
          { nombre: "Chili-Dog", precio: 20, imagen: "/images/productos/chili-dog.jpg" },
          { nombre: "Tostada de pollo", precio: 15, imagen: "/images/productos/tostada-de-pollo.jpg" },
          { nombre: "Tostada de frijol", precio: 10, imagen: "/images/productos/tostada-de-frijol.jpg" },
          { nombre: "Almuerzo", precio: 30, imagen: "/images/productos/almuerzo.jpg" },
        ],
      },
    ],
  },
  {
    id: "sandwiches",
    nombre: "Sándwiches",
    emoji: "🥪",
    productos: [
      { nombre: "Club con papas", precio: 35, imagen: "/images/productos/club-con-papas.jpg" },
      { nombre: "Cubano con papas", precio: 35, imagen: "/images/productos/cubano-con-papas.jpg" },
    ],
  },
  {
    id: "para-compartir",
    nombre: "Para compartir",
    emoji: "🍟",
    productos: [
      { nombre: "Nachos", precio: 25, imagen: "/images/productos/nachos.jpg" },
      { nombre: "Chili Nachos", precio: 30, imagen: "/images/productos/chili-nachos.jpg" },
      { nombre: "Papas fritas", precio: 15, imagen: "/images/productos/papas-fritas.jpg" },
    ],
  },
  {
    id: "muffins",
    nombre: "Muffins",
    emoji: "🧁",
    nota: "Elige: Jamón, Frijol o Tocino",
    productos: [
      { nombre: "Muffin individual", precio: 15, imagen: "/images/productos/muffin-individual.jpg" },
      { nombre: "Combo de muffins", precio: 25, imagen: "/images/productos/combo-de-muffins.jpg" },
    ],
  },
  {
    id: "pizzas-grandes",
    nombre: "Pizzas grandes",
    emoji: "🍕",
    productos: [
      { nombre: "Pizza Jamón", precio: 80, imagen: "/images/productos/pizza-jamon.jpg" },
      { nombre: "Pizza Pepperoni", precio: 80, imagen: "/images/productos/pizza-pepperoni.jpg" },
      { nombre: "Pizza Champiñones", precio: 80, imagen: "/images/productos/pizza-champinones.jpg" },
      { nombre: "Pizza Queso", precio: 80, imagen: "/images/productos/pizza-queso.jpg" },
      { nombre: "Pizza Clásica", precio: 80, imagen: "/images/productos/pizza-clasica.jpg" },
      { nombre: "Pizza Hawaiana", precio: 90, imagen: "/images/productos/pizza-hawaiana.jpg" },
      { nombre: "Pizza Tres carnes", precio: 95, imagen: "/images/productos/pizza-tres-carnes.jpg" },
      { nombre: "Pizza Especial", precio: 100, destacado: true, imagen: "/images/productos/pizza-especial.jpg" },
      { nombre: "Pizza Mitad-Mitad", precio: 85, imagen: "/images/productos/pizza-mitad-mitad.jpg" },
      { nombre: "Pizza Mitad-Mitad Especial", precio: 100, imagen: "/images/productos/pizza-especial.jpg" },
    ],
    extras: [
      { nombre: "Extra queso", precio: 25 },
      { nombre: "Orilla de queso", precio: 35 },
    ],
  },
  {
    id: "pizzas-medianas",
    nombre: "Pizzas medianas",
    emoji: "🍕",
    productos: [
      { nombre: "Pizza Jamón", precio: 40, imagen: "/images/productos/pizza-jamon.jpg" },
      { nombre: "Pizza Pepperoni", precio: 40, imagen: "/images/productos/pizza-pepperoni.jpg" },
      { nombre: "Pizza Champiñones", precio: 40, imagen: "/images/productos/pizza-champinones.jpg" },
      { nombre: "Pizza Queso", precio: 40, imagen: "/images/productos/pizza-queso.jpg" },
      { nombre: "Pizza Clásica", precio: 40, imagen: "/images/productos/pizza-clasica.jpg" },
      { nombre: "Pizza Hawaiana", precio: 50, imagen: "/images/productos/pizza-hawaiana.jpg" },
      { nombre: "Pizza Tres carnes", precio: 55, imagen: "/images/productos/pizza-tres-carnes.jpg" },
      { nombre: "Pizza Especial", precio: 65, destacado: true, imagen: "/images/productos/pizza-especial.jpg" },
      { nombre: "Pizza Mitad-Mitad", precio: 45, imagen: "/images/productos/pizza-mitad-mitad.jpg" },
      { nombre: "Pizza Mitad-Mitad Especial", precio: 65, imagen: "/images/productos/pizza-especial.jpg" },
    ],
    extras: [
      { nombre: "Extra queso", precio: 15 },
      { nombre: "Orilla de queso", precio: 20 },
    ],
  },
];
