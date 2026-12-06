import { useParams, Link } from 'react-router-dom';
import { PRODUCTS, Product } from '../data/products';
import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import ProductCard from '../components/ui/ProductCard';
import ProductQuickView from '../components/ui/ProductQuickView';
import SEOTags from '../components/seo/SEOTags';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface CategorySEOConfig {
  title: string;
  seoTitle: string;
  description: string;
  intro: string;
  keywords: string;
  editorialTitle: string;
  editorialParagraphs: string[];
  faqs: { question: string; answer: string }[];
}

const DEFAULT_EDITORIAL_PARAGRAPHS = [
  'Cada creación de Adriana Barrera nace en nuestro taller en San Gil, Santander, Colombia. Trabajamos piezas únicas pintadas a mano alzada con pincel sobre lino olán, denim rígido y palma de iraca.',
  'Si buscas ropa para mujer o piezas artesanales exclusivas, puedes consultar disponibilidad inmediata, medidas y envíos a toda Colombia o el exterior directamente por WhatsApp.',
];

const DEFAULT_FAQS = [
  {
    question: '¿Cómo comprar o apartar una pieza de esta colección?',
    answer:
      'Haz clic en el botón "Pedir / Consultar por WhatsApp" dentro de cualquier prenda o en el botón de WhatsApp en pantalla para confirmar disponibilidad, talla y envío inmediato desde San Gil, Santander.',
  },
  {
    question: '¿Realizan envíos a otras ciudades de Colombia y al exterior?',
    answer:
      'Sí, enviamos a Bogotá, Medellín, Bucaramanga, Cali y todo el país (envío gratis por compras desde $300.000 COP), además de envíos internacionales vía DHL o FedEx.',
  },
];

const CATEGORY_SEO: Record<string, CategorySEOConfig> = {
  novedades: {
    title: 'Novedades',
    seoTitle: 'Novedades en Ropa Pintada a Mano y Arte | San Gil',
    description:
      'Últimas creaciones de autor pintadas a mano por Adriana Barrera en San Gil, Santander. Vestidos, chaquetas en denim, canastos en iraca y obras originales.',
    intro:
      'Descubre las piezas recién salidas de nuestro taller en San Gil, Santander. Creaciones de autor en lino olán, denim rígido, iraca y lienzo.',
    keywords: 'novedades ropa pintada a mano, creaciones de autor, adriana barrera san gil',
    editorialTitle: 'Últimas creaciones de autor pintadas a mano en Santander',
    editorialParagraphs: [
      'En la sección de novedades reunimos los lanzamientos más recientes del taller de Adriana Barrera en San Gil: desde vestidos elegantes para dama en lino olán hasta chaquetas en denim rígido, canastos en iraca y cuadros en óleo o acrílico.',
      'Al ser piezas únicas sin producción en serie, cada lanzamiento cuenta con unidades limitadas por talla. Escríbenos por WhatsApp si deseas apartar una pieza o solicitar un diseño similar.',
    ],
    faqs: DEFAULT_FAQS,
  },
  mujer: {
    title: 'Mujer',
    seoTitle: 'Ropa para Mujer Pintada a Mano en San Gil, Colombia',
    description:
      'Ropa para mujer pintada a mano por Adriana Barrera en San Gil, Santander. Vestidos elegantes para dama, blusas en lino olán y chaquetas únicas con envío nacional.',
    intro:
      'Ropa para mujer en lino olán y denim intervenida a mano alzada con pincel. Diseños exclusivos inspirados en la fauna y flora de Santander, con envíos a toda Colombia.',
    keywords: 'ropa para mujer, ropa san gil, ropa pintada a mano mujer, boutique adriana barrera',
    editorialTitle: 'Ropa para mujer pintada a mano en San Gil, Colombia',
    editorialParagraphs: [
      'Si buscas dónde comprar ropa para mujer diferente en San Gil o en cualquier ciudad de Colombia, nuestra colección reúne vestidos, túnicas, blusas en lino olán y chaquetas en denim rígido con estética artesanal y artística.',
      'Cada prenda es intervenida con pigmentos acrílicos textiles de alta durabilidad para que lleves una obra de arte cómoda, respirable y lista para destacar tanto en eventos especiales como en looks cotidianos.',
    ],
    faqs: [
      {
        question: '¿Dónde queda ubicada la tienda de ropa para mujer Adriana Barrera?',
        answer:
          'Nuestro taller y boutique se encuentra en San Gil, Santander, Colombia. Atendemos entregas locales y enviamos a todo el país con asesoría personalizada por WhatsApp (+57 310 287 6527).',
      },
      ...DEFAULT_FAQS.slice(1),
    ],
  },
  vestidos: {
    title: 'Vestidos',
    seoTitle: 'Vestidos Pintados a Mano en San Gil | Elegantes para Dama',
    description:
      'Vestidos elegantes para dama pintados a mano en San Gil, Santander. Diseños largos y de gala en lino olán por Adriana Barrera. Envíos a toda Colombia.',
    intro:
      'Vestidos elegantes para dama y piezas largas de corte princesa pintadas a mano en lino olán. Piezas únicas diseñadas en San Gil, Santander.',
    keywords: 'vestidos san gil, vestidos elegantes para dama, largo de gala, vestidos pintados a mano colombia',
    editorialTitle: 'Vestidos elegantes para dama pintados a mano en San Gil',
    editorialParagraphs: [
      'Nuestros vestidos en San Gil están confeccionados en lino olán con acabados como corte princesa, escote cuadrado y forro interno para brindar estructura, frescura y caída impecable.',
      'Son una elección ideal para quienes buscan vestidos elegantes para dama o vestidos largos de gala campestre, matrimonios de día, grados y celebraciones en Colombia con diseños irrepetibles pintados a pincel.',
    ],
    faqs: [
      {
        question: '¿Qué tallas manejan en vestidos pintados a mano?',
        answer:
          'Trabajamos principalmente tallas S, M, L y piezas de talla única según cada diseño. Dentro de cada vestido encuentras las medidas de referencia (pecho, cintura y cadera) y puedes confirmar medidas exactas por WhatsApp.',
      },
      {
        question: '¿Puedo usar un vestido en lino olán pintado a mano para un evento elegante o grado?',
        answer:
          'Sí. Siluetas como el Vestido Reina de la Naturaleza o el Vestido Largo Momotus están diseñadas precisamente para eventos especiales, celebraciones de día y ocasiones formales.',
      },
    ],
  },
  blusas: {
    title: 'Blusas',
    seoTitle: 'Blusas y Blusones Pintados a Mano en Lino | Adriana Barrera',
    description:
      'Blusas y blusones pintados a mano en lino olán en San Gil, Colombia. Diseños botánicos y aves de Santander hechos a mano por Adriana Barrera.',
    intro:
      'Blusas y blusones artesanales en lino olán pintados a mano con detalles botánicos y aves colombianas.',
    keywords: 'blusas pintadas a mano, blusones en lino, ropa para mujer san gil',
    editorialTitle: 'Blusas y blusones en lino olán hechos a mano',
    editorialParagraphs: [
      'Nuestras blusas pintadas a mano combinan la frescura del lino olán con detalles en croché y trazos inspirados en colibríes y jardines de Santander.',
      'Son prendas versátiles que elevan cualquier pantalón o falda, disponibles para entrega en San Gil y envío a toda Colombia.',
    ],
    faqs: DEFAULT_FAQS,
  },
  pantalones: {
    title: 'Pantalones',
    seoTitle: 'Pantalones en Lino Pintados a Mano | Adriana Barrera',
    description:
      'Pantalones en lino olán pintados a mano por Adriana Barrera. Moda artesanal colombiana con envíos desde San Gil, Santander.',
    intro:
      'Pantalones confeccionados en lino olán y pintados a mano con trazos exclusivos de autor.',
    keywords: 'pantalones lino pintados a mano, ropa mujer san gil',
    editorialTitle: 'Pantalones en lino olán con intervención artística',
    editorialParagraphs: DEFAULT_EDITORIAL_PARAGRAPHS,
    faqs: DEFAULT_FAQS,
  },
  hogar: {
    title: 'Hogar',
    seoTitle: 'Canastos en Iraca y Decoración Artesanal | Adriana Barrera',
    description:
      'Canastos tejidos en palma de iraca, croché y fique pintados e intervenidos a mano en Santander, Colombia. Arte funcional para tu hogar.',
    intro:
      'Piezas tejidas en palma de iraca, fique y croché intervenidas artesanalmente para llevar la tradición de Santander a tus espacios.',
    keywords: 'canastos en iraca, decoracion artesanal colombia, hogar adriana barrera',
    editorialTitle: 'Arte artesanal para el hogar: canastos en iraca y fique',
    editorialParagraphs: [
      'Nuestra línea de hogar celebra la cestería tradicional colombiana con canastos en palma de iraca en tejido sencillo o doble, combinados con fique, zócalos en croché y borlas de colores.',
      'Cada canasto es una pieza decorativa y funcional perfecta para regalar o transformar ambientes cálidos en sala, comedor o estudio.',
    ],
    faqs: DEFAULT_FAQS,
  },
  canastos: {
    title: 'Canastos',
    seoTitle: 'Canastos Artesanales en Palma de Iraca | Adriana Barrera',
    description:
      'Canastos tejidos en iraca y fique hechos a mano en Colombia. Piezas decorativas y funcionales con envíos nacionales.',
    intro:
      'Canastos tejidos a mano en doble y sencillo tejido de iraca, combinados con fique y detalles en croché.',
    keywords: 'canastos en iraca, canastos artesanales santander',
    editorialTitle: 'Canastos artesanales en palma de iraca hechos en Colombia',
    editorialParagraphs: [
      'Elaborados a mano en palma de iraca y fique, nuestros canastos destacan por su resistencia, textura natural y acabados en croché.',
      'Consulta por WhatsApp las medidas exactas disponibles para entrega en San Gil o envío a cualquier ciudad de Colombia.',
    ],
    faqs: DEFAULT_FAQS,
  },
  'galeria-de-arte': {
    title: 'Galería de Arte',
    seoTitle: 'Galería de Arte Original | Óleo y Acrílico de Aves Colombianas',
    description:
      'Obras de arte originales al óleo y acrílico sobre lienzo inspiradas en aves de Santander y Colombia. Piezas firmadas por Adriana Barrera.',
    intro:
      'Cuadros originales en óleo y acrílico sobre lienzo que retratan las aves migratorias y endémicas de Santander y Colombia.',
    keywords: 'cuadros originales colombia, oleo sobre lienzo, acrilico aves santander, adriana barrera arte',
    editorialTitle: 'Obras originales en óleo y acrílico de aves de Santander',
    editorialParagraphs: [
      'La galería de arte de Adriana Barrera reúne pinturas originales sobre lienzo en formatos íntimos y medianos (desde 10x10 cm hasta 30x40 cm con marco en pino), dedicadas a especies como el cuco ardilla (Piaya cayana), colibríes y aves migratorias boreales como Setophaga ruticilla.',
      'Cada cuadro está firmado por la artista y listo para colgar o enviar debidamente embalado a cualquier ciudad de Colombia o del mundo.',
    ],
    faqs: [
      {
        question: '¿Las pinturas sobre lienzo son obras originales o impresiones?',
        answer:
          'Todas las piezas de nuestra Galería de Arte son pinturas originales hechas a mano en óleo o acrílico sobre lienzo por Adriana Barrera, no son réplicas impresas.',
      },
      ...DEFAULT_FAQS.slice(1),
    ],
  },
  arte: {
    title: 'Galería de Arte',
    seoTitle: 'Galería de Arte Original | Óleo y Acrílico de Aves Colombianas',
    description:
      'Obras de arte originales al óleo y acrílico sobre lienzo inspiradas en aves de Santander y Colombia. Piezas firmadas por Adriana Barrera.',
    intro:
      'Cuadros originales en óleo y acrílico sobre lienzo que retratan las aves migratorias y endémicas de Santander y Colombia.',
    keywords: 'cuadros originales colombia, oleo sobre lienzo, acrilico aves santander',
    editorialTitle: 'Obras originales en óleo y acrílico de aves de Santander',
    editorialParagraphs: [
      'La galería de arte de Adriana Barrera reúne pinturas originales sobre lienzo dedicadas a la avifauna de Santander y Colombia.',
      'Cada cuadro está firmado por la artista y disponible para envío protegido a todo el país.',
    ],
    faqs: DEFAULT_FAQS,
  },
  oleo: {
    title: 'Óleo',
    seoTitle: 'Pinturas al Óleo sobre Lienzo Originales | Adriana Barrera',
    description:
      'Obras originales pintadas al óleo sobre lienzo por Adriana Barrera. Arte colombiano inspirado en aves migratorias.',
    intro: 'Obras originales pintadas al óleo sobre lienzo, listas para coleccionar.',
    keywords: 'oleo sobre lienzo colombia, pinturas aves santander',
    editorialTitle: 'Pinturas al óleo sobre lienzo inspiradas en aves migratorias',
    editorialParagraphs: DEFAULT_EDITORIAL_PARAGRAPHS,
    faqs: DEFAULT_FAQS,
  },
  acrilico: {
    title: 'Acrílico',
    seoTitle: 'Obras en Acrílico sobre Lienzo | Adriana Barrera',
    description:
      'Pinturas en acrílico sobre lienzo firmadas por Adriana Barrera. Retratos vibrantes de la fauna de Santander.',
    intro: 'Obras en acrílico sobre lienzo con marco en pino y colores vibrantes.',
    keywords: 'acrilico sobre lienzo, pintura aves colombia',
    editorialTitle: 'Pinturas en acrílico sobre lienzo con fauna colombiana',
    editorialParagraphs: DEFAULT_EDITORIAL_PARAGRAPHS,
    faqs: DEFAULT_FAQS,
  },
};

export default function CategoryPage() {
  const { gender } = useParams<{ gender: string }>();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const term = gender?.toLowerCase() || '';
  let categoryProducts: Product[] = [];

  if (term === 'novedades') {
    categoryProducts = PRODUCTS.filter((p) => p.isNew);
  } else if (term === 'galeria-de-arte' || term === 'arte') {
    categoryProducts = PRODUCTS.filter((p) => p.category === 'arte');
  } else if (term) {
    categoryProducts = PRODUCTS.filter(
      (p) => p.category === term || p.subcategory === term
    );
  } else {
    categoryProducts = PRODUCTS;
  }

  const label = term ? term.charAt(0).toUpperCase() + term.slice(1) : 'Colecciones';
  const seoConfig: CategorySEOConfig = CATEGORY_SEO[term] || {
    title: label,
    seoTitle: `${label} Pintadas a Mano en San Gil`,
    description: `Explora nuestra colección de ${term || 'ropa pintada a mano'}. Creaciones de autor hechas a mano por Adriana Barrera en San Gil, Santander.`,
    intro:
      'Descubra nuestra selección de piezas exclusivas pintadas a mano, inspiradas en la flora y fauna de Colombia.',
    keywords: `ropa pintada a mano, ${term}, adriana barrera, san gil`,
    editorialTitle: `${label} pintadas a mano en San Gil, Santander`,
    editorialParagraphs: DEFAULT_EDITORIAL_PARAGRAPHS,
    faqs: DEFAULT_FAQS,
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [gender]);

  // Ordenar para que los productos vendidos queden al final
  categoryProducts = [...categoryProducts].sort((a, b) => {
    if (a.isSold === b.isSold) return 0;
    return a.isSold ? 1 : -1;
  });

  const baseUrl = 'https://www.adrianabarrera.com';
  const currentUrl = `${baseUrl}${term ? `/categoria/${term}` : '/categoria/mujer'}`;

  const collectionSchemas: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: seoConfig.title,
      description: seoConfig.description,
      url: currentUrl,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: categoryProducts.slice(0, 12).map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: `${baseUrl}/producto/${p.id}`,
          name: p.name,
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: seoConfig.title, item: currentUrl },
      ],
    },
    ...(seoConfig.faqs.length > 0
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: seoConfig.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          },
        ]
      : []),
  ];

  const whatsappCategoryUrl = buildWhatsAppUrl(
    `Hola Adriana, estoy viendo la colección de ${seoConfig.title} en tu página web y me gustaría recibir asesoría sobre disponibilidad, tallas o un diseño personalizado.`
  );

  return (
    <main className="pt-32 pb-24 md:pt-48 md:pb-40 px-6 md:px-12 max-w-[1400px] mx-auto bg-white min-h-screen">
      <SEOTags
        title={seoConfig.seoTitle}
        description={seoConfig.description}
        keywords={seoConfig.keywords}
        url={currentUrl}
        jsonLd={collectionSchemas}
      />
      <div className="flex flex-col items-center text-center mb-16 md:mb-24">
        <h1 className="font-serif text-4xl md:text-5xl text-black mb-6">
          {seoConfig.title}
        </h1>
        <div className="w-px h-12 bg-black/20 mb-8"></div>
        {term !== 'hombre' && (
          <p className="font-light text-gray-500 text-sm max-w-2xl mx-auto leading-relaxed">
            {seoConfig.intro}
          </p>
        )}
      </div>

      {categoryProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-16">
          {categoryProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={(p) => setQuickViewProduct(p)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          {term === 'hombre' ? (
            <p className="text-gray-900 text-3xl font-serif">Muy pronto...</p>
          ) : (
            <p className="text-gray-500 font-light">
              No hay productos en esta categoría por el momento.
            </p>
          )}
        </div>
      )}

      {/* WhatsApp Styling & Custom Order Banner */}
      <section className="mt-24 border border-gray-200 bg-[#fcfcfc] p-8 md:p-14 text-center max-w-4xl mx-auto">
        <span className="uppercase tracking-[0.3em] text-[10px] text-gray-400 block mb-3">
          Atención Personalizada · San Gil y Envíos a Colombia
        </span>
        <h2 className="font-serif text-2xl md:text-3xl text-black mb-4">
          ¿Buscas una talla específica o un diseño pintado a tu medida?
        </h2>
        <p className="text-gray-500 font-light text-sm max-w-xl mx-auto mb-8 leading-relaxed">
          Escríbenos directamente por WhatsApp para asesorarte en la elección de tu prenda, verificar medidas o encargar una pieza exclusiva.
        </p>
        <a
          href={whatsappCategoryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-[#25D366] text-white px-10 py-4 uppercase tracking-[0.2em] text-[10px] font-bold hover:bg-[#1ebe5d] transition-colors duration-300"
        >
          <MessageCircle size={16} />
          Asesoría por WhatsApp
        </a>
      </section>

      {/* Editorial SEO & Category FAQs */}
      {term !== 'hombre' && (
        <section className="mt-20 pt-16 border-t border-gray-100 max-w-4xl mx-auto space-y-12">
          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-black">
              {seoConfig.editorialTitle}
            </h2>
            {seoConfig.editorialParagraphs.map((paragraph, idx) => (
              <p key={idx} className="text-gray-500 font-light text-sm md:text-base leading-relaxed">
                {paragraph}
              </p>
            ))}
            <p className="text-xs uppercase tracking-[0.2em] pt-2">
              <Link to="/diario" className="text-black border-b border-black pb-1 hover:text-gray-500 hover:border-gray-500 transition-colors">
                Leer guías de compra y cuidados en el Diario Editorial
              </Link>
            </p>
          </div>

          {seoConfig.faqs.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {seoConfig.faqs.map((faq, idx) => (
                <div key={idx} className="bg-gray-50 p-6">
                  <h3 className="font-serif text-lg text-black mb-2">{faq.question}</h3>
                  <p className="text-sm text-gray-600 font-light leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Quick View Modal */}
      <ProductQuickView
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </main>
  );
}
