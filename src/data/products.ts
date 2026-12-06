export interface Product {
  id: string;
  name: string;
  price: number;
  formattedPrice: string;
  category: 'mujer' | 'hombre' | 'arte' | 'hogar';
  subcategory?: 'pantalones' | 'blusas' | 'vestidos' | 'faldas' | 'camisas' | 'canastos' | 'manteles' | 'oleo' | 'acuarela' | 'acrilico';
  images: string[];
  description: string;
  details: string[];
  isNew?: boolean;
  isOneSize?: boolean;
  hasSizes?: boolean;
  availableSizes?: string[];
  isSold?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: 'vestido-verde-oliva-mariposa',
    name: 'Vestido Verde Oliva — Mariposa Eurema',
    price: 350000,
    formattedPrice: '$ 350.000',
    category: 'mujer',
    subcategory: 'vestidos',
    images: [
      '/images/products/vestido-verde-oliva-1.jpeg',
      '/images/products/vestido-verde-oliva-2.jpeg',
      '/images/products/vestido-verde-oliva-3.jpeg'
    ],
    description: 'Vestido verde oliva confeccionado en Lino Olán y pintado a mano con acrílico de tela y pincel en San Gil, Santander. Inspirado en la mariposa Eurema hecabe y en el movimiento y fluidez de su vuelo en similitud a la energía femenina.',
    details: ['Material: Lino Olán color verde oliva', 'Inspiración: Mariposa Eurema hecabe', 'Técnica: Pintura acrílica de tela con pincel', 'Pintado a mano por Adriana Barrera'],
    isNew: true,
    isOneSize: false,
    hasSizes: false
  },
  {
    id: 'vestido-largo-corte-princesa-arena',
    name: 'Vestido Largo Corte Princesa Arena',
    price: 350000,
    formattedPrice: '$ 350.000',
    category: 'mujer',
    subcategory: 'vestidos',
    images: [
      '/images/products/vestido-largo-arena-1.jpg',
      '/images/products/vestido-largo-arena-2.jpg',
      '/images/products/vestido-largo-arena-3.jpg'
    ],
    description: 'Vestido largo elegante para dama con corte princesa en Lino Olán color arena, pintado a mano con acrílico de tela y pincel. Resalta la belleza de la feminidad con tonos suaves y delicados que transmiten sutileza y contemplación. Creación de autor hecha en San Gil, Santander.',
    details: ['Material: Lino Olán color arena', 'Corte: Corte princesa largo', 'Técnica: Pintura acrílica de tela con pincel', 'Talla: S', 'Pintado a mano por Adriana Barrera'],
    isNew: true,
    isOneSize: false,
    hasSizes: true,
    availableSizes: ['S']
  },
  {
    id: 'vestido-palo-de-rosa',
    name: 'Vestido Palo de Rosa en Lino Olán',
    price: 250000,
    formattedPrice: '$ 250.000',
    category: 'mujer',
    subcategory: 'vestidos',
    images: ['/images/products/vestido-palo-de-rosa.jpg'],
    description: 'Vestido palo de rosa confeccionado en Lino Olán con pintura artesanal en la parte inferior de la falda y en el pecho, elaborada con acrílico de tela y pincel. Pieza única de autor diseñada en San Gil, Santander con envíos a toda Colombia.',
    details: ['Material: Lino Olán color palo de rosa', 'Detalle: Pintura a mano en pecho y falda', 'Técnica: Pintura acrílica de tela con pincel', 'Talla: L', 'Pintado a mano por Adriana Barrera'],
    isNew: true,
    isOneSize: false,
    hasSizes: true,
    availableSizes: ['L']
  },
  {
    id: 'vestido-corto-chambray',
    name: 'Vestido Corto en Chambray — Colibríes',
    price: 210000,
    formattedPrice: '$ 210.000',
    category: 'mujer',
    subcategory: 'vestidos',
    images: ['/images/products/vestido-corto-chambray.jpeg'],
    description: 'Vestido corto en chambray pintado a mano con acrílico de tela y pincel en San Gil, Santander. Inspirado en los colibríes de nuestro territorio y en el claro cielo azul de la cordillera colombiana. Creación de autor fresca y exclusiva.',
    details: ['Material: Chambray', 'Técnica: Pintura en acrílico de tela con pincel', 'Talla: M', 'Pintado a mano por Adriana Barrera'],
    isNew: true,
    isOneSize: false,
    hasSizes: true,
    availableSizes: ['M']
  },
  {
    id: 'blusa-tira-gruesa-lino-arena',
    name: 'Blusa Tira Gruesa en Lino Olán Arena',
    price: 130000,
    formattedPrice: '$ 130.000',
    category: 'mujer',
    subcategory: 'blusas',
    images: ['/images/products/blusa-tira-lino-arena.png'],
    description: 'Blusa de tira gruesa con corredera confeccionada en Lino Olán color arena y pintada a mano con pincel y acrílico de tela. Prenda fresca, artesanal y exclusiva diseñada por Adriana Barrera en San Gil, Santander.',
    details: ['Material: Lino Olán color arena', 'Diseño: Tira gruesa con corredera', 'Técnica: Pintura acrílica de tela con pincel', 'Talla: M'],
    isNew: true,
    isOneSize: false,
    hasSizes: true,
    availableSizes: ['M']
  },
  {
    id: 'vestido-lino-olan-bordado',
    name: 'Vestido en Lino Olán Bordado',
    price: 250000,
    formattedPrice: '$ 250.000',
    category: 'mujer',
    subcategory: 'vestidos',
    images: [
      '/images/products/vestido-lino-bordado-1.jpg',
      '/images/products/vestido-lino-bordado-2.jpg',
      '/images/products/vestido-lino-bordado-3.jpg',
      '/images/products/vestido-lino-bordado-4.jpg'
    ],
    description: 'Vestido en Lino Olán bordado con tejido en los bordes de los cortes de la falda, pintado a mano con acrílico de tela y pincel. Inspirado en la primavera infinita de las montañas santandereanas. Creación de autor única.',
    details: ['Material: Lino Olán bordado', 'Detalle: Tejido en bordes de los cortes de la falda', 'Técnica: Pintura acrílica de tela con pincel', 'Pintado a mano por Adriana Barrera'],
    isNew: true,
    isOneSize: false,
    hasSizes: false
  },
  {
    id: 'canasto-doble-tejido-iraca',
    name: 'Canasto en Doble Tejido en Iraca',
    price: 90000,
    formattedPrice: '$ 90.000',
    category: 'hogar',
    subcategory: 'canastos',
    images: ['/images/products/canasto-tejido-sencillo.jpeg'],
    description: 'Canasto en doble tejido en Iraca con zócalo en croché color celeste y borlas de colores.',
    details: ['Dimensiones: 23 cm de alto x 26 cm de ancho', 'Material: Iraca y croché', 'Hecho a mano'],
    isNew: true,
    isOneSize: true,
    hasSizes: false
  },
  {
    id: 'oleo-setophaga-ruticilla',
    name: 'Óleo sobre lienzo - Setophaga ruticilla',
    price: 100000,
    formattedPrice: '$ 100.000',
    category: 'arte',
    subcategory: 'oleo',
    images: ['/images/products/canasto-de-mano.jpeg'],
    description: 'Pintura al óleo del ave Setophaga ruticilla (Pavito Migratorio). Una especie migratoria boreal que viaja hacia el sur en invierno.',
    details: ['Técnica: Óleo sobre lienzo', 'Dimensiones: 20x20 cm', 'Obra original'],
    isNew: true,
    isOneSize: true,
    hasSizes: false
  },
  {
    id: 'acrilico-piaya-cayana',
    name: 'Acrílico sobre lienzo - Piaya Cayana',
    price: 250000,
    formattedPrice: '$ 250.000',
    category: 'arte',
    subcategory: 'acrilico',
    images: ['/images/products/acrilico-piaya-cayana.jpeg'],
    description: 'El cuco ardilla (Piaya cayana), conocido localmente como soledad, es un ave estilizada que habita en bordes de bosques.',
    details: ['Técnica: Acrílico sobre lienzo', 'Dimensiones: 30 x 40 cm', 'Con marco en pino', 'Obra original'],
    isNew: true,
    isOneSize: true,
    hasSizes: false
  },
  {
    id: 'canasto-tejido-sencillo',
    name: 'Canasto Tejido Sencillo en Iraca',
    price: 65000,
    formattedPrice: '$ 65.000',
    category: 'hogar',
    subcategory: 'canastos',
    images: ['/images/products/oleo-setophaga-ruticilla.jpeg'],
    description: 'Canasto tejido sencillo en Iraca con tejido de colores tierra en fique.',
    details: ['Dimensiones: 27 cm de alto x 25 cm de ancho', 'Material: Iraca y fique', 'Hecho a mano'],
    isNew: true,
    isOneSize: true,
    hasSizes: false
  },
  {
    id: 'canasto-de-mano-iraca',
    name: 'Canasto de Mano en Iraca',
    price: 60000,
    formattedPrice: '$ 60.000',
    category: 'hogar',
    subcategory: 'canastos',
    images: ['/images/products/canasto-doble-tejido.jpeg'],
    description: 'Hermosa pieza de arte elaborada en tejido en Iraca.',
    details: ['Material: Iraca', 'Hecho a mano'],
    isNew: true,
    isOneSize: true,
    hasSizes: false
  },
  {
    id: 'chaqueta-denim-rigido',
    name: 'Chaqueta en Denim Rígido',
    price: 160000,
    formattedPrice: '$ 160.000',
    category: 'mujer',
    images: [
      '/images/products/chaqueta-denim-1.jpeg',
      '/images/products/chaqueta-denim-2.jpeg',
      '/images/products/chaqueta-denim-3.jpeg',
      '/images/products/chaqueta-denim-4.jpeg',
      '/images/products/chaqueta-denim-5.jpeg'
    ],
    description: 'Chaqueta en denim rígido intervenida a mano.',
    details: ['Material: Denim rígido', 'Técnica: Pintura acrílico de tela con pincel', 'Talla: M', 'Pintado a mano por Adriana Barrera'],
    isNew: true,
    isOneSize: false,
    hasSizes: true,
    availableSizes: ['M']
  },
  {
    id: 'vestido-reina-naturaleza',
    name: 'Vestido Reina de la Naturaleza',
    price: 360000,
    formattedPrice: '$ 360.000',
    category: 'mujer',
    subcategory: 'vestidos',
    images: [
      '/images/products/vestido-principal-1.png',
      '/images/products/vestido-reina-naturaleza-1.jpeg',
      '/images/products/vestido-reina-naturaleza-2.jpeg',
      '/images/products/vestido-reina-naturaleza-3.jpeg'
    ],
    description: 'Vestido en Lino Olán con diseño "Reina de la naturaleza".',
    details: ['Material: Lino Olán con forro interno', 'Escote: Cuadrado', 'Corte: Princesa', 'Talla: L', 'Pintado a mano por Adriana Barrera'],
    isNew: false,
    isOneSize: false,
    hasSizes: true,
    availableSizes: ['L']
  },
  {
    id: 'vestido-guacamayas',
    name: 'Vestido Guacamayas',
    price: 250000,
    formattedPrice: '$ 250.000',
    category: 'mujer',
    subcategory: 'vestidos',
    images: [
      '/images/products/vestido-guacamayas-3.jpg',
      '/images/products/vestido-guacamayas-1.jpg',
      '/images/products/vestido-guacamayas-2.jpg'
    ],
    description: 'Vestido en lino olán con guacamayas pintadas a mano.',
    details: ['Técnica: Acriltex sobre Lino Olán', 'Talla: L (Pieza única)', 'Composición: 100% Lino', 'Pintado a mano por Adriana Barrera'],
    isNew: true,
    isOneSize: true,
    hasSizes: true,
    isSold: true
  },
  {
    id: 'blusa-lazo-corta',
    name: 'Blusa Lazo Corta',
    price: 150000,
    formattedPrice: '$ 150.000',
    category: 'mujer',
    subcategory: 'blusas',
    images: [
      '/images/products/blusa-lazo-corta-1.jpg',
      '/images/products/blusa-lazo-corta-2.jpg'
    ],
    description: 'Blusa corta en lino olán con colibrí pintado a mano.',
    details: ['Técnica: Acriltex sobre Lino Olán', 'Color: Blanco', 'Talla: Única', 'Pintado a mano por Adriana Barrera'],
    isNew: true,
    isOneSize: true,
    hasSizes: true,
    isSold: true
  },
  {
    id: 'pavito-migratorio',
    name: 'Pavito Migratorio',
    price: 120000,
    formattedPrice: '$ 120.000',
    category: 'arte',
    subcategory: 'oleo',
    images: [
      '/images/products/pavito-migratorio.jpg'
    ],
    description: 'Obra original en óleo sobre lienzo.',
    details: ['Técnica: Óleo sobre lienzo', 'Dimensiones: 10 x 10 cm', 'Pieza original única', 'Artista: Adriana Barrera'],
    isNew: true,
    isOneSize: false,
    hasSizes: false
  },
  {
    id: 'canasto-en-iraca',
    name: 'Canasto en Iraca',
    price: 60000,
    formattedPrice: '$ 60.000',
    category: 'hogar',
    subcategory: 'canastos',
    images: [
      '/images/products/canasto-iraca-1.jpg',
      '/images/products/canasto-iraca-2.jpg'
    ],
    description: 'Canasto artesanal de Iraca intervenido con flores.',
    details: ['Material: Palma de Iraca', 'Origen: Comunidad Yukuna', 'Intervención: Adriana Barrera', 'Pieza única'],
    isNew: true,
    isOneSize: true,
    hasSizes: false
  },
  {
    id: 'cuadro-de-colibri',
    name: 'Cuadro de Colibrí',
    price: 120000,
    formattedPrice: '$ 120.000',
    category: 'arte',
    subcategory: 'oleo',
    images: [
      '/images/products/1.jpg'
    ],
    description: 'Pintura al óleo sobre lienzo profesional.',
    details: ['Dimensiones: 30cm x 30cm', 'Técnica: Óleo sobre lienzo', 'Obra original firmada', 'Listo para colgar'],
    isNew: true,
    isOneSize: false,
    hasSizes: false
  },
  {
    id: 'obra-original-vuelo-en-azul',
    name: 'Obra Original "Vuelo en Azul"',
    price: 380,
    formattedPrice: '€ 380',
    category: 'mujer',
    images: [
      '/images/products/8.jpeg'
    ],
    description: 'Obra original en acrílico texturizado.',
    details: ['Técnica: Acrílico texturizado', 'Dimensiones: 25cm x 25cm', 'Autenticidad garantizada', 'Artista: Adriana Barrera'],
    isNew: false,
    isOneSize: false,
    hasSizes: false,
    isSold: true
  },
  {
    id: 'bluson-brisa-verde-pistacho',
    name: 'Blusón Brisa Verde Pistacho',
    price: 150000,
    formattedPrice: '$ 150.000',
    category: 'mujer',
    subcategory: 'blusas',
    images: [
      '/images/products/bluson-brisa.jpg'
    ],
    description: 'Blusón Verde en Lino Olán con Manga larga.',
    details: ['Técnica: Acrílico sobre tela', 'Talla: XL', 'Pieza única', 'Pintado a mano por Adriana Barrera'],
    isNew: true,
    isOneSize: false,
    hasSizes: true,
    availableSizes: ['XL'],
    isSold: true
  },
  {
    id: 'bluson-romantica',
    name: 'Blusón romántica',
    price: 150000,
    formattedPrice: '$ 150.000',
    category: 'mujer',
    subcategory: 'blusas',
    images: [
      '/images/products/blusa-romantixa.jpg'
    ],
    description: 'Blusón en Lino Olán Color Blanco. Inspirada en los jardines y la danza de los colibríes.',
    details: ['Mezcla de tejido y pintura', 'Diseño único', 'Talla: S', 'Pintado a mano por Adriana Barrera'],
    isNew: true,
    isOneSize: false,
    hasSizes: true,
    availableSizes: ['S'],
    isSold: true
  },
  {
    id: 'tunica-mariposa-endemica',
    name: 'Túnica Mariposa Endémica',
    price: 250000,
    formattedPrice: '$ 250.000',
    category: 'mujer',
    subcategory: 'vestidos',
    images: [
      '/images/products/tunica-mariposa-1.jpg',
      '/images/products/tunica-mariposa-2.jpg',
      '/images/products/tunica-mariposa-3.jpg',
      '/images/products/tunica-mariposa-4.jpg'
    ],
    description: 'Túnica corta en Lino Olán Color Blanco. Esta hermosa creación nace en la inspiración de color y movimiento que presenta la mariposa endémica de Santander.',
    details: ['Tejido en hilo técnica croché en cuello, manga y borde', 'Técnica: Pintura en acrílico sobre tela, pincel', 'Talla: L', 'Pieza Única'],
    isNew: true,
    isOneSize: false,
    hasSizes: true,
    isSold: true
  },
  {
    id: 'encuentro',
    name: 'Encuentro',
    price: 180000,
    formattedPrice: '$ 180.000',
    category: 'mujer',
    subcategory: 'vestidos',
    images: [
      '/images/products/encuentro-1.jpg',
      '/images/products/encuentro-2.jpg'
    ],
    description: 'Túnica corta con tejido en cuello manga y borde inferior. Inspirado en el cortejo de una pareja de colibríes macho y hembra en perfecta sincronía. Con forro en chalis.',
    details: ['Material: Lino Olán', 'Talla: M', 'Forro en chalis'],
    isNew: false,
    isOneSize: false,
    hasSizes: true,
    availableSizes: ['M']
  },
  {
    id: 'pantalon-en-lino-olan',
    name: 'Pantalón en lino Olán',
    price: 150000,
    formattedPrice: '$ 150.000',
    category: 'mujer',
    subcategory: 'pantalones',
    images: [
      '/images/products/pantalon-lino-olan.png'
    ],
    description: 'Pantalón de lino olán con diseño exclusivo pintado a mano.',
    details: ['Material: Lino Olán', 'Talla: S', 'Diseño exclusivo', 'Pintado a mano por Adriana Barrera'],
    isNew: true,
    isOneSize: false,
    hasSizes: true,
    availableSizes: ['S'],
    isSold: true
  },
  {
    id: 'blusa-lazo-corta-2',
    name: 'Blusa lazo (corta)',
    price: 150000,
    formattedPrice: '$ 150.000',
    category: 'mujer',
    subcategory: 'blusas',
    images: [
      '/images/products/blusa-lazo-corta-nueva.jpeg'
    ],
    description: 'Blusa corta de lino olán con detalle de lazo, pintada a mano.',
    details: ['Material: Lino Olán', 'Talla: Única', 'Detalle de lazo frontal', 'Pintado a mano por Adriana Barrera'],
    isNew: true,
    isOneSize: true,
    hasSizes: true,
    isSold: true
  },
  {
    id: 'conjunto-en-lino',
    name: 'Conjunto en Lino',
    price: 280000,
    formattedPrice: '$ 280.000',
    category: 'mujer',
    subcategory: 'vestidos',
    images: [
      '/images/products/conjunto-lino.jpeg'
    ],
    description: 'Elegante conjunto de lino compuesto por dos piezas pintadas a mano.',
    details: ['Material: Lino de alta calidad', 'Talla: S', 'Conjunto de dos piezas', 'Pintado a mano por Adriana Barrera'],
    isNew: true,
    isOneSize: false,
    hasSizes: true,
    availableSizes: ['S'],
    isSold: true
  },
  {
    id: 'vestido-guacamayo-azul',
    name: 'Vestido Guacamayo Azul',
    price: 270000,
    formattedPrice: '$ 270.000',
    category: 'mujer',
    subcategory: 'vestidos',
    images: [
      '/images/products/vestido-guacamayo-azul.jpeg'
    ],
    description: 'Inspirado en el esplendor de las guacamayas azules de Colombia y su majestuosidad como una representación viva de la belleza de nuestro ecosistema.',
    details: [
      'Tela: Lino Olán color azul medianoche',
      'Talla: M',
      'Corte: Corte princesa',
      'Técnica: Pintura acrílica de tela con pincel',
      'Pieza única',
      'Pintado a mano por Adriana Barrera'
    ],
    isNew: false,
    isOneSize: false,
    hasSizes: true,
    availableSizes: ['M']
  },
  {
    id: 'vestido-largo-momotus',
    name: 'Vestido Largo Momotus',
    price: 320000,
    formattedPrice: '$ 320.000',
    category: 'mujer',
    subcategory: 'vestidos',
    images: [
      '/images/products/vestido-largo-azul-1.jpeg',
      '/images/products/vestido-largo-azul-2.jpeg'
    ],
    description: 'Pintura inspirada en las aves de Santander como el momotus equatorialis. El color y la vida en los jardines de nuestro entorno.',
    details: [
      'Tela: Lino Olán color azul medianoche',
      'Talla: L',
      'Técnica: Pintura acrílica de tela con pincel',
      'Pieza única',
      'Pintado a mano por Adriana Barrera'
    ],
    isNew: false,
    isOneSize: false,
    hasSizes: true,
    availableSizes: ['L']
  }
];
