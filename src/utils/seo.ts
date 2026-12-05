/**
 * Helpers de SEO y datos estructurados.
 *
 * Todo sale de utils/empresa.ts y del frontmatter del curso: si un dato
 * cambia ahí, cambia aquí sin tocar este archivo.
 */
import { EMPRESA, domicilioUnaLinea } from './empresa';
import { MONEDA } from './precio';

export type OgType = 'website' | 'article';

const dirPostal = () => ({
  '@type': 'PostalAddress',
  streetAddress: EMPRESA.domicilio.calle,
  addressLocality: EMPRESA.domicilio.ciudad,
  addressRegion: EMPRESA.domicilio.estado,
  postalCode: EMPRESA.domicilio.cp,
  addressCountry: 'MX',
});

/** Organization — en todas las páginas. */
export function organizationLd(siteUrl: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    '@id': `${siteUrl.origin}/#organizacion`,
    name: EMPRESA.marca,
    legalName: EMPRESA.razonSocial,
    description:
      'Centro Internacional de Entrenamiento de la American Heart Association en Querétaro. Cursos BLS, ACLS, PALS, ASLS y Heartsaver con certificación oficial, abiertos y para empresas.',
    url: siteUrl.origin,
    logo: new URL('/logo.png', siteUrl).toString(),
    email: EMPRESA.correo,
    telephone: EMPRESA.telefonoE164,
    foundingDate: String(EMPRESA.fundacion),
    address: dirPostal(),
    sameAs: [
      EMPRESA.redes.facebook,
      EMPRESA.redes.instagram,
      EMPRESA.redes.linkedin,
      // Marca hermana: le dice a los buscadores que ambos sitios son la
      // misma organización, en vez de dos desconocidos que se enlazan.
      EMPRESA.marcaHermana.url,
    ],
    // La acreditación AHA es el activo de credibilidad principal y es
    // verificable: se declara de forma estructurada, no solo como texto.
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'Centro Internacional de Entrenamiento',
      recognizedBy: {
        '@type': 'Organization',
        name: 'American Heart Association',
        url: 'https://www.heart.org',
      },
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: EMPRESA.telefonoE164,
        email: EMPRESA.correo,
        contactType: 'customer service',
        areaServed: 'MX',
        availableLanguage: ['es-MX'],
      },
    ],
  };
}

/** LocalBusiness para /contacto — señal de SEO local. */
export function localBusinessLd(siteUrl: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: EMPRESA.marca,
    image: new URL('/logo.png', siteUrl).toString(),
    url: siteUrl.origin,
    telephone: EMPRESA.telefonoE164,
    email: EMPRESA.correo,
    address: dirPostal(),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '17:00',
      },
    ],
  };
}

export interface CourseLdInput {
  title: string;
  description: string;
  url: string;
  modalidad: 'presencial' | 'blended' | 'online';
  /** Precio en pesos. Si el curso tiene variantes, el más bajo. */
  precio?: number;
  duracion: string;
}

/**
 * Course JSON-LD con oferta. El precio va estructurado para que Google
 * pueda mostrarlo en resultados enriquecidos: es una de las razones por
 * las que el brief pide precio visible.
 */
export function courseLd(c: CourseLdInput, siteUrl: URL) {
  const modo = {
    presencial: 'Onsite',
    blended: 'Blended',
    online: 'Online',
  }[c.modalidad];

  const ld: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: c.title,
    description: c.description,
    url: c.url,
    inLanguage: 'es-MX',
    provider: { '@id': `${siteUrl.origin}/#organizacion` },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: modo,
      courseWorkload: c.duracion,
      location: dirPostal(),
    },
  };

  if (c.precio !== undefined) {
    ld.offers = {
      '@type': 'Offer',
      price: c.precio,
      priceCurrency: MONEDA,
      // El precio publicado ya incluye IVA (política de la casa).
      valueAddedTaxIncluded: true,
      availability: 'https://schema.org/InStock',
      url: c.url,
    };
  }

  return ld;
}

export type FaqItem = { q: string; a: string };

/**
 * FAQPage. El formato pregunta-respuesta es el que citan los motores
 * generativos, y cada respuesta debe sostenerse sola fuera de su contexto.
 * El mismo texto tiene que existir como HTML visible en la página: los
 * crawlers de IA leen el HTML crudo, no el resultado de ejecutar JS.
 */
export function faqLd(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  };
}

export function breadcrumbLd(
  items: { nombre: string; url: string }[],
  siteUrl: URL,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.nombre,
      item: new URL(it.url, siteUrl).toString(),
    })),
  };
}

export { domicilioUnaLinea };
