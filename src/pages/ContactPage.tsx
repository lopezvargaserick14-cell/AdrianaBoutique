import SEOTags from '../components/seo/SEOTags';
import { Mail, Phone, MapPin, Instagram, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
} from '../utils/whatsapp';

export default function ContactPage() {
  return (
    <main className="pt-32 pb-24 px-6 md:px-12 max-w-[800px] mx-auto min-h-screen">
      <SEOTags
        title="Contacto — Boutique en San Gil y Envíos a Colombia"
        description="Comunícate por WhatsApp (+57 310 287 6527) con Adriana Barrera en San Gil, Santander. Asesoría en tallas, pedidos personalizados y envíos nacionales e internacionales."
        keywords="contacto adriana barrera, whatsapp ropa san gil, vestidos san gil santander"
      />
      <h1 className="font-serif text-4xl mb-8">Contacto</h1>
      <div className="space-y-8 text-gray-600 font-light leading-relaxed">
        <p>
          Nos encantaría escuchar de ti. Ya sea que busques ropa o vestidos pintados a mano en San Gil, necesites asesoría sobre las tallas, o desees realizar un pedido completamente personalizado con un diseño exclusivo, estamos aquí para ayudarte en cada paso.
        </p>

        <div className="bg-[#fcfcfc] border border-gray-200 p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <span className="uppercase tracking-[0.25em] text-[10px] text-gray-400 block mb-2">
              Respuesta Rápida
            </span>
            <h2 className="font-serif text-2xl text-black">
              Atención directa por WhatsApp
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Coordina tallas, disponibilidad y envíos a San Gil, toda Colombia y el exterior.
            </p>
          </div>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] text-white px-7 py-4 uppercase tracking-[0.2em] text-[10px] font-bold hover:bg-[#1ebe5d] transition-colors flex items-center gap-3 flex-shrink-0"
          >
            <MessageCircle size={17} />
            Escribir por WhatsApp
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          <div className="flex flex-col gap-4">
            <h3 className="font-serif text-2xl text-black">Información Directa</h3>

            <a
              href="mailto:hola@adrianabarrera.com"
              className="flex items-center gap-4 hover:text-black transition-colors"
            >
              <Mail size={20} />
              <span>hola@adrianabarrera.com</span>
            </a>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 hover:text-black transition-colors"
            >
              <Phone size={20} />
              <span>{WHATSAPP_DISPLAY} (WhatsApp)</span>
            </a>

            <div className="flex items-center gap-4">
              <MapPin size={20} />
              <span>San Gil, Santander, Colombia</span>
            </div>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 hover:text-black transition-colors"
            >
              <Instagram size={20} />
              <span>{INSTAGRAM_HANDLE}</span>
            </a>
          </div>

          <div className="bg-gray-50 p-8 rounded-sm">
            <h3 className="font-serif text-xl text-black mb-4">Horario de Atención</h3>
            <p className="mb-2">
              <strong>Lunes a Viernes:</strong> 9:00 AM - 6:00 PM (Hora Colombia)
            </p>
            <p className="mb-2">
              <strong>Sábados:</strong> 9:00 AM - 1:00 PM
            </p>
            <p className="mt-4 text-sm">
              Hacemos entregas locales en San Gil, envíos a toda Colombia (gratis por compras desde $300.000 COP) y envíos internacionales mediante DHL o FedEx bajo cotización previa.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
