/**
 * Genera dist/llms.txt siguiendo el estándar de llmstxt.org.
 *
 * Por qué existe: cada vez más gente busca cursos preguntándole a un
 * asistente en vez de tecleando en Google. Un llms.txt le da al modelo un
 * índice legible del sitio —qué cursos hay, cuánto cuestan, a quién van
 * dirigidos— en vez de obligarlo a adivinar desde el HTML.
 *
 * Corre después de `astro build`, sobre el contenido ya generado.
 */
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const dirCursos = join(raiz, 'src/content/cursos');
const salida = join(raiz, 'dist/llms.txt');

const campo = (txt, clave) => {
  const m = txt.match(new RegExp(`^${clave}:\\s*"?(.+?)"?\\s*$`, 'm'));
  return m ? m[1] : null;
};

const archivos = (await readdir(dirCursos)).filter((f) => f.endsWith('.md'));

const cursos = [];
for (const archivo of archivos) {
  const txt = await readFile(join(dirCursos, archivo), 'utf8');
  const slug = archivo.replace(/\.md$/, '');
  const precio = campo(txt, 'precio');
  // Los cursos con variantes (ASLS) no tienen `precio` sino una lista de
  // modalidades con precio propio: se anuncia el más bajo como "desde".
  const preciosVariantes = [...txt.matchAll(/^\s*precio:\s*(\d+)\s*$/gm)].map((m) =>
    Number(m[1]),
  );
  cursos.push({
    slug,
    titulo: campo(txt, 'shortTitle') ?? slug,
    descripcion: campo(txt, 'description') ?? '',
    duracion: campo(txt, 'duracion') ?? '',
    precio: precio ? Number(precio) : null,
    desde: !precio && preciosVariantes.length ? Math.min(...preciosVariantes) : null,
    orden: Number(campo(txt, 'order') ?? 99),
  });
}
cursos.sort((a, b) => a.orden - b.orden);

const mxn = (n) =>
  new Intl.NumberFormat('es-MX', {
    style: 'currency', currency: 'MXN', maximumFractionDigits: 0,
  }).format(n);

const lineas = [
  '# Asesores en Emergencias',
  '',
  '> Centro Internacional de Entrenamiento de la American Heart Association',
  '> con sede en Querétaro, México. Desde 2001 imparte',
  '> cursos de reanimación y atención de emergencias médicas con certificación',
  '> oficial de la AHA, y capacitación a empresas, escuelas e instituciones en',
  '> todo el país.',
  '',
  'Operado por Asesores en Emergencias y Desastres, S. de R.L. de C.V.',
  'Marca hermana: SimAcademy (https://www.simacademy.lat), formación en',
  'simulación clínica y debriefing, de la misma empresa.',
  '',
  'Datos verificables: más de 7,000 personas capacitadas en el último año,',
  'más de 130 instructores activos, más de 400 cursos al año y una red de 16',
  'sitios de entrenamiento con presencia en 14 estados.',
  '',
  'Todos los precios están en pesos mexicanos CON IVA INCLUIDO y aplican en',
  'Querétaro; para capacitación en otra ciudad pueden aplicar viáticos.',
  '',
  '## Cursos',
  '',
];

for (const c of cursos) {
  const precio = c.precio
    ? ` ${mxn(c.precio)} IVA incluido.`
    : c.desde
      ? ` Desde ${mxn(c.desde)} IVA incluido, según la modalidad.`
      : '';
  lineas.push(
    `- [${c.titulo}](https://www.emergencias.com.mx/cursos/${c.slug}): ${c.descripcion}${precio}`,
  );
}

lineas.push(
  '',
  '## Soluciones',
  '',
  '- [Capacitación para empresas](https://www.emergencias.com.mx/empresas): programas de RCP, DEA y primeros auxilios para personal de empresas e instituciones. Se cotiza por grupo y horas de capacitación.',
  '- [Escuelas y comunidad](https://www.emergencias.com.mx/escuelas): asesoría, consultoría y capacitación para servicio médico escolar y personal docente.',
  '- [Red de sitios de entrenamiento](https://www.emergencias.com.mx/sitios): 16 sitios de entrenamiento en el país.',
  '',
  '## Información',
  '',
  '- [Nosotros](https://www.emergencias.com.mx/nosotros)',
  '- [Blog](https://www.emergencias.com.mx/blog)',
  '- [Contacto](https://www.emergencias.com.mx/contacto): WhatsApp y teléfono 442 218 4424, contacto@emergencias.com.mx, lunes a viernes de 9:00 a 17:00.',
  '- [Aviso de privacidad](https://www.emergencias.com.mx/privacidad)',
  '',
);

// Artículos del blog (viven en /blog/<slug> desde dic-2026).
const articulos = JSON.parse(await readFile(new URL('../src/data/blog.json', import.meta.url), 'utf8'));
lineas.push('## Blog', '');
for (const a of articulos) {
  lineas.push(`- [${a.titulo}](https://www.emergencias.com.mx/blog/${a.slug}): ${a.descripcion}`);
}
lineas.push('');

await writeFile(salida, lineas.join('\n'), 'utf8');
console.log(`[llms.txt] escrito ${salida} (${cursos.length} cursos)`);
