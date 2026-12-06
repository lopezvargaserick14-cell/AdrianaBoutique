import fs from 'node:fs';
import path from 'node:path';
import { PRODUCTS } from '../src/data/products.ts';
import { ARTICLES } from '../src/data/articles.ts';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const BASE_URL = 'https://www.adrianabarrera.com';
const templateHtml = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildRouteHtml({
  routePath,
  title,
  description,
  image,
  type = 'website',
  jsonLd,
  bodyHtml,
}) {
  const canonicalUrl = `${BASE_URL}${routePath}`;
  const absoluteImage = image
    ? image.startsWith('http')
      ? image
      : `${BASE_URL}${image}`
    : `${BASE_URL}/logo.png`;

  let html = templateHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta property="og:type" content="[^"]*"\s*\/>/,
    `<meta property="og:type" content="${escapeHtml(type)}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta property="og:image" content="[^"]*"\s*\/>/,
    `<meta property="og:image" content="${escapeHtml(absoluteImage)}" />`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
  );

  if (jsonLd && jsonLd.length > 0) {
    const scripts = jsonLd
      .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
      .join('\n    ');
    html = html.replace('</head>', `    ${scripts}\n  </head>`);
  }

  html = html.replace(
    /<div id="root">[\s\S]*?<\/div>\s*<script type="module"/,
    `<div id="root">${bodyHtml}</div>\n    <script type="module"`
  );

  return html;
}

function writeRoute(routePath, html) {
  const clean = routePath.replace(/^\/+/, '');
  const targetDir = path.join(DIST_DIR, clean);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
}

// 1. Prerender all product routes (SEO + WhatsApp/IG OG previews + AI crawlers)
for (const product of PRODUCTS) {
  const routePath = `/producto/${product.id}`;
  const productUrl = `${BASE_URL}${routePath}`;
  const isEuro = product.formattedPrice.includes('€');
  const title = `${product.name} — Arte Pintado a Mano | Adriana Barrera`;
  const description = `${product.name} (${product.isSold ? 'Pieza de archivo vendida' : product.formattedPrice}). ${product.description} Creaciones de autor en San Gil, Santander con envíos a Colombia.`;

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      image: product.images.map((img) => (img.startsWith('http') ? img : `${BASE_URL}${img}`)),
      description: `${product.description} ${product.details.join('. ')}.`,
      sku: product.id,
      brand: { '@type': 'Brand', name: 'Adriana Barrera' },
      offers: {
        '@type': 'Offer',
        url: productUrl,
        priceCurrency: isEuro ? 'EUR' : 'COP',
        price: product.price,
        availability: product.isSold
          ? 'https://schema.org/OutOfStock'
          : 'https://schema.org/InStock',
        itemCondition: 'https://schema.org/NewCondition',
      },
    },
  ];

  const bodyHtml = `
    <main>
      <h1>${escapeHtml(product.name)}</h1>
      <p>${escapeHtml(product.isSold ? 'Pieza Vendida' : product.formattedPrice)}</p>
      <p>${escapeHtml(product.description)}</p>
      <ul>${product.details.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}</ul>
      <p><a href="https://wa.me/573102876527">Consultar o pedir por WhatsApp (+57 310 287 6527)</a></p>
    </main>
  `;

  writeRoute(
    routePath,
    buildRouteHtml({
      routePath,
      title,
      description,
      image: product.images[0],
      type: 'product',
      jsonLd: schemas,
      bodyHtml,
    })
  );
}

// 2. Prerender Journal & Article routes
writeRoute(
  '/diario',
  buildRouteHtml({
    routePath: '/diario',
    title: 'Diario Editorial — Moda Artesanal y Vestidos en San Gil | Adriana Barrera',
    description:
      'Guías sobre dónde comprar ropa y vestidos pintados a mano en San Gil y Colombia, creaciones de autor en lino olán y cuidados de piezas únicas.',
    bodyHtml: `
      <main>
        <h1>Diario Editorial | Adriana Barrera</h1>
        <ul>${ARTICLES.map((a) => `<li><a href="/diario/${a.slug}">${escapeHtml(a.title)}</a></li>`).join('')}</ul>
      </main>
    `,
  })
);

for (const article of ARTICLES) {
  const routePath = `/diario/${article.slug}`;
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: article.title,
      description: article.description,
      image: `${BASE_URL}${article.coverImage}`,
      datePublished: article.publishedAt,
      author: { '@type': 'Person', name: 'Adriana Barrera' },
      publisher: { '@type': 'Organization', name: 'Adriana Barrera' },
    },
  ];

  const bodyHtml = `
    <main>
      <article>
        <h1>${escapeHtml(article.title)}</h1>
        <p>${escapeHtml(article.quickAnswer)}</p>
        ${article.sections
          .map(
            (s) =>
              `<section><h2>${escapeHtml(s.heading)}</h2>${s.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}</section>`
          )
          .join('')}
      </article>
    </main>
  `;

  writeRoute(
    routePath,
    buildRouteHtml({
      routePath,
      title: `${article.seoTitle} | Adriana Barrera`,
      description: article.description,
      image: article.coverImage,
      type: 'article',
      jsonLd: schemas,
      bodyHtml,
    })
  );
}

// 3. Prerender main Category & Trust routes
const staticRoutes = [
  {
    routePath: '/categoria/vestidos',
    title: 'Vestidos Pintados a Mano en San Gil | Elegantes para Dama | Adriana Barrera',
    description:
      'Vestidos elegantes para dama pintados a mano en San Gil, Santander. Diseños largos y de gala en lino olán por Adriana Barrera.',
  },
  {
    routePath: '/categoria/mujer',
    title: 'Ropa para Mujer Pintada a Mano en San Gil, Colombia | Adriana Barrera',
    description:
      'Ropa para mujer pintada a mano por Adriana Barrera en San Gil, Santander. Vestidos, blusas y chaquetas únicas con envío nacional.',
  },
  {
    routePath: '/categoria/hogar',
    title: 'Canastos en Iraca y Decoración Artesanal | Adriana Barrera',
    description:
      'Canastos tejidos en palma de iraca, croché y fique hechos a mano en Santander, Colombia.',
  },
  {
    routePath: '/categoria/galeria-de-arte',
    title: 'Galería de Arte Original | Óleo y Acrílico de Aves Colombianas | Adriana Barrera',
    description:
      'Obras de arte originales al óleo y acrílico sobre lienzo inspiradas en aves de Santander y Colombia.',
  },
  {
    routePath: '/about',
    title: 'Sobre Nosotros | Adriana Barrera',
    description:
      'Conoce la historia de Adriana Barrera y su taller de ropa pintada a mano en San Gil, Santander.',
  },
  {
    routePath: '/contact',
    title: 'Contacto — Boutique en San Gil y Envíos a Colombia | Adriana Barrera',
    description:
      'Comunícate por WhatsApp (+57 310 287 6527) con Adriana Barrera en San Gil, Santander.',
  },
  {
    routePath: '/privacy',
    title: 'Política de Privacidad | Adriana Barrera',
    description: 'Política de Privacidad y Tratamiento de Datos Personales de Adriana Barrera.',
  },
];

for (const r of staticRoutes) {
  writeRoute(
    r.routePath,
    buildRouteHtml({
      routePath: r.routePath,
      title: r.title,
      description: r.description,
      bodyHtml: `<main><h1>${escapeHtml(r.title)}</h1><p>${escapeHtml(r.description)}</p></main>`,
    })
  );
}

// 4. Write catalog JSON for api/markdown.js (serverless GEO Markdown negotiation)
const apiCatalogPath = path.resolve(process.cwd(), 'api', '_catalog.json');
fs.writeFileSync(
  apiCatalogPath,
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      products: PRODUCTS,
      articles: ARTICLES,
    },
    null,
    2
  ),
  'utf8'
);

console.log(
  `Prerendered ${PRODUCTS.length} product pages, ${ARTICLES.length + 1} journal pages, and ${staticRoutes.length} category/trust pages.`
);
