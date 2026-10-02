// Colecciones de contenido (API de Astro v6 con loaders explícitos).
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Una variante = una modalidad con su propio precio (el caso de ASLS:
// prehospitalario, hospitalario y combinado).
const variante = z.object({
  nombre: z.string(),
  precio: z.number(),
  detalle: z.string().optional(),
});

const cursos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cursos' }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string(),
    siglas: z.string(),
    nombreOficial: z.string(),
    description: z.string(),

    // 🔑 FUENTE ÚNICA DEL PRECIO. Número, no texto: el formato ("$5,200 MXN,
    // IVA incluido") lo produce formatearPrecio() en utils/precio.ts, y la
    // página de curso, la tarjeta y el JSON-LD leen todos de aquí.
    // Nunca escribir un precio a mano en una plantilla.
    precio: z.number().optional(),
    variantes: z.array(variante).optional(),

    audience: z.string(),
    requisitos: z.array(z.string()),
    objetivos: z.array(z.string()),
    duracion: z.string(),
    modalidad: z.enum(['presencial', 'blended', 'online']),
    incluye: z.array(z.string()),
    vigencia: z.string(),
    cupo: z.number().default(12),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })),

    /** Nombre del archivo en /public/fotos, sin extensión. Opcional: ASLS
     *  aún no tiene foto (se han dado pocos cursos; JMF levanta material
     *  en el próximo). Sin foto, la página cae en su diseño tipográfico. */
    foto: z.string().optional(),
    fotoAlt: z.string().optional(),

    publico: z.enum(['profesionales', 'general']).default('profesionales'),
    accent: z.enum(['rojo', 'navy']).default('rojo'),
    featured: z.boolean().default(false),
    order: z.number().default(99),
  }),
});

// Textos legales en markdown, para poder actualizarlos sin tocar código.
const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    version: z.string(),
    actualizado: z.string(),
  }),
});

export const collections = { cursos, legal };
