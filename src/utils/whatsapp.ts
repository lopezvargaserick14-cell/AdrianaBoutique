export const WHATSAPP_NUMBER = '573102876527';
export const WHATSAPP_DISPLAY = '+57 310 287 6527';
export const INSTAGRAM_URL = 'https://www.instagram.com/adriana.barrera_/';
export const INSTAGRAM_HANDLE = '@adriana.barrera_';

const DEFAULT_MESSAGE =
  'Hola, vi tu página y me encantaron tus diseños. Quisiera recibir más información sobre tus prendas y obras de arte. ¿Me podrías asesorar?';

export function buildWhatsAppUrl(message: string = DEFAULT_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
