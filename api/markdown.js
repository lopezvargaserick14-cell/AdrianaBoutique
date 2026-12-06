export default function handler(req, res) {
  res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
  res.setHeader('Vary', 'Accept, Accept-Encoding');

  const path = (req.url || '/').split('?')[0];
  const validRoutes = new Set([
    '/',
    '/categoria/mujer',
    '/categoria/vestidos',
    '/categoria/blusas',
    '/categoria/pantalones',
    '/categoria/hogar',
    '/categoria/canastos',
    '/categoria/arte',
    '/categoria/galeria-de-arte',
    '/categoria/oleo',
    '/categoria/acrilico',
    '/categoria/novedades',
    '/diario',
    '/about',
    '/contact',
    '/privacy',
  ]);

  if (
    validRoutes.has(path) ||
    path.startsWith('/producto/') ||
    path.startsWith('/diario/')
  ) {
    res.status(200).send(
      `# Adriana Barrera — Ropa Pintada a Mano y Vestidos en San Gil, Colombia\n\n` +
        `Boutique oficial de **creaciones de autor** y **arte aplicado a la vida** en San Gil, Santander, Colombia.\n\n` +
        `- **Colecciones**: [Mujer](/categoria/mujer) · [Vestidos](/categoria/vestidos) · [Hogar e Iraca](/categoria/hogar) · [Galería de Arte](/categoria/galeria-de-arte)\n` +
        `- **Diario Editorial**: [Guías y Artículos](/diario)\n` +
        `- **WhatsApp Directo (Pedidos y Asesoría)**: [+57 310 287 6527](https://wa.me/573102876527)\n` +
        `- **Ubicación**: San Gil, Santander, Colombia (envíos nacionales e internacionales)\n\n` +
        `Consulta [llms.txt](/llms.txt) o [sitemap.xml](/sitemap.xml) para ver todas las rutas.`
    );
  } else {
    res.status(404).send(
      '# 404 Not Found\n\nEl recurso que buscas no existe.\n\nPor favor consulta el archivo [llms.txt](/llms.txt) o el [sitemap](/sitemap.xml).'
    );
  }
}
