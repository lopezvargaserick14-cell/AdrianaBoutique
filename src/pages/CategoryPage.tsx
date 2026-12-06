import { useParams } from 'react-router-dom';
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
}

const CATEGORY_SEO: Record<string, CategorySEOConfig> = {
  novedades: {
    title: 'Novedades',
    seoTitle: 'Novedades en Ropa Pintada a Mano y Arte | San Gil',
    description:
      'Últimas creaciones de autor pintadas a mano por Adriana Barrera en San Gil, Santander. Vestidos, chaquetas en denim, canastos en iraca y obras originales.',
    intro:
      'Descubre las piezas recién salidas de nuestro taller en San Gil, Santander. Creaciones de autor en lino olán, denim rígido, iraca y lienzo.',
    keywords: 'novedades ropa pintada a mano, creaciones de autor, adriana barrera san gil',
  },
  mujer: {
    title: 'Mujer',
    seoTitle: 'Ropa para Mujer Pintada a Mano en San Gil, Colombia',
    description:
      'Ropa para mujer pintada a mano por Adriana Barrera en San Gil, Santander. Vestidos elegantes para dama, blusas en lino olán y chaquetas únicas con envío nacional.',
    intro:
      'Ropa para mujer en lino olán y denim intervenida a mano alzada con pincel. Diseños exclusivos inspirados en la fauna y flora de Santander, con envíos a toda Colombia.',
    keywords: 'ropa para mujer, ropa san gil, ropa pintada a mano mujer, boutique adriana barrera',
  },
  vestidos: {
    title: 'Vestidos',
    seoTitle: 'Vestidos Pintados a Mano en San Gil | Elegantes para Dama',
    description:
      'Vestidos elegantes para dama pintados a mano en San Gil, Santander. Diseños largos y de gala en lino olán por Adriana Barrera. Envíos a toda Colombia.',
    intro:
      'Vestidos elegantes para dama y piezas largas de corte princesa pintadas a mano en lino olán. Piezas únicas diseñadas en San Gil, Santander.',
    keywords: 'vestidos san gil, vestidos elegantes para dama, largo de gala, vestidos pintados a mano colombia',
  },
  blusas: {
    title: 'Blusas',
    seoTitle: 'Blusas y Blusones Pintados a Mano en Lino | Adriana Barrera',
    description:
      'Blusas y blusones pintados a mano en lino olán en San Gil, Colombia. Diseños botánicos y aves de Santander hechos a mano por Adriana Barrera.',
    intro:
      'Blusas y blusones artesanales en lino olán pintados a mano con detalles botánicos y aves colombianas.',
    keywords: 'blusas pintadas a mano, blusones en lino, ropa para mujer san gil',
  },
  pantalones: {
    title: 'Pantalones',
    seoTitle: 'Pantalones en Lino Pintados a Mano | Adriana Barrera',
    description:
      'Pantalones en lino olán pintados a mano por Adriana Barrera. Moda artesanal colombiana con envíos desde San Gil, Santander.',
    intro:
      'Pantalones confeccionados en lino olán y pintados a mano con trazos exclusivos de autor.',
    keywords: 'pantalones lino pintados a mano, ropa mujer san gil',
  },
  hogar: {
    title: 'Hogar',
    seoTitle: 'Canastos en Iraca y Decoración Artesanal | Adriana Barrera',
    description:
      'Canastos tejidos en palma de iraca, croché y fique pintados e intervenidos a mano en Santander, Colombia. Arte funcional para tu hogar.',
    intro:
      'Piezas tejidas en palma de iraca, fique y croché intervenidas artesanalmente para llevar la tradición de Santander a tus espacios.',
    keywords: 'canastos en iraca, decoracion artesanal colombia, hogar adriana barrera',
  },
  canastos: {
    title: 'Canastos',
    seoTitle: 'Canastos Artesanales en Palma de Iraca | Adriana Barrera',
    description:
      'Canastos tejidos en iraca y fique hechos a mano en Colombia. Piezas decorativas y funcionales con envíos nacionales.',
    intro:
      'Canastos tejidos a mano en doble y sencillo tejido de iraca, combinados con fique y detalles en croché.',
    keywords: 'canastos en iraca, canastos artesanales santander',
  },
  'galeria-de-arte': {
    title: 'Galería de Arte',
    seoTitle: 'Galería de Arte Original | Óleo y Acrílico de Aves Colombianas',
    description:
      'Obras de arte originales al óleo y acrílico sobre lienzo inspiradas en aves de Santander y Colombia. Piezas firmadas por Adriana Barrera.',
    intro:
      'Cuadros originales en óleo y acrílico sobre lienzo que retratan las aves migratorias y endémicas de Santander y Colombia.',
    keywords: 'cuadros originales colombia, oleo sobre lienzo, acrilico aves santander, adriana barrera arte',
  },
  arte: {
    title: 'Galería de Arte',
    seoTitle: 'Galería de Arte Original | Óleo y Acrílico de Aves Colombianas',
    description:
      'Obras de arte originales al óleo y acrílico sobre lienzo inspiradas en aves de Santander y Colombia. Piezas firmadas por Adriana Barrera.',
    intro:
      'Cuadros originales en óleo y acrílico sobre lienzo que retratan las aves migratorias y endémicas de Santander y Colombia.',
    keywords: 'cuadros originales colombia, oleo sobre lienzo, acrilico aves santander',
  },
  oleo: {
    title: 'Óleo',
    seoTitle: 'Pinturas al Óleo sobre Lienzo Originales | Adriana Barrera',
    description:
      'Obras originales pintadas al óleo sobre lienzo por Adriana Barrera. Arte colombiano inspirado en aves migratorias.',
    intro: 'Obras originales pintadas al óleo sobre lienzo, listas para coleccionar.',
    keywords: 'oleo sobre lienzo colombia, pinturas aves santander',
  },
  acrilico: {
    title: 'Acrílico',
    seoTitle: 'Obras en Acrílico sobre Lienzo | Adriana Barrera',
    description:
      'Pinturas en acrílico sobre lienzo firmadas por Adriana Barrera. Retratos vibrantes de la fauna de Santander.',
    intro: 'Obras en acrílico sobre lienzo con marco en pino y colores vibrantes.',
    keywords: 'acrilico sobre lienzo, pintura aves colombia',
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

  const seoConfig: CategorySEOConfig = CATEGORY_SEO[term] || {
    title: term ? term.charAt(0).toUpperCase() + term.slice(1) : 'Colecciones',
    seoTitle: `${term ? term.charAt(0).toUpperCase() + term.slice(1) : 'Colecciones'} Pintadas a Mano en San Gil`,
    description: `Explora nuestra colección de ${term || 'ropa pintada a mano'}. Creaciones de autor hechas a mano por Adriana Barrera en San Gil, Santander.`,
    intro:
      'Descubra nuestra selección de piezas exclusivas pintadas a mano, inspiradas en la flora y fauna de Colombia.',
    keywords: `ropa pintada a mano, ${term}, adriana barrera, san gil`,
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

  const collectionSchemas = [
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
          className="inline-flex items-center gap-3 bg-black text-white px-10 py-4 uppercase tracking-[0.2em] text-[10px] font-medium hover:bg-[#25D366] transition-colors duration-300"
        >
          <MessageCircle size={16} />
          Asesoría por WhatsApp
        </a>
      </section>

      {/* Quick View Modal */}
      <ProductQuickView
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </main>
  );
}
