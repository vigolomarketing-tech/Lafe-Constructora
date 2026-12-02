// Lafe Constructora — todo el contenido editable vive acá.
// Lo marcado con "PENDIENTE CLIENTE" hay que confirmarlo con Andrea y Hugo antes de publicar.

const CONFIG = {
  negocio: {
    nombre: "Lafe Constructora",
    rubro: "Fábrica de casas premoldeadas",
    localidad: "Gregorio de Laferrere",
    duenos: "Andrea y Hugo",
    anios: 50, // "Más de 50 años en el rubro de la construcción" (banner del cliente)
  },

  colores: {
    navy: "#0f2a52",
    navy2: "#1c4a8f",
    naranja: "#f26a21",
    verde: "#3f8f4e",
    crema: "#fbf7f1",
    arena: "#efe6d8",
    texto: "#1c2433",
  },

  contacto: {
    whatsapp: "5491155078418",
    mensajeWhatsapp: "¡Hola! Vi su web y quería consultar por una casa premoldeada.",
    telefono: "+54 9 11 5507-8418",
    telefonoLink: "+5491155078418",
    email: "lafeconstructora2507@gmail.com",
    instagram: "https://www.instagram.com/lafe_constructora_",
    facebook: "https://www.facebook.com/Lafe-constructora", // PENDIENTE CLIENTE: confirmar link exacto
    facebookSeguidores: 7400, // 7.411 "me gusta" al 02/12/2026
    direccion: "Soberanía Nacional 2507, B1757KHS Gregorio de Laferrere, Buenos Aires",
    mapsEmbed: "https://www.google.com/maps?q=Soberan%C3%ADa+Nacional+2507,+Gregorio+de+Laferrere,+Buenos+Aires&output=embed",
    mapsLink: "https://www.google.com/maps/search/?api=1&query=Soberan%C3%ADa+Nacional+2507%2C+Gregorio+de+Laferrere%2C+Buenos+Aires",
  },

  atencion: "Atendemos solo con cita previa, todos los días. Escribinos por WhatsApp y coordinamos.",

  hero: {
    titulo: "Tu casa propia, <em>rápida, sólida</em> y con la cara de sus dueños",
    texto: "Fabricamos y armamos casas premoldeadas con construcción rápida, limpia y sin obras tradicionales. Te atienden Andrea y Hugo personalmente, y podés pagar al contado o financiado.",
  },

  // Datos de confianza (de su banner y redes)
  confianza: [
    { icono: "users", titulo: "Atención de los dueños", texto: "Hablás directo con Andrea y Hugo." },
    { icono: "dollar", titulo: "Contado y financiada", texto: "Armamos la forma de pago con vos." },
    { icono: "brick", titulo: "Entrega en obra gris", texto: "Estructura lista para tus terminaciones." },
  ],

  beneficios: [
    { icono: "leaf", color: "verde", titulo: "Sustentables", texto: "Materiales eficientes y amigables con el medio ambiente." },
    { icono: "timer", color: "naranja", titulo: "Prácticas", texto: "Construcción rápida, limpia y sin obras tradicionales." },
    { icono: "shield", color: "navy", titulo: "Robustas", texto: "Estructuras sólidas, seguras y diseñadas para durar." },
  ],

  // Modelos del catálogo de WhatsApp Business. tipo = forma del modelo 3D.
  // medidas en m². PENDIENTE CLIENTE: confirmar medidas disponibles de dos plantas y americana.
  modelos: [
    {
      id: "clasica", tipo: "clasica", nombre: "Clásica a dos aguas",
      texto: "La de siempre: simple, firme y rápida de armar. Ideal como primera vivienda, casa de fin de semana o ampliación.",
      ambientes: "Habitación, cocina comedor y baño",
      medidas: [15, 20, 25, 30, 34], medidaInicial: 25, precio: null, foto: "img/modelo-clasica.webp",
    },
    {
      id: "minimalista", tipo: "minimalista", nombre: "Minimalista",
      texto: "Líneas rectas, techo plano y un diseño moderno. La más elegida por quienes quieren una casa actual.",
      ambientes: "Living, cocina, baños y dormitorios según la medida",
      medidas: [36, 46, 84, 104], medidaInicial: 46, precio: null, foto: "img/modelo-minimalista.webp",
    },
    {
      id: "galeria", tipo: "galeria", nombre: "Minimalista con galería",
      texto: "El diseño minimalista con una galería cubierta al frente, para disfrutar del patio todo el año.",
      ambientes: "Galería, living, cocina, baños y dormitorios",
      medidas: [45, 84, 104], medidaInicial: 84, precio: null, foto: "img/modelo-galeria.webp",
    },
    {
      id: "dosplantas", tipo: "dosplantas", nombre: "Dos plantas",
      texto: "Más metros en el mismo terreno: dormitorios arriba, living y cocina abajo.",
      ambientes: "Planta baja y planta alta",
      medidas: [60, 80, 100], medidaInicial: 80, precio: null, foto: "img/modelo-dosplantas.webp",
    },
    {
      id: "americana", tipo: "americana", nombre: "Tipo americana",
      texto: "Techo de chapa a un agua y planta alargada. Práctica, liviana y muy rápida de construir.",
      ambientes: "Ambientes en línea: dormitorio, cocina comedor y baño",
      medidas: [18, 25, 34], medidaInicial: 25, precio: null, foto: "img/modelo-americana.webp",
    },
  ],

  // Promociones vistas en el Instagram del cliente (PENDIENTE CLIENTE: confirmar precios y vigencia)
  promos: [
    { id: "promo25", titulo: "Casa de 25 m²", detalle: "Habitación, cocina comedor y baño. Obra gris.", precio: 8600000, nota: "Precio contado" },
    { id: "promo36", titulo: "Casa de 36 m² estilo moderno", detalle: "Diseño minimalista. Obra gris.", precio: 12000000, nota: "Precio de referencia" },
  ],
  avisoPrecios: "Precios de referencia en pesos. Pedinos el presupuesto actualizado sin cargo.",

  pasos: [
    { titulo: "Nos escribís", texto: "Por WhatsApp o llamada. Nos contás qué terreno tenés y qué casa soñás." },
    { titulo: "Te asesoramos", texto: "Andrea y Hugo te reciben, te muestran modelos y te pasan el presupuesto sin cargo." },
    { titulo: "Elegimos y acordamos", texto: "Definimos modelo, medidas y forma de pago: contado o financiada." },
    { titulo: "Fabricamos y armamos", texto: "Construimos tu casa premoldeada y la montamos en tu terreno, de forma rápida y limpia." },
  ],

  resenas: [
    // PENDIENTE CLIENTE: pedir autorización y nombre/inicial de la clienta (mensaje publicado en su Instagram)
    { autor: "Clienta de Lafe Constructora", texto: "Superó mi expectativa al 100%. Es hermosa, las aberturas son súper de calidad y el equipo de trabajo un 10. Sobre todo destaco el trato y el compromiso que tuvieron desde el día 1." },
    { autor: "Clienta de Lafe Constructora", texto: "Hoy en día es muy difícil confiar. Ojalá quienes tengan el sueño de la casa puedan encontrarlos como los encontramos nosotros, porque cumplieron al 100%." },
  ],

  faq: [
    { p: "¿Qué es una casa premoldeada?", r: "Es una casa cuyas paredes y estructura se fabrican en paneles y se montan en tu terreno. Por eso la obra es mucho más rápida y limpia que una construcción tradicional." },
    { p: "¿Puedo pagarla en cuotas?", r: "Sí. Vendemos al contado y financiado. Te armamos el plan según lo que necesites cuando pidas tu presupuesto." },
    { p: "¿Qué significa «obra gris»?", r: "Entregamos la casa construida y cerrada, lista para que hagas las terminaciones a tu gusto. Consultanos qué incluye cada modelo." }, // PENDIENTE CLIENTE: confirmar alcance exacto de la obra gris
    { p: "¿Hacen otras medidas o modelos?", r: "Sí, hacemos casas desde 15 m² hasta más de 100 m², de una o dos plantas. Si tenés un plano propio, mandánoslo y lo evaluamos." },
    { p: "¿Puedo ir a conocerlos?", r: "Claro. Atendemos con cita previa en Gregorio de Laferrere. Coordinamos el día y horario por WhatsApp." },
  ],

  seo: {
    titulo: "Casas premoldeadas en Laferrere | Lafe Constructora",
    descripcion: "Fábrica de casas premoldeadas en Gregorio de Laferrere. Más de 50 años en la construcción. Contado y financiada. Pedí tu presupuesto por WhatsApp.",
    url: "https://vigolomarketing-tech.github.io/Lafe-Constructora/", // PENDIENTE: dominio definitivo
    ogImage: "img/og.webp",
  },

  admin: {
    // Solo demo. En la web entregada el panel se conecta a la base de datos y se protege con usuario y contraseña.
    pin: "1234",
  },
};

window.CONFIG = CONFIG;
