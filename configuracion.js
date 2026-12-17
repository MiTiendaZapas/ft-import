/*
 * CONFIGURACIÓN DE LA TIENDA: FT IMPORT (mitiendastock.com/ft-import)
 * Stock automático de Brasil (sin G5 y sin el stock de casa). Precios: los de la tienda principal + $15.000.
 */
window.STORE_CONFIG = {
  id: "ft-import",
  // El catálogo lo arma el panel (productos que carga el cliente).
  manualStore: "ft-import",
  name: "FT Import",
  tagline: "Ropa importada y calzados",

  // Catálogo, fotos y motor: se toman del repositorio principal (no se copian).
  catalogBase: "/catalogo/",
  catalogOrder: "marca-modelo",
  catalogHeader: "compacto",


  // El logo lo sube el cliente desde su panel (Mi tienda).
  logo: {
    small: "marca/logo-ft-import-160.webp",
    large: "marca/logo-ft-import-512.webp",
    alt: "FT Import",
  },

  // Tema neutro. Para personalizarlo alcanza con cambiar estos colores.
  theme: {
    fonts: {
      stylesheet: "/motor/fuentes/fuentes.css",
      display: "'Barlow Condensed', 'Arial Narrow', sans-serif",
      body: "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif",
    },
    colors: {
      "bg": "#f5f5f3",
      "surface": "#ffffff",
      "surface-2": "#ececea",
      "border": "#d9d9d5",
      "text": "#18181b",
      "text-muted": "#5b5b63",
      "accent": "#18181b",
      "accent-strong": "#18181b",
      "accent-contrast": "#ffffff",
      "accent-gradient": "#18181b",
      "danger": "#c62828",
      "success": "#2e7d32",
    },
    colorScheme: "light",
    // Modo oscuro: abre en blanco, salvo que el celular o la computadora del
    // cliente esté configurado en oscuro. Con el botón del header se cambia a mano.
    darkColors: {
      "bg": "#111113",
      "surface": "#1a1a1d",
      "surface-2": "#26262a",
      "border": "#34343a",
      "text": "#f4f4f5",
      "text-muted": "#a1a1aa",
      "accent": "#f4f4f5",
      "accent-strong": "#ffffff",
      "accent-contrast": "#111113",
      "accent-gradient": "#f4f4f5",
      "danger": "#ef5350",
      "success": "#66bb6a",
    },
    density: "compacta",
  },

  // El mensaje del pedido no dice "El envío se coordina aparte".
  orderShippingNote: false,

  contact: {
    whatsappQueries: "5491153773771",
    whatsappOrders: "5491153773771",
    // Provisorio (es el de la plataforma): hasta que el cliente cargue el suyo en su panel,
    // la tienda no muestra botones de WhatsApp. Al cargarlo, esto ya no cuenta.
    whatsappPending: true,
  },

  // COMPLETAR: redes de la clienta. Si la lista está vacía, no se muestran.
  social: [],

  channels: {
    minorista: {
      label: "Tienda",
      page: "./",
      prices: "precios-minorista.json",
      share: "link",
      hero: {
        showSocial: true,
        brandAccess: false,
        lastPairs: false,
        text: "",
        points: [],
      },
    },
  },

  pages: [
    { id: "como-comprar", label: "Cómo comprar", file: "como-comprar/", menu: true },
  ],

  sizeChart: null,

  // En el pedido no se piden datos: el envío se coordina por WhatsApp.
  shipping: {
    methods: {
      envio: {
        label: "Envío a coordinar",
        icon: "truck",
        summary: "Coordinamos el envío y su costo por WhatsApp.",
      },
    },
  },

  howToBuy: {
    title: "Cómo comprar",
    lead: "Arma tu pedido en la tienda y lo terminamos por WhatsApp. No se paga nada en la web.",
    steps: [
      { title: "Elige tus productos", text: "Elige el producto (y el talle, si tiene) y agrégalo a tu pedido." },
      { title: "Revisa tu pedido", text: "En “Tu pedido” ves los productos que elegiste y el total." },
      { title: "Envíalo por WhatsApp", text: "Toca “Enviar pedido por WhatsApp” y se arma el mensaje con todo el detalle." },
      { title: "Confirmamos y coordinamos", text: "Verificamos el stock, te confirmamos el pedido y coordinamos el pago y la entrega." },
    ],
  },

  // Al pie: aviso grande "¿Quieres una tienda así?" (lleva a mitiendastock.com).
  platformPromo: {
    title: "¿Quieres una tienda así para tu negocio?",
    text: "Con tu nombre, tu logo y tus productos. Tus clientes arman el pedido y te llega listo a tu WhatsApp. Pruébala 7 días gratis.",
    ctaLabel: "Pruébala gratis",
  },
  platformCredit: {
    enabled: true,
    text: "¿Quieres una tienda así?",
    whatsapp: "5491153773771",
    message: "¡Hola! Vi la tienda de {tienda} y quiero una tienda así para mi negocio.",
  },

  footer: {
    description: "Pedidos por WhatsApp.",
    legal: "Los pedidos se confirman por WhatsApp. No se realizan cobros en este sitio.",
  },

  // Las categorías las crea el cliente en su panel.
  categories: {},
};
