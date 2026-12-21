// Revisa los artículos del blog antes de publicar. Sin dependencias: corre con `node scripts/check-blog.mjs`.
// Lo usa la acción de GitHub de la rama `blog` y lo puede correr Vita en el ThinkCentre.
import { readFileSync, existsSync } from 'node:fs';

const errores = [];
const mal = (m) => errores.push(m);

let articulos;
try {
  articulos = JSON.parse(readFileSync('src/data/blog.json', 'utf8'));
} catch (e) {
  console.error(`src/data/blog.json no es JSON válido: ${e.message}`);
  process.exit(1);
}
if (!Array.isArray(articulos)) mal('src/data/blog.json debe ser una lista [ ... ]');

const campos = ['slug', 'titulo', 'descripcion', 'fecha', 'categoria', 'autor', 'lectura', 'imagen', 'imagenAlt'];
const vistos = new Set();

for (const [i, a] of (articulos || []).entries()) {
  const q = a?.slug || `entrada #${i + 1}`;
  for (const c of campos) if (a?.[c] === undefined || a[c] === '') mal(`${q}: falta el campo "${c}"`);
  if (!a?.slug) continue;
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(a.slug)) mal(`${q}: el slug solo lleva minúsculas, números y guiones (sin acentos ni ñ)`);
  if (vistos.has(a.slug)) mal(`${q}: slug repetido`);
  vistos.add(a.slug);
  if (a.fecha && !/^\d{4}-\d{2}-\d{2}$/.test(a.fecha)) mal(`${q}: la fecha va como AAAA-MM-DD`);
  if (a.lectura !== undefined && !Number.isInteger(a.lectura)) mal(`${q}: "lectura" son minutos, número entero sin comillas`);
  if (a.imagen) {
    if (!a.imagen.startsWith(`/blog/${a.slug}/`)) mal(`${q}: la imagen debe estar en /blog/${a.slug}/`);
    else if (!existsSync(`public${a.imagen}`)) mal(`${q}: no existe public${a.imagen}`);
  }
  const ruta = `src/content/blog/${a.slug}.html`;
  if (!existsSync(ruta)) { mal(`${q}: falta el cuerpo ${ruta}`); continue; }
  const html = readFileSync(ruta, 'utf8');
  if (/<\s*(script|iframe|style|link|meta|form|object|embed)\b/i.test(html)) mal(`${ruta}: no se permiten <script>, <iframe>, <style>, <link>, <meta>, <form>, <object> ni <embed>`);
  if (/\son[a-z]+\s*=/i.test(html)) mal(`${ruta}: no se permiten atributos on...= (onclick, onload, etc.)`);
  if (/<\s*(html|head|body|h1)\b/i.test(html)) mal(`${ruta}: es solo el cuerpo: sin <html>, <head>, <body> ni <h1> (el título sale de blog.json)`);
  if (/javascript:/i.test(html)) mal(`${ruta}: no se permiten enlaces javascript:`);
  for (const m of html.matchAll(/src="(\/blog\/[^"]+)"/g)) if (!existsSync(`public${m[1]}`)) mal(`${ruta}: no existe la imagen public${m[1]}`);
}

if (errores.length) {
  console.error(`✗ ${errores.length} problema(s) en el blog:\n- ` + errores.join('\n- '));
  process.exit(1);
}
console.log(`✓ Blog en orden: ${articulos.length} artículos`);
