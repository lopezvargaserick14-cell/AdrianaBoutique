import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

interface SEOTagsProps {
  title: string;
  description: string;
  type?: 'website' | 'article' | 'product';
  url?: string;
  image?: string;
  keywords?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

const BASE_URL = 'https://www.adrianabarrera.com';

export default function SEOTags({
  title,
  description,
  type = 'website',
  url,
  image = `${BASE_URL}/logo.png`,
  keywords,
  jsonLd,
}: SEOTagsProps) {
  const { pathname } = useLocation();
  const siteName = 'Adriana Barrera';

  const isHome = title.toLowerCase() === 'inicio';
  const fullTitle = isHome
    ? 'Adriana Barrera | Vestidos y Ropa Pintada a Mano en San Gil'
    : `${title} | ${siteName}`;

  const canonicalUrl = url || `${BASE_URL}${pathname === '/' ? '/' : pathname}`;
  const absoluteImage = image.startsWith('http') ? image : `${BASE_URL}${image}`;
  const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Helmet>
      {/* Standard Metadata */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={canonicalUrl} />

      {/* SEO Directives */}
      <meta name="robots" content="index, follow" />
      <meta name="publisher" content="Adriana Barrera" />
      <meta name="author" content="Adriana Barrera" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={absoluteImage} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content="es_CO" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absoluteImage} />

      {/* Structured Data */}
      {schemas.map((schema, idx) => (
        <script key={idx} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
