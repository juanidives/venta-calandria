# Casa en venta · Calle Calandria al 700

Página de venta por dueño directo de una casa en el barrio La Liguria, Resistencia (Chaco).

**Sitio:** https://juanidives.github.io/venta-calandria/

## Qué tiene la página

- Hero con la fachada, título que entra palabra por palabra, parallax y una barra de vidrio dorado con los datos principales.
- Selector de ambientes con fundido entre fotos y datos de cada lugar.
- Croquis con números: al tocar uno se ve la foto de ese ambiente.
- Tira de fotos en movimiento y visor a pantalla completa (flechas, teclado y deslizar).
- Pasos para comprar, el barrio, preguntas frecuentes y un cierre con llamado a la acción.
- Cajita de WhatsApp: el visitante elige para qué busca la casa y cómo pensaría pagar, y se abre WhatsApp con el mensaje armado.
- Se adapta a celular, tablet y computadora.

## Cómo está hecha

- HTML, CSS y JavaScript sin frameworks ni proceso de compilación.
- Animaciones con [GSAP](https://gsap.com/) y ScrollTrigger, copiados en `js/vendor/`.
- Tipografías Playfair Display y DM Sans de Google Fonts.
- Sin backend, sin formularios que guarden datos, sin cookies ni analíticas.
- Política de seguridad de contenido (CSP) y de referrer en el `index.html`.

```
index.html        estructura de la página
contenido.js      todos los textos, datos y fotos (lo único que se edita)
css/estilos.css   diseño
js/app.js         armado de la página e interacciones
js/vendor/        GSAP y ScrollTrigger
img/              fotos y croquis
```

## Cómo editar

Todo el contenido está en `contenido.js`, ordenado por sección:

- Lo que va entre corchetes `[ASÍ]` es un dato pendiente y en la página se ve resaltado.
- Lo que va entre llaves `{asi}` toma el valor de "DATOS GENERALES": precio, entrega, metros y servicios se escriben una sola vez.
- Las fotos nuevas van en `img/` y se nombran en `contenido.js`. Un ambiente sin foto no aparece en el selector.

## Cómo verla y publicarla

- **En la computadora:** doble clic en `index.html`.
- **Como celular:** en Chrome, F12 y después Ctrl + Shift + M.
- **Publicar cambios:**

```
git add .
git commit -m "Descripción del cambio"
git push
```

GitHub Pages publica desde la rama `main`, carpeta raíz. Los cambios se ven en uno o dos minutos.
