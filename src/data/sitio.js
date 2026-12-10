export const WHATSAPP = '56977576836';
export const wa = (msg = 'Hola! Quiero agendar una hora en Lara Hair Club') =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
export const INSTAGRAM = 'https://www.instagram.com/larahairclub/';
export const DIRECCION = 'Av. Guillermo Ulriksen 2965, local 1, La Serena';
export const MAPS = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Lara Hair Club, Av. Guillermo Ulriksen 2965, La Serena');

// Precios: [nombre, detalle, valor, esDesde]. valor 0 = sin costo, null = consultar
export const precios = [
  { categoria: 'Rubios y color', items: [
    ['Balayage / Babylights', '', 175000, true],
    ['Balayage invertido', '', 119000, true],
    ['Contorno', '', 129990],
    ['Color global', '', 89000],
    ['Retoque de raíz · Emulsión Colorante Lazartigue', '1 tubo $59.000 · 1½ tubos $75.000 · 2 tubos $85.000', 59000, true],
    ['Retoque de raíz · Tratamiento Express L\'Oréal', '', 57990],
    ['Retoque de raíz · INOA L\'Oréal', '', 45000],
    ['Retoque de raíz o baño de color · Shades EQ Redken', '', 45000],
    ['Baño de color', '', 45000, true],
    ['Baño de color + Fusio-Dose Kérastase', '', 85000],
  ]},
  { categoria: 'Cortes, peinados y más', items: [
    ['Corte de puntas', '', 20000],
    ['Diseño de corte', '', 30000],
    ['Corte de chasquilla', '', 12000],
    ['Corte de cabello niña', '', 20000],
    ['Lavado + brushing', '', 20000, true],
    ['Peinado', '', 35000, true],
    ['Maquillaje', '', 35000, true],
    ['Botox capilar Blue Diamond', '', 59990],
  ]},
  { categoria: 'Tratamientos', items: [
    ['Alisado', '', 79990],
    ['Ritual Premiere Kérastase', '', 59000],
    ['Ritual Chronologiste Kérastase', '', 63000],
    ['Ritual Fusio-Dose Kérastase', '', 39000],
    ['Tratamiento Redken', '', 45000],
    ['Tratamiento K18', '', 59000],
    ['Tratamiento Olaplex', '', 59000],
    ['Evaluación de tratamiento', '', 0],
    ['Prueba de mechón', '', 0],
  ]},
  { categoria: 'Extensiones', items: [
    ['1 par', 'Cabello ruso premium · 1 g', 17990],
    ['10 pares', 'Cabello ruso premium · 10 g', 180000],
    ['20 pares', 'Cabello ruso premium · 20 g', 359000],
    ['Mantención de extensiones', '', 79000],
    ['Retiro de extensiones', '', 79000],
  ]},
];
export const clp = (n) => n == null ? 'Consultar' : n === 0 ? 'Sin costo' : '$' + n.toLocaleString('es-CL');

// Agenda en línea (AgendaPro): todos los botones de "Agendar" llevan aquí
export const AGENDA = 'https://larahairclub.site.agendapro.com/cl/sucursal/354563';

// Enlace para dejar una reseña en Google
export const RESENA = 'https://g.page/r/CU4DLHEmwsq_EAI/review';

// Tarjetas de regalo: montos sugeridos y temporada
export const GIFT_MONTOS = [30000, 50000, 80000, 100000];
export const GIFT_FRASE = 'Un regalo para brillar esta Navidad'; // cambiar o dejar vacío fuera de temporada
