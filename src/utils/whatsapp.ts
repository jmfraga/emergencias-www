/**
 * Enlaces de WhatsApp con mensaje prellenado.
 *
 * Es el canal principal de la empresa — durante años fue el ÚNICO canal de
 * contacto del sitio. El mensaje prellenado cambia según el contexto para
 * que quien recibe sepa de entrada de qué curso o segmento se trata.
 */
import { EMPRESA } from './empresa';

const BASE = `https://wa.me/${EMPRESA.whatsapp}`;

export function waLink(mensaje: string): string {
  return `${BASE}?text=${encodeURIComponent(mensaje)}`;
}

/** Curso concreto: la persona ya sabe qué quiere. */
export const waCurso = (curso: string) =>
  waLink(`Hola. Me interesa el curso de ${curso}. ¿Me pueden dar informes de la próxima fecha?`);

/** Aviso de próxima fecha — el CTA principal mientras no haya calendario. */
export const waAvisoFecha = (curso: string) =>
  waLink(`Hola. Quiero que me avisen cuando abra la próxima fecha del curso de ${curso}.`);

/** Ruta B2B. José Luis: prefieren una cita para entender la necesidad. */
export const waEmpresas = () =>
  waLink(
    'Hola. Quiero cotizar capacitación para mi empresa o institución. ' +
      'Somos aproximadamente ___ personas y nos interesa ___.',
  );

export const waEscuelas = () =>
  waLink(
    'Hola. Represento a una escuela y quiero información sobre capacitación ' +
      'para nuestro personal y comunidad.',
  );

export const waGeneral = () => waLink('Hola. Quiero información sobre sus cursos.');
