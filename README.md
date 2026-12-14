# ¿Y si tu futuro está en la información?

Cuestionario web de orientación vocacional sobre Bibliotecología y Ciencia de la Información.
HTML, CSS y JavaScript sin dependencias, sin registro y sin recopilación de datos.

## Probarlo
Descomprime el ZIP y abre `index.html`. Para probar la versión completa (logo en la tarjeta incluido):
`python3 -m http.server` dentro de la carpeta y visita `http://localhost:8000`.

## Archivos
| Archivo | Contenido |
|---|---|
| `index.html` | Pantallas, textos fijos y listado de universidades |
| `styles.css` | Colores (al inicio), tipografías y diseño adaptable |
| `script.js` | PARTE 1: contenido editable. PARTE 2: lógica |
| `images/` | Ilustraciones SVG originales, logo de reemplazo, ícono y vista previa |
| `fonts/` | Bricolage Grotesque y Atkinson Hyperlegible (licencia SIL OFL, ver `LICENCIAS.txt`) |

## Cómo modificar
- **Preguntas:** lista `PREGUNTAS` en `script.js`. Cada alternativa es `["letra", "texto"]`, con C, O, S, T, L o G.
  Hoy cada pregunta tiene 4 dimensiones distintas y cada dimensión aparece 16 veces. Mantén ese equilibrio.
- **Resultados:** `DIMENSIONES` (textos, actividades, colores) y `AREAS`.
- **Dimensiones:** puedes cambiar nombres y textos. Agregar o quitar una exige además ajustar el radar y la estantería
  de la tarjeta, diseñados para seis (`dibujarRadar` y `crearTarjeta`).
- **Logo:** copia el oficial en `images/` y cambia `CONFIG.logo` en `script.js` y las rutas `images/logo-cbc.svg` de `index.html`
  (o reemplaza ese archivo conservando el nombre).
- **Imágenes:** reemplaza los archivos de `images/` conservando el nombre, o cambia la ruta en `index.html`.
  Si usas fotografías de personas, cuenta con autorización (y la de sus apoderados si son menores).
- **Frase de la tarjeta, dirección pública y aviso de admisión:** objeto `CONFIG`.

## Cómo se calcula el resultado
En cada pregunta se elige 1 de 4 alternativas y se cuenta cuántas veces se eligió cada dimensión (cada una se ofrece
16 veces). El largo de las barras es relativo a la más elegida. Se destacan la más elegida y las que quedan a una
elección de ella; si son cuatro o más, se muestra un resultado de intereses amplios.

Es una medida **relativa**: compara los intereses de una persona entre sí. No indica cuánto le gusta cada cosa en
términos absolutos, ni sirve para comparar personas. No es un instrumento validado.

## Publicar en GitHub Pages
1. Crea una cuenta en github.com y un repositorio **público**, por ejemplo `orientacion`.
2. En el repositorio: **Add file › Upload files**. Arrastra el *contenido* de la carpeta (`index.html` debe quedar en la raíz),
   incluidas `images/` y `fonts/`. Confirma con **Commit changes**.
3. Ve a **Settings › Pages**. En *Source* elige **Deploy from a branch**, rama `main`, carpeta `/ (root)` y guarda.
4. En unos minutos estará en `https://TU-USUARIO.github.io/orientacion/`.
5. Con esa dirección, edita `index.html` (etiquetas `og:url` y `og:image`) y, si quieres, `CONFIG.urlPublica`.
   Así WhatsApp y Facebook muestran la imagen de vista previa.

## Integrar en la web del Colegio de Bibliotecarios de Chile
El sitio bibliotecarios.cl funciona con WordPress. Opciones:

**A. Enlace o banner (la más simple y la mejor en celulares).** Agrega al menú o a la portada un enlace a la dirección publicada.

**B. Incrustado en una página.** Crea la página «Orientación vocacional» y pega esto en un módulo de Código (Divi)
o en un bloque «HTML personalizado»:

```html
<iframe id="orientacion" src="https://TU-USUARIO.github.io/orientacion/"
  title="Cuestionario de orientación vocacional"
  style="width:100%;height:900px;border:0" allow="clipboard-write; web-share"></iframe>
<script>
addEventListener("message", function (e) {
  var f = document.getElementById("orientacion");
  if (e.source !== f.contentWindow) return;
  if (e.data.tipo === "orientacion-altura") f.style.height = e.data.alto + "px";
  if (e.data.tipo === "orientacion-inicio") f.scrollIntoView();
});
</script>
```
WordPress puede borrar el `<script>` si el usuario no es administrador. Define `CONFIG.urlPublica` con la dirección de la
página del CBC para que lo compartido apunte allí.

**C. En el propio servidor.** Quien administre el hosting sube la carpeta a `public_html/orientacion/` (cPanel o FTP).
Quedará en `https://bibliotecarios.cl/orientacion/`.

## Antes de difundir
- [ ] Autorización del CBC para usar su nombre y logotipo; reemplazar el logo provisorio.
- [ ] Ajustar los colores de `styles.css` (y de la tarjeta, en `script.js`) al manual de marca. Los actuales son una propuesta.
- [ ] Revisión de preguntas y textos por bibliotecólogos/as, y una prueba con estudiantes.
- [ ] Confirmar la oferta vigente de carreras. UTEM y Playa Ancha se revisaron para Admisión 2027;
      Alberto Hurtado y UNIACC provienen del listado del CBC y **no** se verificó su admisión vigente.
- [ ] Probar en teléfonos reales «Compartir tarjeta» hacia Instagram, WhatsApp y Facebook.

## Sobre compartir
Las redes no permiten publicar una imagen en Instagram desde una web. En celulares compatibles, «Compartir tarjeta»
abre el menú del sistema; en los demás equipos la tarjeta se descarga para subirla manualmente.
Facebook y WhatsApp comparten enlace y texto.
