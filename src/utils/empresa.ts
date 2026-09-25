/**
 * FUENTE ÚNICA DE VERDAD de los datos institucionales.
 *
 * Todo dato que aparezca más de una vez en el sitio vive aquí: el pie de
 * página, el aviso de privacidad, el JSON-LD, la página de contacto y las
 * cifras del home leen de este archivo. Ningún dato duro se escribe a mano
 * dentro de una plantilla.
 *
 * El porqué: en simacademy-info las fechas de un curso vivían repetidas en
 * siete lugares y una se quedó vieja contradiciendo al resto. Aquí el
 * problema no puede ocurrir.
 *
 * Fuente de los datos: respuestas de José Luis del 24-sep-2026 al
 * cuestionario "Información faltante para el nuevo sitio web".
 */

export const EMPRESA = {
  marca: 'Asesores en Emergencias',
  razonSocial: 'Asesores en Emergencias y Desastres, S. de R.L. de C.V.',
  rfc: 'AED010917GKA',
  fundacion: 2001,

  /** Identificador como Centro Internacional de Entrenamiento de la AHA.
   *  Verificable y nunca antes publicado: es el activo de credibilidad
   *  más fuerte del sitio. Va en el hero, no enterrado en "Nosotros". */
  ahaTrainingCenterId: 'ZL20502',
  ahaTrainingCenterNombre: 'Asesores en Emergencias y Desastres',
  /** ⚠️ CONFIRMAR con la acreditación: José Luis respondió "creo que 2006".
   *  El sitio actual dice 2006 en una página y 2008 en otra. */
  ahaDesde: 2006,

  domicilio: {
    calle: 'Paseo Jurica #105, Interior 29',
    colonia: 'Jurica',
    cp: '76100',
    ciudad: 'Querétaro',
    estado: 'Querétaro',
    pais: 'México',
  },

  correo: 'contacto@emergencias.com.mx',
  telefono: '442 218 4424',
  telefonoE164: '+524422184424',
  whatsapp: '524422184424',
  horario: 'Lunes a viernes, 9:00 a 17:00 h',

  redes: {
    facebook: 'https://www.facebook.com/AsesoresenEmergencias',
    instagram: 'https://www.instagram.com/aemergencias',
    linkedin: 'https://www.linkedin.com/company/asesores-en-emergencias-y-desastres',
  },

  /** Marca hermana, misma razón social. El sitio se enlaza con el suyo. */
  marcaHermana: {
    nombre: 'SimAcademy',
    url: 'https://www.simacademy.lat',
    descripcion: 'Formación en simulación clínica, debriefing y certificación EuSim',
  },
} as const;

/**
 * Cifras verificables. Son la prueba social del sitio: NO hay testimonios
 * ni logotipos de clientes autorizados (José Luis, 24-sep-2026), así que la
 * confianza se construye con números que la empresa puede sostener.
 * Revisar una vez al año.
 */
export const CIFRAS = [
  { valor: '+7,000', etiqueta: 'personas capacitadas en el último año' },
  { valor: '+130', etiqueta: 'instructores activos' },
  { valor: '+400', etiqueta: 'cursos impartidos al año' },
  { valor: '16', etiqueta: 'sitios de entrenamiento en el país' },
] as const;

/** Estados con cobertura. Sustituyen a las páginas por sede: José Luis pidió
 *  no publicar domicilios ni teléfonos de los sitios de la red, pero la
 *  cobertura por estado sí da señal geográfica a los buscadores. */
export const ESTADOS_COBERTURA = [
  'Querétaro', 'Ciudad de México', 'Estado de México', 'Jalisco',
  'Nuevo León', 'Sinaloa', 'Baja California', 'Oaxaca', 'Yucatán',
  'Chiapas', 'Aguascalientes', 'Puebla', 'Chihuahua', 'Quintana Roo',
] as const;

export const aniosTrayectoria = (): number =>
  new Date().getFullYear() - EMPRESA.fundacion;

export const domicilioUnaLinea = (): string => {
  const d = EMPRESA.domicilio;
  return `${d.calle}, Col. ${d.colonia}, C.P. ${d.cp}, ${d.ciudad}, ${d.estado}`;
};

/**
 * Red de sitios de entrenamiento. Lista entregada por José Luis el
 * 24-sep-2026 como "sitios activos hoy".
 *
 * ⚠️ Dos cosas deliberadas:
 *  1. NO se publican domicilios ni teléfonos. José Luis: "por el momento no
 *     publicar; si requieren información, contactar a nosotros directo y
 *     redirigimos". El sitio capta el interés y Asesores en Emergencias
 *     conecta con la sede — así el lead entra a su CRM en vez de perderse.
 *  2. Varios son organizaciones terceras. Publicar su nombre como parte de
 *     la red conviene validarlo con ellas, igual que los logotipos de
 *     clientes. Pendiente de confirmar con José Luis.
 *
 * "Sitios de entrenamiento" es la nomenclatura que aprueba la AHA. No decir
 * "sedes".
 */
export const SITIOS_ENTRENAMIENTO = [
  'Asesores en Emergencias',
  'Avance Capacitación Profesional',
  'Centro de Capacitación en Emergencias Médicas',
  'Colegio APHEM',
  'Cruz Roja Mexicana — Estado de México',
  'Desarrollo Profesional en Medicina de Emergencias',
  'Emergencias Médicas de Chiapas',
  'EREES',
  'Hospital San Javier',
  'INRED — Innovation Research and Education',
  'Más Vida',
  'Quislon Oaxaca',
  'RCP México',
  'SASEMEP',
  'SCAV Tijuana',
  'SETHAN',
] as const;
