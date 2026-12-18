# Adrián Martín · Portfolio

Sitio estático en inglés. No necesita instalar paquetes ni compilar. Desde la raíz del proyecto, con Python 3.9 o posterior, ejecuta `python scripts/preview.py` y abre [la portada local](http://127.0.0.1:8765/AdrianMartinsPortfolio/). El servidor solo escucha en este equipo. Para detenerlo usa Ctrl+C en la terminal que lo ejecuta.

## Mapa de trabajos

| Contenido de origen | Destino actual |
| --- | --- |
| Inicio y catálogo | `index.html#work` y `index.html#more`. `portfolio.html` apunta a los destacados. |
| CN Cornellà en UX_Screen | `cornella.html` compara las versiones 1.0 y 2.0 y explica la evolución hacia SwimHub. |
| Vitto en UX_Screen | `vitto.html` incluye el recorrido de Frutamanía, las pruebas y capítulos de la memoria. |
| Talkative Adventure, CN Cornellà Web y portfolio anterior | `UX_Screen.html#talkative`, `#club` y `#portfolio`. |
| Comunicación, cartelería y equipaciones del club | `CMProjects.html`. La pieza de vídeo enlaza con `Edits.html`. |
| Edición, foto y vídeo | `Edits.html`, antes una página de relleno. Se conserva el enlace a YouTube. |
| Retransmisiones y trofeos | `StreamProjects.html`. Los dos GLB se cargan bajo demanda y se pueden descargar. |
| Guardians of the Galaxy, Imperial Fall y VR Tower Defense | `GroupProjects.html#guardians`, `#imperial` y `#vr`. Los enlaces de VR repetían los de Imperial Fall y se han dejado solo en su ficha correcta. |
| Biografía y formulario | `about.html` y `contact.html`. |
| Servicios y blog | Las páginas de plantilla redirigen a `index.html#more`. No había artículos originales. |

## Mantenimiento

- **Nuevo CV**. Guarda el PDF actualizado en `images/work/adrian-martin-cv-en.pdf`. En `about.html`, sustituye el comentario `<!-- CV: add the updated English PDF link here. -->` por `<p><a href="images/work/adrian-martin-cv-en.pdf">Download my CV (English PDF)</a></p>`. Verifica el enlace local y conserva los dos archivos antiguos sin enlazar.
- **Caso del máster**. Duplica `vitto.html` con un nombre de archivo corto, actualiza título, descripción, imágenes, texto, navegación y enlace siguiente. Duplica un enlace completo `a.feature` dentro de `#work` en `index.html`. Usa un título, una frase, una composición con imágenes reales y la misma acción. El CSS alterna las filas por posición. Si queda fuera de la primera pantalla, usa `loading="lazy"`. Para una entrada secundaria basta con un `li` en `.archive`.
- **Galerías**. Cada enlace `data-zoom` abre su imagen grande incluso sin JavaScript. La miniatura necesita texto alternativo, ancho y alto. Mantén las rutas relativas y respeta las mayúsculas.
- **Contacto**. `js/contact.js` usa la API de EmailJS con los identificadores públicos existentes y los campos `name`, `email` y `message`. El formulario está conectado al servicio real incluso en local. Las comprobaciones de envío se hicieron interceptando las peticiones en el navegador. No guardes claves privadas en el sitio.
- **Dependencias**. Inter variable está en `fonts/`. El visor local de Google, versión 4.4.0, se importa solo al pulsar «View in 3D». Las licencias acompañan a los archivos.

## Material y privacidad

Las imágenes optimizadas están en `images/work/`. La portada de Cornellà utiliza recortes de `Team Screens.png`, `Calendar.png` y `Edits.png`. La de Vitto procede de `Main Screens.png`. Se conservan los originales.

La memoria enlazada contiene 46 páginas del original en español con su numeración intacta (1, 5–6, 74–97, 99–100 y 106–122). Se excluyeron los perfiles con información personal y los enlaces a prototipos o formularios. Para mostrar la memoria completa hace falta una versión revisada sin datos identificativos. En la vista profesional solo se presentan las pantallas de seguimiento sin cabeceras de pacientes. Se evitaron también las fotografías identificables de menores, las listas nominales y las piezas de escuela y presentación del club que requieren una versión apta para publicación.

La vista previa limita el acceso a los archivos del sitio. `_config.yml` excluye los originales gráficos y los PDF antiguos del proceso de Jekyll. Estas exclusiones no ocultan los archivos del historial de Git ni de un repositorio público. Antes de publicar, comprueba los permisos y el contenido del directorio generado, especialmente si se usa un sistema distinto de Jekyll.

## Revisión local

Las capturas de la primera pantalla están en `previews/black-champagne/` y quedan fuera de Git. Se revisó Chrome con anchos de 320, 390, 768, 840, 1024, 1280 y 1440 px, ampliación CSS al 200 %, teclado, movimiento reducido, galerías, vídeo y modelos 3D. Las pruebas automáticas de accesibilidad complementan la revisión visual. Quedan pendientes los dispositivos físicos, Safari, Firefox, la validación del perfil de LinkedIn y la entrega real de correo.
