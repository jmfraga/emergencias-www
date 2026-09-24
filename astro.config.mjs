// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// Sitio en producción: https://www.emergencias.com.mx
// Hosting: Cloudflare Pages (el DNS del dominio ya vive en Cloudflare).
//
// OJO al tocar DNS: en este dominio vive el correo Google Workspace de la
// empresa. Los registros MX, el TXT del SPF y los hosts mail./autodiscover.
// NO se tocan. Solo se apuntan la raíz, www y los subdominios de redirección.
export default defineConfig({
  site: 'https://www.emergencias.com.mx',
  trailingSlash: 'ignore',
  integrations: [react({ include: ['**/*.tsx'] }), sitemap()],
  vite: { plugins: [tailwindcss()] },
});
