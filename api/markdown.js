import fs from 'node:fs';

const BASE_URL = 'https://www.adrianabarrera.com';
const WHATSAPP_BASE = 'https://wa.me/573102876527';

let catalog = { products: [], articles: [] };
try {
  const raw = fs.readFileSync(new URL('./_catalog.json', import.meta.url), 'utf8');
  catalog = JSON.parse(raw);
} catch {
  catalog = { products: [], articles: [] };
}

function waLink(message) {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

export default function handler(req, res) {
  res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
  res.setHeader('Vary', 'Accept, Accept-Encoding');

  const path = (req.url || '/').split('?')[0].replace(/\/+$/, '') || '/';

  if (path === '/') {
    const available = catalog.products.filter((p) => !p.isSold).slice(0, 8);
    const listMd = available
      .map(
        (p) =>
          `- [${p.name}](${BASE_URL}/producto/${p.id}) — ${p.formattedPrice} (${p.category})`
      )
      .join('\n');

    return res.status(200).send(
      `# Adriana Barrera — Vestidos y Ropa Pintada a Mano en San Gil, Colombia\n\n` +
        `Boutique oficial de **creaciones de autor** y **arte aplicado a la vida** en San Gil, Santander, Colombia. Envíos a toda Colombia (gratis desde $300.000 COP) e internacionales.\n\n` +
        `## Piezas Disponibles Destacadas\n${listMd}\n\n` +
        `## Colecciones y Guías\n` +
        `- [Vestidos Pintados a Mano](${BASE_URL}/categoria/vestidos)\n` +
        `- [Ropa para Mujer](${BASE_URL}/categoria/mujer)\n` +
        `- [Hogar y Canastos en Iraca](${BASE_URL}/categoria/hogar)\n` +
        `- [Galería de Arte](${BASE_URL}/categoria/galeria-de-arte)\n` +
        `- [Diario Editorial](${BASE_URL}/diario)\n\n` +
        `## Contacto Directo\n` +
        `- **WhatsApp (Asesoría y Pedidos)**: [+57 310 287 6527](${WHATSAPP_BASE})\n` +
        `- **Ubicación**: San Gil, Santander, Colombia\n`
    );
  }

  if (path.startsWith('/producto/')) {
    const id = path.slice('/producto/'.length);
    const product = catalog.products.find((p) => p.id === id);
    if (!product) {
      return res
        .status(404)
        .send(
          `# 404 Not Found\n\nEl producto \`${id}\` no existe.\n\nConsulta [llms.txt](/llms.txt) o [sitemap.xml](/sitemap.xml).`
        );
    }

    const status = product.isSold ? 'Vendido (se puede consultar diseño similar)' : 'Disponible';
    const sizes = product.isOneSize
      ? 'Talla Única'
      : product.hasSizes && product.availableSizes?.length
        ? product.availableSizes.join(', ')
        : 'No aplica';
    const detailsMd = (product.details || []).map((d) => `- ${d}`).join('\n');
    const waMsg = product.isSold
      ? `Hola Adriana, vi "${product.name}" (${BASE_URL}/producto/${product.id}) y quisiera consultar por una pieza similar.`
      : `Hola Adriana, me interesa "${product.name}" (${product.formattedPrice}). Link: ${BASE_URL}/producto/${product.id}`;

    return res.status(200).send(
      `# ${product.name}\n\n` +
        `- **Precio**: ${product.formattedPrice}\n` +
        `- **Disponibilidad**: ${status}\n` +
        `- **Categoría**: ${product.category}${product.subcategory ? ` / ${product.subcategory}` : ''}\n` +
        `- **Tallas**: ${sizes}\n` +
        `- **URL**: ${BASE_URL}/producto/${product.id}\n\n` +
        `## Descripción\n${product.description}\n\n` +
        `## Detalles de la Pieza\n${detailsMd}\n\n` +
        `## Pedir o Consultar por WhatsApp\n` +
        `[Escribir por WhatsApp (+57 310 287 6527)](${waLink(waMsg)})\n`
    );
  }

  if (path.startsWith('/categoria/')) {
    const term = path.slice('/categoria/'.length).toLowerCase();
    let items = [];
    if (term === 'novedades') {
      items = catalog.products.filter((p) => p.isNew);
    } else if (term === 'galeria-de-arte' || term === 'arte') {
      items = catalog.products.filter((p) => p.category === 'arte');
    } else {
      items = catalog.products.filter(
        (p) => p.category === term || p.subcategory === term
      );
    }

    const itemsMd = items
      .sort((a, b) => (a.isSold === b.isSold ? 0 : a.isSold ? 1 : -1))
      .map(
        (p) =>
          `- [${p.name}](${BASE_URL}/producto/${p.id}) — ${p.isSold ? 'Vendido' : p.formattedPrice}`
      )
      .join('\n');

    return res.status(200).send(
      `# Colección: ${term.toUpperCase()} | Adriana Barrera\n\n` +
        `Piezas pintadas a mano en San Gil, Santander, Colombia.\n\n` +
        (itemsMd ? `## Piezas (${items.length})\n${itemsMd}\n\n` : 'No hay productos en esta categoría por el momento.\n\n') +
        `## Asesoría por WhatsApp\n[Consultar tallas y disponibilidad (+57 310 287 6527)](${waLink(`Hola Adriana, estoy viendo la colección ${term} y quiero asesoría.`)})\n`
    );
  }

  if (path === '/diario') {
    const articlesMd = catalog.articles
      .map((a) => `- [${a.title}](${BASE_URL}/diario/${a.slug}) — ${a.description}`)
      .join('\n');
    return res.status(200).send(
      `# Diario Editorial | Adriana Barrera\n\n` +
        `Guías sobre dónde comprar ropa y vestidos pintados a mano en San Gil y Colombia, creaciones de autor y cuidados.\n\n` +
        `${articlesMd}\n`
    );
  }

  if (path.startsWith('/diario/')) {
    const slug = path.slice('/diario/'.length);
    const article = catalog.articles.find((a) => a.slug === slug);
    if (!article) {
      return res
        .status(404)
        .send(`# 404 Not Found\n\nEl artículo \`${slug}\` no existe.\n\nVisita [Diario Editorial](/diario).`);
    }

    const sectionsMd = (article.sections || [])
      .map((s) => {
        const body = (s.paragraphs || []).join('\n\n');
        const bullets = s.bullets ? `\n\n${s.bullets.map((b) => `- ${b}`).join('\n')}` : '';
        return `## ${s.heading}\n\n${body}${bullets}`;
      })
      .join('\n\n');

    return res.status(200).send(
      `# ${article.title}\n\n` +
        `> ${article.quickAnswer}\n\n` +
        `${sectionsMd}\n\n` +
        `## WhatsApp Directo\n[Consultar con el taller (+57 310 287 6527)](${waLink(article.whatsappPrompt || 'Hola Adriana, leí tu artículo y quiero asesoría.')})\n`
    );
  }

  if (path === '/about' || path === '/contact' || path === '/privacy') {
    const titles = {
      '/about': 'Sobre Nosotros — Adriana Barrera',
      '/contact': 'Contacto — Adriana Barrera (San Gil, Santander)',
      '/privacy': 'Política de Privacidad — Adriana Barrera',
    };
    return res.status(200).send(
      `# ${titles[path]}\n\n` +
        `- **Marca**: Adriana Barrera (Arte aplicado a la vida)\n` +
        `- **Ubicación**: San Gil, Santander, Colombia\n` +
        `- **WhatsApp**: [+57 310 287 6527](${WHATSAPP_BASE})\n` +
        `- **Email**: hola@adrianabarrera.com\n` +
        `- **Web**: ${BASE_URL}${path}\n`
    );
  }

  return res
    .status(404)
    .send(
      '# 404 Not Found\n\nEl recurso que buscas no existe.\n\nPor favor consulta el archivo [llms.txt](/llms.txt) o el [sitemap](/sitemap.xml).'
    );
}
