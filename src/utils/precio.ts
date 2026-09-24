/**
 * Formato de precios. El número vive en el frontmatter del curso; aquí solo
 * se le da forma, para que la tarjeta, la página y el JSON-LD muestren
 * exactamente lo mismo.
 *
 * Política confirmada por JMF: los precios se publican con IVA INCLUIDO,
 * nunca "más IVA" (misma política que SimAcademy).
 */

export const MONEDA = 'MXN';

export function formatearPrecio(pesos: number): string {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(pesos);
}

/** Etiqueta completa para mostrar junto al precio. */
export const NOTA_IVA = 'IVA incluido';

/**
 * Condición territorial — José Luis, 24-sep-2026. Debe acompañar a todo
 * precio publicado para no generar fricción al cotizar.
 */
export const NOTA_COBERTURA =
  'Precio aplicable en Querétaro. Para capacitación en otra ciudad pueden aplicar viáticos.';

/** Rango de precios de un curso con variantes (ASLS). */
export function rangoPrecios(precios: number[]): string {
  const min = Math.min(...precios);
  const max = Math.max(...precios);
  return min === max
    ? formatearPrecio(min)
    : `desde ${formatearPrecio(min)}`;
}
