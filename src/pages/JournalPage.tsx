import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { ARTICLES } from '../data/articles';
import SEOTags from '../components/seo/SEOTags';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function JournalPage() {
  const baseUrl = 'https://www.adrianabarrera.com';
  const blogSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'Diario Editorial | Adriana Barrera',
      description:
        'Guías de compra en San Gil, historias sobre creaciones de autor y consejos para cuidar ropa pintada a mano en lino y denim.',
      url: `${baseUrl}/diario`,
      publisher: {
        '@type': 'Organization',
        name: 'Adriana Barrera',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Diario Editorial', item: `${baseUrl}/diario` },
      ],
    },
  ];

  return (
    <main className="pt-32 pb-24 md:pt-48 md:pb-40 px-6 md:px-12 max-w-[1300px] mx-auto bg-white min-h-screen">
      <SEOTags
        title="Diario Editorial — Moda Artesanal y Vestidos en San Gil"
        description="Guías sobre dónde comprar ropa y vestidos pintados a mano en San Gil y Colombia, creaciones de autor en lino olán y cuidados de piezas únicas."
        keywords="diario adriana barrera, ropa san gil, vestidos san gil, creaciones de autor, moda artesanal colombia"
        jsonLd={blogSchema}
      />

      <div className="text-center max-w-2xl mx-auto mb-20">
        <span className="uppercase tracking-[0.3em] text-[10px] text-gray-400 block mb-4">
          Historias, Guías y Técnica
        </span>
        <h1 className="font-serif text-4xl md:text-6xl text-black mb-6">
          Diario Editorial
        </h1>
        <div className="w-12 h-px bg-black/20 mx-auto mb-6"></div>
        <p className="text-gray-500 font-light text-sm md:text-base leading-relaxed">
          Explora nuestras guías sobre dónde encontrar ropa y vestidos pintados a mano en San Gil y Colombia, la historia detrás de nuestras creaciones de autor y cómo conservar cada pieza.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {ARTICLES.map((article) => (
          <article key={article.slug} className="group flex flex-col border border-gray-100 bg-white">
            <Link to={`/diario/${article.slug}`} className="aspect-[4/5] overflow-hidden bg-gray-50">
              <img
                src={article.coverImage}
                alt={article.coverAlt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
            </Link>
            <div className="p-8 flex flex-col flex-1">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-gray-400 mb-4">
                <span>{article.category}</span>
                <span>{article.readTime}</span>
              </div>
              <h2 className="font-serif text-2xl text-black mb-4 leading-snug group-hover:text-gray-600 transition-colors">
                <Link to={`/diario/${article.slug}`}>{article.title}</Link>
              </h2>
              <p className="text-gray-500 font-light text-sm leading-relaxed mb-8 flex-1">
                {article.description}
              </p>
              <Link
                to={`/diario/${article.slug}`}
                className="inline-flex items-center gap-2 uppercase tracking-[0.2em] text-[10px] text-black border-b border-black pb-1 self-start hover:text-gray-500 hover:border-gray-500 transition-colors"
              >
                Leer artículo <ArrowRight size={13} />
              </Link>
            </div>
          </article>
        ))}
      </div>

      <section className="mt-24 bg-[#fcfcfc] border border-gray-200 p-10 text-center max-w-3xl mx-auto">
        <h2 className="font-serif text-2xl md:text-3xl text-black mb-4">
          ¿Quieres asesoría directa sobre nuestras colecciones?
        </h2>
        <p className="text-gray-500 font-light text-sm mb-8">
          Escríbenos por WhatsApp para conocer las piezas disponibles hoy en San Gil o coordinar tu envío a cualquier ciudad de Colombia.
        </p>
        <a
          href={buildWhatsAppUrl('Hola Adriana, estaba leyendo tu Diario Editorial y quisiera asesoría para ver piezas disponibles.')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-[#25D366] text-white px-10 py-4 uppercase tracking-[0.2em] text-[10px] font-bold hover:bg-[#1ebe5d] transition-colors"
        >
          <MessageCircle size={16} />
          Conversar por WhatsApp
        </a>
      </section>
    </main>
  );
}
