export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface Article {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  keywords: string;
  category: string;
  publishedAt: string;
  readTime: string;
  coverImage: string;
  coverAlt: string;
  quickAnswer: string;
  sections: ArticleSection[];
  relatedLinks: { label: string; to: string }[];
  whatsappPrompt: string;
  faqs: { question: string; answer: string }[];
}

export const ARTICLES: Article[] = [
  {
    slug: 'donde-comprar-ropa-y-vestidos-pintados-a-mano-san-gil-colombia',
    title: 'Dónde comprar ropa y vestidos pintados a mano en San Gil y Colombia',
    seoTitle: 'Dónde Comprar Ropa y Vestidos Pintados a Mano en San Gil',
    description:
      'Guía completa para comprar ropa para mujer y vestidos pintados a mano en San Gil, Santander y toda Colombia. Creaciones de autor con asesoría por WhatsApp.',
    keywords:
      'ropa san gil, vestidos san gil, donde se compra ropa, donde comprar vestidos para mujer en colombia, ropa para mujer, adriana barrera',
    category: 'Guía de Compra · San Gil',
    publishedAt: '2026-12-05',
    readTime: '4 min de lectura',
    coverImage: '/images/products/vestido-reina-naturaleza-1.jpeg',
    coverAlt: 'Vestido Reina de la Naturaleza pintado a mano en San Gil, Santander',
    quickAnswer:
      'Puedes comprar ropa y vestidos pintados a mano en San Gil, Santander directamente en el catálogo oficial de Adriana Barrera (adrianabarrera.com) o con asesoría inmediata por WhatsApp al +57 310 287 6527. Ofrecemos entregas en San Gil, envío gratis a Colombia por compras desde $300.000 COP y envíos internacionales.',
    sections: [
      {
        heading: 'Moda artesanal en San Gil: arte aplicado a la vida',
        paragraphs: [
          'Si buscas ropa en San Gil que se aleje de la producción en serie, el taller de Adriana Barrera ofrece creaciones de autor intervenidas a mano alzada con pincel. Cada vestido, blusa o chaqueta en denim toma inspiración de la biodiversidad de Santander: guacamayas azules, colibríes, mariposas endémicas y el momotus equatorialis.',
          'Al tratarse de piezas únicas pintadas sobre lino olán y algodón rígido, no existen dos prendas exactamente iguales. Puedes elegir diseños listos para entrega inmediata o consultar disponibilidad de tallas S, M, L y talla única directamente con el taller.',
        ],
      },
      {
        heading: 'Qué prendas y piezas puedes adquirir en la boutique',
        paragraphs: [
          'Nuestro catálogo combina ropa para mujer con piezas artesanales para el hogar y obras de arte en lienzo:',
        ],
        table: {
          headers: ['Categoría', 'Materiales principales', 'Rango de precios (COP)'],
          rows: [
            ['Vestidos para dama y de gala', 'Lino Olán con forro interno y corte princesa', '$ 180.000 – $ 360.000'],
            ['Chaquetas en Denim', 'Denim rígido intervenido en acrílico textil', '$ 160.000'],
            ['Blusas y Blusones', 'Lino Olán con detalles en croché y lazo', '$ 150.000'],
            ['Canastos para el Hogar', 'Palma de Iraca, fique y croché hecho a mano', '$ 60.000 – $ 90.000'],
            ['Galería de Arte', 'Óleo y acrílico sobre lienzo (con marco en pino)', '$ 100.000 – $ 250.000'],
          ],
        },
      },
      {
        heading: 'Cómo comprar paso a paso desde San Gil o cualquier ciudad de Colombia',
        paragraphs: [
          'Hemos simplificado el proceso para que recibas atención personalizada antes de pagar:',
        ],
        bullets: [
          'Explora las colecciones de Vestidos, Mujer, Hogar o Galería de Arte en la tienda en línea.',
          'Revisa la guía de tallas (S, M, L) y la ficha técnica de cada prenda.',
          'Haz clic en "Pedir / Consultar por WhatsApp" para confirmar disponibilidad inmediata y medidas exactas.',
          'Coordina tu entrega en San Gil o tu envío nacional a Bogotá, Medellín, Bucaramanga, Cali o cualquier municipio de Colombia.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Ver Vestidos Pintados a Mano', to: '/categoria/vestidos' },
      { label: 'Explorar Ropa para Mujer', to: '/categoria/mujer' },
      { label: 'Ver Vestido Reina de la Naturaleza', to: '/producto/vestido-reina-naturaleza' },
    ],
    whatsappPrompt:
      'Hola Adriana, leí la guía de compra en San Gil y quiero consultar qué vestidos y prendas tienes disponibles hoy.',
    faqs: [
      {
        question: '¿Dónde comprar vestidos para mujer pintados a mano en Colombia?',
        answer:
          'En www.adrianabarrera.com puedes comprar vestidos pintados a mano confeccionados en lino olán desde San Gil, Santander, con envíos asegurados a toda Colombia.',
      },
      {
        question: '¿Tienen envío gratis en Colombia?',
        answer:
          'Sí, ofrecemos envío gratis en Colombia para compras superiores a $300.000 COP, y entregas coordinadas directamente en San Gil.',
      },
    ],
  },
  {
    slug: 'creaciones-de-autor-vestidos-elegantes-pintados-a-mano',
    title: 'Creaciones de autor: vestidos elegantes para dama y piezas únicas',
    seoTitle: 'Creaciones de Autor: Vestidos Elegantes Pintados a Mano',
    description:
      'Descubre por qué los vestidos elegantes para dama pintados a mano de Adriana Barrera son piezas únicas de moda artesanal en Colombia.',
    keywords:
      'creaciones de autor, vestidos elegantes para dama, largo de gala, tiendas de ropa aesthetic, vestidos pintados a mano colombia',
    category: 'Creaciones de Autor',
    publishedAt: '2026-12-05',
    readTime: '4 min de lectura',
    coverImage: '/images/products/vestido-largo-azul-1.jpeg',
    coverAlt: 'Vestido Largo Momotus pintado a mano - Creación de autor Adriana Barrera',
    quickAnswer:
      'Una creación de autor en moda artesanal combina patronaje femenino (como corte princesa y escote cuadrado en lino olán) con pintura original a pincel. Piezas como el Vestido Largo Momotus ($320.000 COP) o el Vestido Reina de la Naturaleza ($360.000 COP) ofrecen elegancia irrepetible para eventos de día, celebraciones y ocasiones especiales.',
    sections: [
      {
        heading: 'Qué distingue a una creación de autor frente a la moda industrial',
        paragraphs: [
          'En las tiendas de ropa convencionales, cientos de personas llevan exactamente el mismo estampado digital. En cambio, en una boutique de creaciones de autor cada trazo nace del pulso de la artista sobre la tela ya confeccionada.',
          'En el taller de Adriana Barrera trabajamos sobre bases nobles como el Lino Olán azul medianoche o blanco natural, tejidos respirables ideales para el clima de Santander y eventos al aire libre.',
        ],
      },
      {
        heading: 'Tres siluetas destacadas para eventos y ocasiones especiales',
        paragraphs: [
          'Si buscas un vestido elegante para dama o una prenda protagonista para destacar con estética artística:',
        ],
        bullets: [
          'Vestido Reina de la Naturaleza (Talla L · $360.000 COP): confeccionado en Lino Olán con forro interno, escote cuadrado y corte princesa estilizado.',
          'Vestido Largo Momotus (Talla L · $320.000 COP): vestido largo de caída fluida en lino olán azul medianoche, pintado con el ave momotus equatorialis.',
          'Vestido Guacamayo Azul (Talla M · $270.000 COP): corte princesa en azul medianoche con pintura acrílica textil inspirada en las guacamayas colombianas.',
          'Chaqueta en Denim Rígido (Talla M · $160.000 COP): ideal para elevar looks casuales o estéticos con arte wearable de alto contraste.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Ver Vestido Largo Momotus', to: '/producto/vestido-largo-momotus' },
      { label: 'Ver Vestido Guacamayo Azul', to: '/producto/vestido-guacamayo-azul' },
      { label: 'Ver Chaqueta en Denim Rígido', to: '/producto/chaqueta-denim-rigido' },
    ],
    whatsappPrompt:
      'Hola Adriana, me encantaron tus creaciones de autor y vestidos elegantes. ¿Me asesoras para elegir el ideal según mi talla y ocasión?',
    faqs: [
      {
        question: '¿Se pueden usar estos vestidos para eventos elegantes o celebraciones de día?',
        answer:
          'Sí, el lino olán con corte princesa y caída larga ofrece un acabado sofisticado perfecto para matrimonios campestres, grados, celebraciones familiares y eventos culturales.',
      },
    ],
  },
  {
    slug: 'guia-cuidado-ropa-pintada-a-mano-lino-denim',
    title: 'Cómo cuidar la ropa pintada a mano en lino olán y denim rígido',
    seoTitle: 'Cómo Cuidar la Ropa Pintada a Mano: Guía de Lavado y Lino',
    description:
      'Aprende cómo lavar, secar y planchar tus vestidos y chaquetas pintadas a mano para conservar la pintura acrílica textil intacta por años.',
    keywords:
      'como lavar ropa pintada a mano, cuidado lino olan, pintura acrilica en tela, ropa artesanal colombia',
    category: 'Técnica y Cuidados',
    publishedAt: '2026-12-05',
    readTime: '3 min de lectura',
    coverImage: '/images/products/chaqueta-denim-1.jpeg',
    coverAlt: 'Chaqueta en denim rígido pintada a mano con acrílico textil',
    quickAnswer:
      'La pintura acrílica profesional para tela es permanente y resistente al agua una vez curada. Para conservar tus prendas de lino olán y denim como el primer día, lávalas a mano con agua fría y jabón suave, sécalas a la sombra y plánchalas por el reverso a temperatura media.',
    sections: [
      {
        heading: 'Por qué no se borra la pintura de nuestras prendas',
        paragraphs: [
          'En Adriana Barrera utilizamos pigmentos acrílicos formulados específicamente para fibras textiles como el lino olán y el denim rígido. Cada pincelada penetra la trama del tejido y se fija mediante un proceso de sellado térmico para resistir el uso cotidiano.',
        ],
      },
      {
        heading: 'Protocolo recomendado de lavado y conservación',
        paragraphs: [
          'Sigue esta tabla sencilla para alargar la vida útil tanto del lino como del arte pintado:',
        ],
        table: {
          headers: ['Paso', 'Recomendación', 'Qué evitar'],
          rows: [
            ['Lavado', 'A mano con agua fría y jabón neutro suave', 'No usar blanqueadores, cloro ni cepillos duros sobre la pintura'],
            ['Secado', 'Colgar en gancho a la sombra y al aire libre', 'No usar secadora de calor alto'],
            ['Planchado', 'Planchar por el revés a temperatura media o con paño protector', 'No apoyar la plancha directamente sobre el acrílico'],
            ['Almacenamiento', 'Guardar colgada en clóset ventilado', 'Evitar doblar bruscamente sobre trazos gruesos'],
          ],
        },
      },
    ],
    relatedLinks: [
      { label: 'Explorar Colección Mujer', to: '/categoria/mujer' },
      { label: 'Ver Novedades del Taller', to: '/categoria/novedades' },
    ],
    whatsappPrompt:
      'Hola Adriana, tengo una consulta sobre el cuidado de una prenda pintada a mano o quiero encargar una pieza.',
    faqs: [
      {
        question: '¿La pintura acrílica textil se cuartea o destiñe con el lavado?',
        answer:
          'No. Al usar acrílico especializado para tela y seguir el lavado a mano con agua fría y secado a la sombra, los colores mantienen su intensidad durante años.',
      },
    ],
  },
];
