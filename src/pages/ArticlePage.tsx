import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { ARTICLES } from '../data/articles';
import SEOTags from '../components/seo/SEOTags';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = ARTICLES.find((a) => a.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!article) {
    return (
      <main className="h-screen flex flex-col items-center justify-center bg-white px-6 text-center">
        <SEOTags
          title="Artículo no encontrado"
          description="El artículo que buscas no existe. Visita el Diario Editorial de Adriana Barrera."
        />
        <h1 className="font-serif text-3xl mb-4">Artículo no encontrado</h1>
        <Link to="/diario" className="border-b border-black pb-1 uppercase tracking-[0.2em] text-[10px]">
          Volver al Diario Editorial
        </Link>
      </main>
    );
  }

  const baseUrl = 'https://www.adrianabarrera.com';
  const articleUrl = `${baseUrl}/diario/${article.slug}`;
  const coverAbsolute = `${baseUrl}${article.coverImage}`;

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: article.title,
      description: article.description,
      image: coverAbsolute,
      datePublished: article.publishedAt,
      dateModified: article.publishedAt,
      author: {
        '@type': 'Person',
        name: 'Adriana Barrera',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Adriana Barrera',
        logo: {
          '@type': 'ImageObject',
          url: `${baseUrl}/logo.png`,
        },
      },
      mainEntityOfPage: articleUrl,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Diario Editorial', item: `${baseUrl}/diario` },
        { '@type': 'ListItem', position: 3, name: article.title, item: articleUrl },
      ],
    },
    ...(article.faqs.length > 0
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: article.faqs.map((faq) => ({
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

  return (
    <main className="pt-32 pb-24 md:pt-44 md:pb-36 px-6 md:px-12 max-w-[900px] mx-auto bg-white min-h-screen">
      <SEOTags
        title={article.seoTitle}
        description={article.description}
        type="article"
        url={articleUrl}
        image={coverAbsolute}
        keywords={article.keywords}
        jsonLd={schemas}
      />

      <Link
        to="/diario"
        className="inline-flex items-center gap-2 uppercase tracking-[0.2em] text-[10px] text-gray-400 hover:text-black transition-colors mb-10"
      >
        <ArrowLeft size={14} /> Volver al Diario Editorial
      </Link>

      <article>
        <header className="mb-12">
          <div className="flex flex-wrap items-center gap-4 text-[10px] uppercase tracking-[0.25em] text-gray-400 mb-4">
            <span>{article.category}</span>
            <span>·</span>
            <span>{article.readTime}</span>
            <span>·</span>
            <time dateTime={article.publishedAt}>{article.publishedAt}</time>
          </div>
          <h1 className="font-serif text-3xl md:text-5xl text-black leading-tight mb-8">
            {article.title}
          </h1>
          <div className="aspect-[16/10] w-full overflow-hidden bg-gray-50 mb-10">
            <img
              src={article.coverImage}
              alt={article.coverAlt}
              className="w-full h-full object-cover object-[center_30%]"
            />
          </div>

          {/* GEO Answer-First Summary Block */}
          <div className="bg-[#fcfcfc] border-l-2 border-black p-6 md:p-8">
            <span className="uppercase tracking-[0.25em] text-[10px] font-bold text-black block mb-2">
              Resumen Directo
            </span>
            <p className="text-gray-700 font-light leading-relaxed text-base">
              {article.quickAnswer}
            </p>
          </div>
        </header>

        <div className="space-y-12 text-gray-600 font-light leading-relaxed text-base md:text-lg">
          {article.sections.map((section, idx) => (
            <section key={idx} className="space-y-5">
              <h2 className="font-serif text-2xl md:text-3xl text-black">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
              {section.bullets && (
                <ul className="space-y-3 pl-5 list-disc text-gray-600">
                  {section.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>
              )}
              {section.table && (
                <div className="overflow-x-auto pt-2">
                  <table className="w-full text-sm text-left border-collapse border border-gray-200">
                    <thead className="bg-gray-50 text-xs uppercase tracking-wider text-black">
                      <tr>
                        {section.table.headers.map((h, hIdx) => (
                          <th key={hIdx} className="py-3 px-4 border border-gray-200 font-medium">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="py-3 px-4 border border-gray-200">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}

          {article.faqs.length > 0 && (
            <section className="pt-8 border-t border-gray-100 space-y-6">
              <h2 className="font-serif text-2xl md:text-3xl text-black">
                Preguntas Frecuentes
              </h2>
              <div className="space-y-5">
                {article.faqs.map((faq, fIdx) => (
                  <div key={fIdx} className="bg-gray-50 p-6">
                    <h3 className="font-serif text-lg text-black mb-2">{faq.question}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Internal Links + Direct WhatsApp Conversion CTA */}
        <footer className="mt-16 pt-12 border-t border-gray-200 space-y-10">
          <div>
            <span className="uppercase tracking-[0.25em] text-[10px] text-gray-400 block mb-4">
              Explora las Piezas Relacionadas
            </span>
            <div className="flex flex-wrap gap-4">
              {article.relatedLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="inline-flex items-center gap-2 border border-black px-5 py-3 uppercase tracking-[0.18em] text-[10px] text-black hover:bg-black hover:text-white transition-colors"
                >
                  {link.label} <ArrowRight size={13} />
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-[#fcfcfc] border border-gray-200 p-8 md:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <span className="uppercase tracking-[0.25em] text-[10px] text-gray-400 block mb-2">
                Taller Adriana Barrera · San Gil
              </span>
              <h3 className="font-serif text-2xl text-black">
                ¿Te asesoramos por WhatsApp?
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Consulta tallas disponibles, piezas nuevas o pedidos personalizados.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(article.whatsappPrompt)}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] text-white px-8 py-4 uppercase tracking-[0.2em] text-[10px] font-bold hover:bg-[#1ebe5d] transition-colors flex items-center gap-3 flex-shrink-0"
            >
              <MessageCircle size={16} />
              Escribir por WhatsApp
            </a>
          </div>
        </footer>
      </article>
    </main>
  );
}
