// file.ts

export type MoneyMXN = number;

export type MenuCategory =
  | "PA_PICAR_Y_COMPARTIR"
  | "ENSALADAS"
  | "ALITAS"
  | "BONELESS"
  | "BURGERS"
  | "PIZZAS"
  | "POSTRES"
  | "SALSAS"
  | "PROMOCIONES";

export type MenuAddOn = {
  id: string;
  name: string;
  price: MoneyMXN;
};

export type MenuOptionItem = {
  id: string;
  label: string;
  priceDelta?: MoneyMXN; // si alguna opción cambia el precio
};

export type MenuOptionGroup = {
  id: string;
  title: string;
  type: "single" | "multiple";
  required?: boolean;
  items: MenuOptionItem[];
  /** Opción preseleccionada al abrir el modal (grupos "single") */
  defaultItemId?: string;
  /** Opciones preseleccionadas al abrir el modal (grupos "multiple") */
  defaultItemIds?: string[];
};

export type MenuItem = {
  id: string;
  category: MenuCategory;
  name: string;
  description: string;
  price: MoneyMXN;
  currency: "MXN";
  imageUrl: string;
  tags?: string[];
  options?: MenuOptionGroup[];
  addOns?: MenuAddOn[];
  available?: boolean;
  bestSeller?: boolean;
};

export const menuAddOns = {
  pollo: [
    { id: "addon-pollo-grill", name: "Pollo grill", price: 29 },
    { id: "addon-pollo-crunchy", name: "Pollo crunchy", price: 29 },
  ],
  camaron: [{ id: "addon-camaron-grill", name: "Camarón grill", price: 59 }],
} as const;

export const menuSalsas: MenuItem[] = [
  {
    id: "salsa-ay-caramba",
    category: "SALSAS",
    name: "Ay Caramba",
    description:
      "Mayonesa, chile jalapeño, aceite de oliva, sal y pimienta.",
    price: 0,
    currency: "MXN",
    imageUrl: "/images/menu/salsas/ay-caramba.jpg",
    tags: ["salsa", "spicy"],
    available: true,
  },
  {
    id: "salsa-mambo-yambo",
    category: "SALSAS",
    name: "Mambo yambo",
    description: "Mayonesa, sriracha, chile dulce y aceite de ajonjolí.",
    price: 0,
    currency: "MXN",
    imageUrl: "/images/menu/salsas/mambo-yambo.jpg",
    tags: ["salsa"],
    available: true,
  },
  {
    id: "salsa-yum-yum",
    category: "SALSAS",
    name: "Yum Yum",
    description: "Mayonesa, crema, habanero tatemado y miel de agave.",
    price: 0,
    currency: "MXN",
    imageUrl: "/images/menu/salsas/yum-yum.jpg",
    tags: ["salsa", "spicy", "sweet-heat"],
    available: true,
  },
];

export const menuItems: MenuItem[] = [
  // =========================
  // PA’PICAR & COMPARTIR
  // =========================
  // {
  //   id: "papicar-jalapeno-popper-panetto",
  //   category: "PA_PICAR_Y_COMPARTIR",
  //   name: "Jalapeño Popper Panetto",
  //   description:
  //     "Garlic bread artesanal con jalapeño y 3 quesos derretidos. Se sirve con Chunky Pomodoro. Picante e irresistible.",
  //   price: 159,
  //   currency: "MXN",
  //   imageUrl: "/img/papicar/jalapeno-popper-panetto.webp",
  //   tags: ["para-compartir", "queso", "jalapeño"],
  //   available: true,
  // },
  {
    id: "papicar-epic-fries",
    category: "PA_PICAR_Y_COMPARTIR",
    name: "Epic Fries",
    description:
      "Papas doradas y crujientes, sazonadas al estilo Jimmy’s. Difíciles de soltar.",
    price: 89,
    currency: "MXN",
    imageUrl: "/img/papicar/epic-fries.webp",
    tags: ["papas", "para-compartir"],
    available: true,
  },
  {
    id: "papicar-crispy-rings",
    category: "PA_PICAR_Y_COMPARTIR",
    name: "Crispy Rings",
    description:
      "Aros de cebolla capeados y crujientes. Se sirven con Ranch casero.",
    price: 129,
    currency: "MXN",
    imageUrl: "/img/papicar/crispy-rings.webp",
    tags: ["aros-de-cebolla", "ranch"],
    available: true,
  },
  {
    id: "papicar-super-crazy-fries",
    category: "PA_PICAR_Y_COMPARTIR",
    name: "Super Crazy Fries",
    description:
      "Sirloin, tocino y salsa de queso tocino.",
    price: 159,
    currency: "MXN",
    imageUrl: "/img/papicar/super-crazy-fries.webp",
    tags: ["papas", "toppings"],
  },
  {
    id: "papicar-super-crazy-fries-chicken",
    category: "PA_PICAR_Y_COMPARTIR",
    name: "Super Crazy Fries Chicken",
    description:
      "Boneless crunchy con salsa a tu gusto y queso tocino.",
    price: 159,
    currency: "MXN",
    imageUrl: "/img/papicar/super-crazy-fries-chicken.webp",
    tags: ["papas", "toppings"],
  },
  // {
  //   id: "papicar-super-crazy-fries",
  //   category: "PA_PICAR_Y_COMPARTIR",
  //   name: "Super Crazy Fries",
  //   description:
  //     "Papas al estilo Jimmy’s con toppings irresistibles. Elige tu estilo.",
  //   price: 159,
  //   currency: "MXN",
  //   imageUrl: "/img/papicar/super-crazy-fries.webp",
  //   tags: ["papas", "toppings"],
  //   options: [
  //     {
  //       id: "opt-super-crazy-fries-style",
  //       title: "Elige un estilo",
  //       type: "single",
  //       required: true,
  //       items: [
  //         {
  //           id: "burger-style",
  //           label:
  //             "Burger Style: carne Carne, tocino y salsa especial de queso tocino.",
  //         },
  //         {
  //           id: "chicken-style",
  //           label:
  //             "Chicken Style: trozos de boneless crunchy, salseados a tu gusto y aderezo especial de queso tocino.",
  //         },
  //       ],
  //     },
  //   ],
  //   available: true,
  // },
  {
    id: "papicar-mac-attack-bombs",
    category: "PA_PICAR_Y_COMPARTIR",
    name: "Mac Attack Bombs",
    description:
      "Bites de mac & cheese crujientes por fuera y cremosos por dentro. Se sirven con aderezo de queso tocino.",
    price: 129,
    currency: "MXN",
    imageUrl: "/img/papicar/mac-attack-bombs.webp",
    tags: ["mac-and-cheese", "queso", "para-compartir"],
    available: true,
  },

  // =========================
  // ENSALADAS
  // =========================
  {
    id: "ensalada-cesar-style",
    category: "ENSALADAS",
    name: "César Style Salad",
    description:
      "Lechuga romana, parmesano, crutones y aderezo César casero. Agrega pollo grill o crunchy +$49.",
    price: 117,
    currency: "MXN",
    imageUrl: "/img/ensaladas/cesar-style.webp",
    tags: ["ensalada", "clasica"],
    addOns: [...menuAddOns.pollo],
    available: true,
  },
  {
    id: "ensalada-jimmys-garden",
    category: "ENSALADAS",
    name: "Jimmy’s Garden Salad",
    description:
      "Lechugas mixtas, manzana verde, arándanos, nuez garapiñada y queso de cabra con balsámico. Pollo grill o crunchy +$49 · Camarón grill +$59.",
    price: 145,
    currency: "MXN",
    imageUrl: "/img/ensaladas/jimmys-garden.webp",
    tags: ["ensalada", "balsamico", "queso-de-cabra"],
    addOns: [...menuAddOns.pollo, ...menuAddOns.camaron],
    available: true,
  },
  {
    id: "ensalada-taco-ranch-superstar",
    category: "ENSALADAS",
    name: "Taco Ranch Superstar Salad",
    description:
      "Pollo grill, tocino, aguacate, cheddar y tortilla crujiente con ranch casero. Cambio por camarón +$59.",
    price: 189,
    currency: "MXN",
    imageUrl: "/img/ensaladas/taco-ranch-superstar.webp",
    tags: ["ensalada", "ranch", "tocino", "aguacate"],
    addOns: [{ id: "addon-cambio-camaron", name: "Cambio por camarón", price: 59 }],
    available: true,
  },

  // =========================
  // ALITAS
  // =========================
  {
    id: "alitas-buffalo-classic",
    category: "ALITAS",
    name: "Alitas Buffalo Classic",
    description:
      "Clásicas al estilo Buffalo, picor equilibrado y sabor potente. Se sirven con apio, cebollín y ranch casero.",
    price: 179,
    currency: "MXN",
    imageUrl: "/img/alitas/buffalo-classic.webp",
    tags: ["buffalo", "ranch"],
    available: true,
  },
  {
    id: "alitas-jack-bbq-smoke",
    category: "ALITAS",
    name: "Alitas Jack BBQ Smoke",
    description:
      "BBQ con Bourbon Jack Daniels, ajonjolí y cebollita crispy. Ahumadas, intensas y deliciosas.",
    price: 179,
    currency: "MXN",
    imageUrl: "/img/alitas/jack-smoke.webp",
    tags: ["bbq", "jack-daniels"],
    available: true,
  },
  {
    id: "alitas-buffaranch",
    category: "ALITAS",
    name: "Alitas BuffaRanch",
    description:
      "Mitad Buffalo, mitad Ranch. Bañadas en mezcla especial con ¡Ay Caramba!, ajonjolí negro y Crunchy Peas.",
    price: 179,
    currency: "MXN",
    imageUrl: "/img/alitas/buffaranch.webp",
    tags: ["buffalo", "ranch", "ay-caramba"],
    available: true,
  },
  {
    id: "alitas-hot-honey",
    category: "ALITAS",
    name: "Alitas Hot Honey",
    description:
      "Alitas glaseadas con miel picante de agave.Dulce, picante y perfectamente balanceadas.",
    price: 179,
    currency: "MXN",
    imageUrl: "/img/alitas/hot-honey.webp",
    tags: ["sweet-heat", "tocino", "yum-yum"],
    available: true,
  },
  {
    id: "alitas-truffalo-supreme",
    category: "ALITAS",
    name: "Alitas Truffalo Supreme",
    description:
      "Buffalo con toque de trufa. Intensa, elegante y llena de sabor.",
    price: 179,
    currency: "MXN",
    imageUrl: "/img/alitas/truffalo-supreme.webp",
    tags: ["trufa", "buffalo"],
    available: true,
  },
  {
    id: "alitas-korean-crunch",
    category: "ALITAS",
    name: "Alitas Korean Crunch",
    description:
      "Gochujang, miel, soya y jengibre. Dulce, picante y crujiente.",
    price: 179,
    currency: "MXN",
    imageUrl: "/img/alitas/korean-crunch.webp",
    tags: ["korean", "asiatico", "crunchy"],
    available: true,
  },

  // =========================
  // BONELESS AL ESTILO JIMMYS
  // =========================
  {
    id: "boneless-buffalo-classic",
    category: "BONELESS",
    name: "Boneless Buffalo Classic",
    description:
      "Clásicas al estilo Buffalo, picor equilibrado y sabor potente. Se sirven con apio, cebollín y ranch casero.",
    price: 179,
    currency: "MXN",
    imageUrl: "/img/boneless/buffalo-classic.webp",
    tags: ["boneless", "buffalo"],
    available: true,
  },
  {
    id: "boneless-jack-bbq-smoke",
    category: "BONELESS",
    name: "Boneless Jack BBQ Smoke",
    description:
      "BBQ con Bourbon Jack Daniels, ajonjolí y cebollita crispy. Ahumadas, intensas y deliciosas.",
    price: 179,
    currency: "MXN",
    imageUrl: "/img/boneless/jack-bbq-smoke.webp",
    tags: ["boneless", "bbq"],
    available: true,
  },
  {
    id: "boneless-buffaranch",
    category: "BONELESS",
    name: "Boneless BuffaRanch",
    description:
      "Mitad Buffalo, mitad Ranch. Bañadas en mezcla especial con ¡Ay Caramba!, ajonjolí negro y Crunchy Peas.",
    price: 179,
    currency: "MXN",
    imageUrl: "/img/boneless/buffaranch.webp",
    tags: ["boneless", "ranch"],
    available: true,
  },
  {
    id: "boneless-hot-honey",
    category: "BONELESS",
    name: "Boneless Hot Honey",
    description:
      "Alitas glaseadas con miel picante de agave.Dulce, picante y perfectamente balanceadas.",
    price: 179,
    currency: "MXN",
    imageUrl: "/img/boneless/hot-honey.webp",
    tags: ["boneless", "sweet-heat"],
    available: true,
  },
  {
    id: "boneless-truffalo-supreme",
    category: "BONELESS",
    name: "Boneless Truffalo Supreme",
    description:
      "Buffalo con toque de trufa. Intensa, elegante y llena de sabor.",
    price: 179,
    currency: "MXN",
    imageUrl: "/img/boneless/truffalo-supreme.webp",
    tags: ["boneless", "trufa"],
    available: true,
  },
  {
    id: "boneless-korean-crunch",
    category: "BONELESS",
    name: "Boneless Korean Crunch",
    description:
      "Gochujang, miel, soya y jengibre. Dulce, picante y crujiente.",
    price: 179,
    currency: "MXN",
    imageUrl: "/img/boneless/korean-crunch.webp",
    tags: ["boneless", "korean"],
    available: true,
  },

  // =========================
  // LA BURGER SECCIÓN
  // =========================
  {
    id: "burger-jimmys-jr-bacon",
    category: "BURGERS",
    name: "Jimmys Jr. Bacon Burger",
    description:
      "La cheeseburger al estilo JIMMYS. Carne con bacon y triple queso, mazclada en plancha para un sabor dorado y brutalmente jugosa.",
    price: 139,
    currency: "MXN",
    imageUrl: "/img/burgers/original-cheeseburger.webp",
    tags: ["tocino", "queso"],
    available: true,
  },
  {
    id: "burger-jimmys-royale",
    category: "BURGERS",
    name: "JIMMYS Royale Burger",
    description:
      "Carne gruesa y jugosa al estilo Jimmys, mozzarella, cheddar, tocino ahumado y mermelada de tocino con bourbon. Con toque de mantequilla de maní dulce.",
    price: 189,
    currency: "MXN",
    imageUrl: "/img/burgers/jimmys-royale.webp",
    tags: ["doble", "tocino", "brioche"],
    available: true,
    bestSeller: true,
  },
  {
    id: "burger-crunchylishus-korean",
    category: "BURGERS",
    name: "CrunchyLishus Korean Burger",
    description:
      "Pollo crunchy en salsa coreana con col, pepino encurtido y ajonjolí.",
    price: 169,
    currency: "MXN",
    imageUrl: "/img/burgers/crunchylishus-korean.webp",
    tags: ["pollo", "korean", "crunchy"],
    available: true,
  },
  {
    id: "burger-crunchylishus-bbq",
    category: "BURGERS",
    name: "CrunchyLishus BBQ Burger",
    description:
      "Pollo crunchy en BBQ smoke con tocino, piña grill y cebollín.",
    price: 169,
    currency: "MXN",
    imageUrl: "/img/burgers/crunchylishus-bbq.webp",
    tags: ["pollo", "bbq", "piña"],
    available: true,
  },
  {
    id: "burger-especial",
    category: "BURGERS",
    name: "Deli Burger",
    description:
      "Carne con mozzarella, champiñones, aguacate y tocino ahumado.",
    price: 179,
    currency: "MXN",
    imageUrl: "/img/burgers/especial.webp",
    tags: ["aguacate", "champiñon", "tocino"],
    available: true,
  },
  {
    id: "burger-majestic-bacon",
    category: "BURGERS",
    name: "Majestic Bacon Burger",
    description:
      "Carne gruesa y jugosa al estilo Jimmys con mozzarella, champiñones y tocino crujiente.",
    price: 199,
    currency: "MXN",
    imageUrl: "/img/burgers/majestic-bacon.webp",
    tags: ["doble", "tocino", "ay-caramba"],
    available: true,
    bestSeller: true,
  },
  {
    id: "burger-smoky-jack-bbq",
    category: "BURGERS",
    name: "Smoky Jack BBQ Burger",
    description:
      "Carne con tocino extra, doble queso cheddar y BBQ Smoky Jack.",
    price: 179,
    currency: "MXN",
    imageUrl: "/img/burgers/smoky-jack-bbq.webp",
    tags: ["bbq", "piña", "queso-americano"],
    available: true,
  },
  {
    id: "burger-bestia-ruffles",
    category: "BURGERS",
    name: "La Bestia Ruffles Burger",
    description:
      "Carne con mac & cheese, cheddar, tocino y Ruffle-Ranch.",
    price: 189,
    currency: "MXN",
    imageUrl: "/img/burgers/bestia-ruffles.webp",
    tags: ["mac-and-cheese", "ruffles", "tocino"],
    available: true,
  },

  // =========================
  // PIZZAS – BASE CHEESECRUST
  // =========================
  {
    id: "pizza-pepperonisima",
    category: "PIZZAS",
    name: "La Pepperonísima Pizza",
    description:
      "Machin Pepperoni y queso mozzarella derretido.",
    price: 199,
    currency: "MXN",
    imageUrl: "/img/pizzas/pepperonisima.webp",
    tags: ["pepperoni", "clasica"],
    available: true,
  },
  {
    id: "pizza-honey-diabla-pepperoni",
    category: "PIZZAS",
    name: "Honey Diabla Pepperoni Pizza",
    description:
      "Extra crispy pepperoni, jalapeños confitados, mousse de 3 quesos, pomodoro casera, parmesano reggiano, ¡Dulce y picosita!",
    price: 259,
    currency: "MXN",
    imageUrl: "/img/pizzas/hot-mammy.webp",
    tags: ["pepperoni", "jalapeño", "sweet-heat"],
    available: true,
  },
  {
    id: "pizza-pork-belly",
    category: "PIZZAS",
    name: "La Pork Belly Pizza",
    description:
      "Pork belly confitado, jugoso y lleno de sabor.",
    price: 295,
    currency: "MXN",
    imageUrl: "/img/pizzas/pork-belly.webp",
    tags: ["pork-belly", "korean", "cacahuate"],
    available: true,
  },
  {
    id: "pizza-veggy-lovers",
    category: "PIZZAS",
    name: "Veggy Lovers Pizza",
    description:
      "Vegetales frescos, excelente sabor y mucho queso. ",
    price: 229,
    currency: "MXN",
    imageUrl: "/img/pizzas/veggy-lovers.webp",
    tags: ["veggie", "champiñon", "balsamico"],
    available: true,
  },
  {
    id: "pizza-dinamita-explosion",
    category: "PIZZAS",
    name: "La Dinamita Explosión Pizza",
    description:
      "Pepperoni, salchicha italiana, chorizo ahumado y tocino. Quesos + CheeseCrust crujiente. Topping de Chunky Pomodoro y parmesano reggiano.",
    price: 269,
    currency: "MXN",
    imageUrl: "/img/pizzas/dinamita-explosion.webp",
    tags: ["carnes", "intensa"],
    available: true,
  },
  {
    id: "pizza-truffalo-chica-wow",
    category: "PIZZAS",
    name: "Truffalo Chica Wow (TCW) Pizza",
    description:
      "Boneless trufalo, tocino y queso derretido. Aromática y sofisticada.",
    price: 259,
    currency: "MXN",
    imageUrl: "/img/pizzas/truffalo-chica-wow.webp",
    tags: ["trufa", "boneless", "tocino"],
    available: true,
  },
  {
    id: "pizza-rockefeller",
    category: "PIZZAS",
    name: "La Rockefeller Pizza",
    description:
      "Camarones con salsa cremosita premium.",
    price: 299,
    currency: "MXN",
    imageUrl: "/img/pizzas/rockefeller.webp",
    tags: ["camaron", "cremosa", "ajo"],
    available: true,
  },
  {
    id: "pizza-hawaiian-crunch",
    category: "PIZZAS",
    name: "La Hawaiian Crunch Pizza",
    description:
      "Pepperoni extra, piña, toque de salsa BBQ y crujientes boneless.",
    price: 285,
    currency: "MXN",
    imageUrl: "/img/pizzas/hawaiian-crunch.webp",
    tags: ["pepperoni", "piña", "bbq"],
    available: true,
  },

  // =========================
  // BEBIDAS & POSTRES
  // =========================
  {
    id: "postre-coolkie-skillet-chocochips",
    category: "POSTRES",
    name: "Coolkie Skillet Chocochips",
    description:
      "Galleta tibia hecha en casa con helado casero derritiéndose, crumble de chocolate, chocolate derretido y nuez garapiñada.",
    price: 179,
    currency: "MXN",
    imageUrl: "/img/postres/coolkie-chocochips.webp",
    tags: ["galleta", "helado", "chocolate"],
    available: true,
  },
  {
    id: "postre-coolkie-skillet-smores-vibes",
    category: "POSTRES",
    name: "Coolkie Skillet S'mores Vibes",
    description:
      "Galleta de chocolate dúo con helado, crumble de graham y chocolate con malvaviscos flameados. Termina con lluvia de chocolate.",
    price: 179,
    currency: "MXN",
    imageUrl: "/img/postres/coolkie-smores.webp",
    tags: ["smores", "chocolate", "malvavisco"],
    available: true,
  },
  {
    id: "postre-coolkie-skillet-peach-crumble-star",
    category: "POSTRES",
    name: "Coolkie Skillet Durazno Crumble Star",
    description:
      "Galleta de chispas de chocolate dúo con durazno caramelizado, crumble doradito y helado. Se corona con cajeta artesanal, toque de sal de mar y nuez garapiñada.",
    price: 179,
    currency: "MXN",
    imageUrl: "/img/postres/coolkie-apple-crumble.webp",
    tags: ["durazno", "cajeta", "crumble"],
    available: true,
  },
  {
    id: "postre-coolkie-duo",
    category: "POSTRES",
    name: "Coolkie Duo",
    description:
      "Galleta mitad chocolate, mitad vainilla.",
    price: 55,
    currency: "MXN",
    imageUrl: "/img/postres/galleta1.webp",
    tags: ["chocolate", "blanco", "chips"],
    available: true,
  },
  // {
  //   id: "postre-coolkie-chispas",
  //   category: "POSTRES",
  //   name: "Coolkie Chispas",
  //   description:
  //     "Galleta con chispas dulces.",
  //   price: 55,
  //   currency: "MXN",
  //   imageUrl: "/img/postres/galleta2.webp",
  //   tags: ["chispas", "dulce", "crumble"],
  //   available: true,
  // },
  {
    id: "postre-coolkie-nuez-chocolate",
    category: "POSTRES",
    name: "Coolkie Nuez y Chocolate",
    description:
      "Galleta de chocolate con nuez.",
    price: 55,
    currency: "MXN",
    imageUrl: "/img/postres/galleta3.webp",
    tags: ["chocolate", "nuez", "crumble"],
    available: true,
  },
  {
    id: "postre-coolkie-churro",
    category: "POSTRES",
    name: "Coolkie Churro",
    description:
      "Galleta de churro.",
    price: 55,
    currency: "MXN",
    imageUrl: "/img/postres/coolkie-churro.webp",
    tags: ["churro", "galleta", "crumble"],
    available: true,
  },
  {
    id: "postre-coolkie-skillet-combo",
    category: "POSTRES",
    name: "Coolkies Combo",
    description:
      "Tres galletas por un super precio. Elige entre nuestras deliciosas opciones y disfruta de una experiencia dulce única.",
    price: 149,
    currency: "MXN",
    imageUrl: "/img/postres/galleta-combo.webp",
    tags: ["chocolate", "nuez", "crumble"],
    available: true,
  },
  // {
  //   id: "postre-churro-bites",
  //   category: "POSTRES",
  //   name: "Churro Bites",
  //   description:
  //     "Deliciosos bocados de churro, crujientes por fuera y suaves por dentro. Perfectos para compartir (o no).",
  //   price: 119,
  //   currency: "MXN",
  //   imageUrl: "/img/postres/churro-bites.webp",
  //   tags: ["churro", "dulce", "compartir"],
  //   available: true,
  // },

  // =========================  
  // =========================

  {
    id: "bebida-honey-limonada",
    category: "POSTRES",
    name: "Honey Limonada",
    description:
      "Limonada con miel de agave. Dulce, ligera y perfecta para refrescar cualquier antojo. Pídela con agua mineral o Sprite… ¡y arma tu mood!",
    price: 89,
    currency: "MXN",
    imageUrl: "/img/bebidas/juzzy-honey-limonada.webp",
    tags: ["miel", "agave", "limonada"],
    available: true,
  },
  {
    id: "bebida-jazmin-soda",
    category: "POSTRES",
    name: "Blu Honey limonada",
    description:
      "Flores de jazmín, miel y burbujitas felices. Sabe a verano, descanso y buen rollo.",
    price: 89,
    currency: "MXN",
    imageUrl: "/img/bebidas/juzzy-honey-soda.webp",
    tags: ["miel", "agave", "tea"],
    available: true,
  },
  {
    id: "bebida-frutos-rojos",
    category: "POSTRES",
    name: "Frutos Rojos",
    description:
      "Color, sabor y energía. Frambuesa, fresa y zarzamora mezcladas para un trago dulce con actitud.",
    price: 89,
    currency: "MXN",
    imageUrl: "/img/bebidas/juzzy-frutos-rojos.webp",
    tags: ["frambuesa", "fresa", "zarzamora"],
    available: true,
  },
  // {
  //   id: "bebida-pepino-chia",
  //   category: "POSTRES",
  //   name: "Pepino con Chía",
  //   description:
  //     "Ultra fresca y ligerita. De esas que te rescatan del calor y te regresan a la vida.",
  //   price: 89,
  //   currency: "MXN",
  //   imageUrl: "/img/bebidas/coolkie-apple-crumble.jpg",
  //   tags: ["pepino", "chia", "frescura"],
  //   available: true,
  // },
  {
    id: "bebida-naranja-miel-y-jazmin",
    category: "POSTRES",
    name: "Naranja con Miel y Jazmín",
    description:
      "Naranja brillante con un toque floral. Inesperada, elegante y sorprendentemente adictiva.",
    price: 89,
    currency: "MXN",
    imageUrl: "/img/bebidas/juzzy-naranja-jazmin.webp",
    tags: ["naranja", "miel", "jazmin"],
    available: true,
  },
  {
    id: "bebida-maracuya-naranja",
    category: "POSTRES",
    name: "Maracuyá con Naranja",
    description:
      "Tropical, vibrante y con ese punch ácido que enamora. Pura vibra playera en un vaso.",
    price: 89,
    currency: "MXN",
    imageUrl: "/img/bebidas/juzzy-maracuya.webp",
    tags: ["maracuya", "naranja", "tropical"],
    available: true,
  },

  {
    id: "bebida-rooky-fresas",
    category: "POSTRES",
    name: "Rooky Fresas con Crema",
    description:
      "Bebida helada con fresas y cremita. Fresco, frutal y brutalmente rico.",
    price: 89,
    currency: "MXN",
    imageUrl: "/img/bebidas/rocky-fresas.webp",
    tags: ["fresas", "cafe", "crema"],
    available: true,
  },
  {
    id: "bebida-rooky-cajeta",
    category: "POSTRES",
    name: "Rooky Cajeta",
    description:
      "Bebida helada con cajeta. Dulce, suave y bien mexicano.",
    price: 89,
    currency: "MXN",
    imageUrl: "/img/bebidas/rocky-cajeta.webp",
    tags: ["cajeta", "cafe", "postre"],
    available: true,
  },
  {
    id: "bebida-rooky-matcha-azul",
    category: "POSTRES",
    name: "Rooky Matcha Azul",
    description:
      "Bebida helada con matcha azul. Fresco, vibrante y listo para el selfie.",
    price: 89,
    currency: "MXN",
    imageUrl: "/img/bebidas/rocky-matcha-azul.webp",
    tags: ["matcha", "cafe", "postre"],
    available: true,
  },
  {
    id: "bebida-rooky-chocoreta",
    category: "POSTRES",
    name: "Rooky Chocoreta",
    description:
      "Bebida helada con chocolate y menta. Refrescante, cool y 100% JIMMYS.",
    price: 89,
    currency: "MXN",
    imageUrl: "/img/bebidas/rocky-chocoreta.webp",
    tags: ["chocolate", "menta", "cafe"],
    available: true,
  },
  {
    id: "bebida-rooky-nutella",
    category: "POSTRES",
    name: "Rooky Nutella",
    description:
      "Bebida helada con Nutella. Cremoso, chocolatoso y totalmente antojadizo.",
    price: 89,
    currency: "MXN",
    imageUrl: "/img/bebidas/rocky-nutella.webp",
    tags: ["nutella", "chocolate", "postre"],
    available: true,
  },

  // =========================
  // Promociones superbowl
  // =========================
  
  // {
  //   id: "paquete-patriots",
  //   category: "PROMOCIONES",
  //   name: "Paquete Patriots",
  //   description:
  //     "1 alitas truffalo, 1 alitas jack bbq, 1 alitas buffaranch, 1 alitas buffalo classic, 1 pizza peperoníssima, 1 pizza hot mammy, 3 órdenes epic fries",
  //   price: 1154,
  //   currency: "MXN",
  //   imageUrl: "/img/promociones/promo-img.webp",
  //   tags: ["alitas", "pizza", "papas"],
  //   available: false,
  // },
  // {
  //   id: "paquete-seahawk",
  //   category: "PROMOCIONES",
  //   name: "Paquete Seahawks",
  //   description:
  //     "2 burgers majestic, 2 burgers jimmys royale, 1 pizza peperoníssima, 1 pizza hot mammy, 3 órdenes epic fries",
  //   price: 1214,
  //   currency: "MXN",
  //   imageUrl: "/img/promociones/promo-img.webp",
  //   tags: ["burger", "pizza", "papas"],
  //   available: false,
  // },

  // =========================
  // Promociones valentine
  // =========================

  {
    id: "a-tu-manera",
    category: "PROMOCIONES",
    name: "A tu manera",
    description:
      "1 Burger (Royale o Majestic) con Papas o 1 Pizza Cheese Crust Peperonísima + 1 JUZZY (bebida refrescante) + 1 COOLKIE (sabor a elegir)",
    price: 329,
    currency: "MXN",
    imageUrl: "/img/promociones/a-tu-manera.webp",
    tags: ["burger", "pizza", "papas"],
    available: true,
    options: [
      {
        id: "atumanera-principal",
        title: "Elige tu plato principal",
        type: "single",
        required: true,
        items: [
          { id: "royale-papas", label: "Royale Burger con Papas" },
          { id: "majestic-papas", label: "Majestic Bacon Burger con Papas" },
          { id: "pizza-peperonisima", label: "Pizza Cheese Crust Peperonísima" },
        ],
      },
      {
        id: "atumanera-juzzy",
        title: "Elige tu JUZZY",
        type: "single",
        required: true,
        items: [
          { id: "bebida-honey-limonada", label: "Juzzy Honey Limonada" },
          { id: "bebida-jazmin-soda", label: "Juzzy Honey Soda" },
          { id: "bebida-frutos-rojos", label: "Juzzy Frutos Rojos" },
          { id: "bebida-naranja-miel-y-jazmin", label: "Juzzy Naranja Miel y Jazmín" },
          { id: "bebida-maracuya-naranja", label: "Juzzy Maracuyá Naranja" },
        ],
      },
      {
        id: "atumanera-coolkie",
        title: "Elige tu COOLKIE",
        type: "single",
        required: true,
        items: [
          { id: "coolkie-duo", label: "Coolkie Duo" },
          { id: "coolkie-chispas", label: "Coolkie Chispas" },
          { id: "coolkie-nuez-chocolate", label: "Coolkie Nuez y Chocolate" },
          { id: "coolkie-churro", label: "Coolkie Churro" },
          ],
      },      
    ],
  },
  {
    id: "match-perfecto",
    category: "PROMOCIONES",
    name: "Match Perfecto",
    description:
      "1 Pizza Cheese Crust Dinamita Explosión + 1 orden de Boneless (elige tu salsa) + 2 JUZZYS + 2 COOLKIES (sabor a elegir)",
    price: 649,
    currency: "MXN",
    imageUrl: "/img/promociones/match-perfecto.webp",
    tags: ["pizza", "Boneless", "Juzzy", "Coolkie"],
    available: true,
    options: [
      {
        id: "match-boneless-salsa",
        title: "Salsa de tu Boneless",
        type: "single",
        required: true,
        items: [
          { id: "buffalo-classic", label: "Buffalo Classic" },
          { id: "jack-bbq-smoke", label: "Jack BBQ Smoke" },
          { id: "buffaranch", label: "BuffaRanch" },
          { id: "hot-honey", label: "Hot Honey" },
          { id: "truffalo-supreme", label: "Truffalo Supreme" },
          { id: "korean-crunch", label: "Korean Crunch" },
        ],
      },
      {
        id: "match-juzzy-1",
        title: "Elige tu JUZZY #1",
        type: "single",
        required: true,
        items: [
          { id: "bebida-honey-limonada", label: "Juzzy Honey Limonada" },
          { id: "bebida-jazmin-soda", label: "Juzzy Honey Soda" },
          { id: "bebida-frutos-rojos", label: "Juzzy Frutos Rojos" },
          { id: "bebida-naranja-miel-y-jazmin", label: "Juzzy Naranja Miel y Jazmín" },
          { id: "bebida-maracuya-naranja", label: "Juzzy Maracuyá Naranja" },
        ],
      },
      {
        id: "match-juzzy-2",
        title: "Elige tu JUZZY #2",
        type: "single",
        required: true,
        items: [
          { id: "bebida-honey-limonada", label: "Juzzy Honey Limonada" },
          { id: "bebida-jazmin-soda", label: "Juzzy Honey Soda" },
          { id: "bebida-frutos-rojos", label: "Juzzy Frutos Rojos" },
          { id: "bebida-naranja-miel-y-jazmin", label: "Juzzy Naranja Miel y Jazmín" },
          { id: "bebida-maracuya-naranja", label: "Juzzy Maracuyá Naranja" },
        ],
      },
      {
        id: "match-coolkie-1",
        title: "COOLKIE #1",
        type: "single",
        required: true,
        items: [
          { id: "coolkie-duo", label: "Coolkie Duo" },
          { id: "coolkie-chispas", label: "Coolkie Chispas" },
          { id: "coolkie-nuez-chocolate", label: "Coolkie Nuez y Chocolate" },
          { id: "coolkie-churro", label: "Coolkie Churro" },
        ],
      },
      {
        id: "match-coolkie-2",
        title: "COOLKIE #2",
        type: "single",
        required: true,
        items: [
          { id: "coolkie-duo", label: "Coolkie Duo" },
          { id: "coolkie-chispas", label: "Coolkie Chispas" },
          { id: "coolkie-nuez-chocolate", label: "Coolkie Nuez y Chocolate" },
          { id: "coolkie-churro", label: "Coolkie Churro" },
        ],
      },
    ],
  },
  {
    id: "entre-amigos",
    category: "PROMOCIONES",
    name: "Entre Amigos",
    description:
      "1 Orden de Epic Fries + 1 orden de Mac Attack bombs + 1 Pizza Cheese Crust Pepperonísima + 1 Pizza Cheese Crust Dinamita Explosión + 1 orden de Boneless (elige tu salsa) + 4 JUZZYS o ROOKYS + 4 COOLKIES (sabor a elegir)",
    price: 1379,
    currency: "MXN",
    imageUrl: "/img/promociones/entre-amigos.webp",
    tags: ["burger", "pizza", "papas"],
    available: true,
    options: [
      {
        id: "entre-amigos-boneless-salsa",
        title: "Salsa de tu Boneless",
        type: "single",
        required: true,
        items: [
          { id: "buffalo-classic", label: "Buffalo Classic" },
          { id: "jack-bbq-smoke", label: "Jack BBQ Smoke" },
          { id: "buffaranch", label: "BuffaRanch" },
          { id: "hot-honey", label: "Hot Honey" },
          { id: "truffalo-supreme", label: "Truffalo Supreme" },
          { id: "korean-crunch", label: "Korean Crunch" },
        ],
      },
      {
        id: "entre-amigos-juzzy-1",
        title: "Elige tu JUZZY #1",
        type: "single",
        required: true,
        defaultItemId: "bebida-honey-limonada",
        items: [
          { id: "bebida-honey-limonada", label: "Juzzy Honey Limonada" },
          { id: "bebida-jazmin-soda", label: "Juzzy Honey Soda" },
          { id: "bebida-frutos-rojos", label: "Juzzy Frutos Rojos" },
          { id: "bebida-naranja-miel-y-jazmin", label: "Juzzy Naranja Miel y Jazmín" },
          // { id: "bebida-maracuya-naranja", label: "Juzzy Maracuyá Naranja" },
        ],
      },
      {
        id: "entre-amigos-juzzy-2",
        title: "Elige tu JUZZY #2",
        type: "single",
        required: true,
        defaultItemId: "bebida-jazmin-soda",
        items: [
          { id: "bebida-honey-limonada", label: "Juzzy Honey Limonada" },
          { id: "bebida-jazmin-soda", label: "Juzzy Honey Soda" },
          { id: "bebida-frutos-rojos", label: "Juzzy Frutos Rojos" },
          { id: "bebida-naranja-miel-y-jazmin", label: "Juzzy Naranja Miel y Jazmín" },
          // { id: "bebida-maracuya-naranja", label: "Juzzy Maracuyá Naranja" },
        ],
      },
      {
        id: "entre-amigos-juzzy-3",
        title: "Elige tu JUZZY #3",
        type: "single",
        required: true,
        defaultItemId: "bebida-frutos-rojos",
        items: [
          { id: "bebida-honey-limonada", label: "Juzzy Honey Limonada" },
          { id: "bebida-jazmin-soda", label: "Juzzy Honey Soda" },
          { id: "bebida-frutos-rojos", label: "Juzzy Frutos Rojos" },
          { id: "bebida-naranja-miel-y-jazmin", label: "Juzzy Naranja Miel y Jazmín" },
          // { id: "bebida-maracuya-naranja", label: "Juzzy Maracuyá Naranja" },
        ],
      },
      {
        id: "entre-amigos-juzzy-4",
        title: "Elige tu JUZZY #4",
        type: "single",
        required: true,
        defaultItemId: "bebida-naranja-miel-y-jazmin",
        items: [
          { id: "bebida-honey-limonada", label: "Juzzy Honey Limonada" },
          { id: "bebida-jazmin-soda", label: "Juzzy Honey Soda" },
          { id: "bebida-frutos-rojos", label: "Juzzy Frutos Rojos" },
          { id: "bebida-naranja-miel-y-jazmin", label: "Juzzy Naranja Miel y Jazmín" },
          // { id: "bebida-maracuya-naranja", label: "Juzzy Maracuyá Naranja" },
        ],
      },
      {
        id: "entre-amigos-rooky-1",
        title: "Elige tu ROOKY #1",
        type: "single",
        required: true,
        defaultItemId: "bebida-rooky-fresas",
        items: [
          { id: "bebida-rooky-fresas", label: "Rooky Fresas con Crema" },
          { id: "bebida-rooky-cajeta", label: "Rooky Honey Cajeta" },
          { id: "bebida-rooky-matcha-azul", label: "Rooky Matcha Azul" },
          // { id: "bebida-rooky-chocoreta", label: "Rooky Chocoreta" },
          { id: "bebida-rooky-nutella", label: "Rooky Nutella" },
        ],
      },
      {
        id: "entre-amigos-rooky-2",
        title: "Elige tu ROOKY #2",
        type: "single",
        required: true,
        defaultItemId: "bebida-rooky-cajeta",
        items: [
          { id: "bebida-rooky-fresas", label: "Rooky Fresas con Crema" },
          { id: "bebida-rooky-cajeta", label: "Rooky Honey Cajeta" },
          { id: "bebida-rooky-matcha-azul", label: "Rooky Matcha Azul" },
          // { id: "bebida-rooky-chocoreta", label: "Rooky Chocoreta" },
          { id: "bebida-rooky-nutella", label: "Rooky Nutella" },
        ],
      },
      {
        id: "entre-amigos-rooky-3",
        title: "Elige tu ROOKY #3",
        type: "single",
        required: true,
        defaultItemId: "bebida-rooky-matcha-azul",
        items: [
          { id: "bebida-rooky-fresas", label: "Rooky Fresas con Crema" },
          { id: "bebida-rooky-cajeta", label: "Rooky Honey Cajeta" },
          { id: "bebida-rooky-matcha-azul", label: "Rooky Matcha Azul" },
          // { id: "bebida-rooky-chocoreta", label: "Rooky Chocoreta" },
          { id: "bebida-rooky-nutella", label: "Rooky Nutella" },
        ],
      },
      {
        id: "entre-amigos-rooky-4",
        title: "Elige tu ROOKY #4",
        type: "single",
        required: true,
        defaultItemId: "bebida-rooky-nutella",
        items: [
          { id: "bebida-rooky-fresas", label: "Rooky Fresas con Crema" },
          { id: "bebida-rooky-cajeta", label: "Rooky Honey Cajeta" },
          { id: "bebida-rooky-matcha-azul", label: "Rooky Matcha Azul" },
          // { id: "bebida-rooky-chocoreta", label: "Rooky Chocoreta" },
          { id: "bebida-rooky-nutella", label: "Rooky Nutella" },
        ],
      },
      {
        id: "entre-amigos-coolkie-1",
        title: "COOLKIE #1",
        type: "single",
        required: true,
        defaultItemId: "coolkie-duo",
        items: [
          { id: "coolkie-duo", label: "Coolkie Duo" },
          { id: "coolkie-chispas", label: "Coolkie Chispas" },
          { id: "coolkie-nuez-chocolate", label: "Coolkie Nuez y Chocolate" },
          { id: "coolkie-churro", label: "Coolkie Churro" },
        ],
      },
      {
        id: "entre-amigos-coolkie-2",
        title: "COOLKIE #2",
        type: "single",
        required: true,
        defaultItemId: "coolkie-chispas",
        items: [
          { id: "coolkie-duo", label: "Coolkie Duo" },
          { id: "coolkie-chispas", label: "Coolkie Chispas" },
          { id: "coolkie-nuez-chocolate", label: "Coolkie Nuez y Chocolate" },
          { id: "coolkie-churro", label: "Coolkie Churro" },
        ],
      },
      {
        id: "entre-amigos-coolkie-3",
        title: "COOLKIE #3",
        type: "single",
        required: true,
        defaultItemId: "coolkie-nuez-chocolate",
        items: [
          { id: "coolkie-duo", label: "Coolkie Duo" },
          { id: "coolkie-chispas", label: "Coolkie Chispas" },
          { id: "coolkie-nuez-chocolate", label: "Coolkie Nuez y Chocolate" },
          { id: "coolkie-churro", label: "Coolkie Churro" },
        ],
      },
      {
        id: "entre-amigos-coolkie-4",
        title: "COOLKIE #4",
        type: "single",
        required: true,
        defaultItemId: "coolkie-churro",
        items: [
          { id: "coolkie-duo", label: "Coolkie Duo" },
          { id: "coolkie-chispas", label: "Coolkie Chispas" },
          { id: "coolkie-nuez-chocolate", label: "Coolkie Nuez y Chocolate" },
          { id: "coolkie-churro", label: "Coolkie Churro" },
        ],
      },
    ],
  },
  

];

// Útil si quieres render por secciones
export const menuByCategory = menuItems.reduce<Record<MenuCategory, MenuItem[]>>(
  (acc, item) => {
    (acc[item.category] ||= []).push(item);
    return acc;
  },
  {} as Record<MenuCategory, MenuItem[]>
);
