# emergencias-www

Sitio de **Asesores en Emergencias** (www.emergencias.com.mx). Astro 6 +
Tailwind 4, salida estática, destino Cloudflare Pages.

## Contexto

Reemplaza al sitio actual de Google Sites. Hoy `www.emergencias.com.mx` y el
dominio raíz **no responden en HTTPS**: la migración de Google Sites clásico a
la versión nueva quedó a medias y el contenido vive en `web.emergencias.com.mx`,
mientras el dominio principal sigue apuntando al sitio viejo. Los backlinks de
25 años apuntan a un host muerto.

Construido sobre el *Brief de rediseño v2.0* de José Luis y sus respuestas del
24-sep-2026 al cuestionario de información faltante.

## Reglas que no se rompen

- **El precio vive en un solo lugar**: el campo `precio` (número) del frontmatter
  del curso. `utils/precio.ts` le da formato. Nunca escribir un precio a mano en
  una plantilla. Todos se publican **con IVA incluido**.
- **Los datos institucionales viven en `utils/empresa.ts`**. El pie, el aviso de
  privacidad, el JSON-LD y las cifras leen de ahí.
- **No hay fotografía disponible** (sin banco, sin autorizaciones). El diseño se
  sostiene con tipografía, color y cifras. No introducir dependencia de fotos
  sin material real y autorizado.
- **No se publican fechas ni calendario** mientras no haya fechas confirmadas.
  El CTA es "avísame de la próxima fecha", que además captura el contacto.
- **Analítica con consentimiento previo**: GA4 y el píxel de Meta no se cargan
  hasta que la persona acepta. Ver `components/Analytics.astro`.

## DNS — cuidado

En este dominio vive el **correo Google Workspace de la empresa**. Al apuntar el
sitio, los registros `MX`, el `TXT` del SPF y los hosts `mail.` / `autodiscover.`
**no se tocan**.

## Desarrollo

```
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ + llms.txt
```

Para activar la medición, copiar `.env.example` a `.env` y poner los IDs.
