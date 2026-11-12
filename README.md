# Consultorio Odontológico Bahiense · landing (DEMO)

Demo para mostrarle al dueño del Consultorio Odontológico Bahiense (C.O.B., Ingeniero Luiggi 57, Bahía Blanca) como propuesta. El código está en `sitios/odontologia-bahiense`. Pensada para la gente que entra desde los anuncios de Google en el celular: la portada responde qué es y tiene el botón "Sacá tu turno" a la vista sin bajar.

- **No aparece en Google**: `<meta name="robots" content="noindex,nofollow">`, `robots.txt` con `Disallow: /` y el encabezado `X-Robots-Tag` en `vercel.json` y `_headers`.
- **WhatsApp de verdad** (`modoMuestra: false` en `config.js`, desde el 28/10/2026): el formulario de turnos abre WhatsApp al 291 402-7590 con el mensaje armado, y el botón flotante y los demás links de WhatsApp abren el chat. Con `modoMuestra: true` (o `?muestra` al final de la dirección) solo muestran cómo llegaría el mensaje.
- **Liviana**: al abrir en el celular baja unos 230 KB (letra, logo, foto de portada, CSS y JS). Las demás fotos se bajan al llegar a ellas. Fotos en webp con varios tamaños; la letra (Niramit, la de su web) va en el sitio, sin Google Fonts.

## Cómo se ve

Doble clic en `sitios/odontologia-bahiense/index.html` alcanza. El mapa necesita internet. Capturas en `referencias/`.

## De dónde salió cada cosa

Todo de su web actual, **odontologiabahiense.com** (WordPress con Kubio), bajado el 28/10/2026:

- **Logo**: `logo-5.png` (1500 × 469), pasado a webp sin tocarlo (`img/logo-cob-600.webp` y `-1200`). El ícono de la pestaña es el diente del mismo logo sobre su azul marino.
- **Colores**: azul marino `#021E46` (sacado de los píxeles del logo), celeste `#36C4E9` y azul `#076B9C` (los de su web). El naranja de los íconos de su web es el de la plantilla de Kubio, no de ellos: no se usó.
- **Letra**: Niramit (la de los títulos de su web).
- **Textos y tratamientos**: los de su web, más cortos. Ortopedia y Ortodoncia van juntas en un solo tratamiento, explicadas por separado. Implantes tiene un desplegable con los tipos y las consideraciones de su página "Implantes".
- **Fotos de los consultorios**: `galeria4`, `galeria8` y `galeria6` (uno por consultorio; `galeria5` es el mismo consultorio que `galeria8` con otro ángulo y se usa en "Cuidado y prevención"). La sala de espera (`galeria2`) también es de ellos.
- **Escáner intraoral**: las 3 capturas que usa su web (son del video del fabricante, Carestream CS 3600).
- **Fotos de tratamientos** (ortodoncia, estética, implantes): las de su web. **Son de banco de imágenes**, no pacientes suyos.
- **Testimonios**: los dos que había en su web (Silvana Gutiérrez y Mónica Figueroa), tal cual, con sus fotos, en tarjetas con 5 estrellas y "Ver más" si el texto pasa de 4 líneas. En el celu se deslizan de costado. Se sacó el que decía solo "S". Abajo, "Ver más opiniones en Google" abre su ficha de Google Maps.
- **Google**: 4,3 de 5 con 39 opiniones (su ficha de Google Maps al 28/10/2026). Se actualiza a mano en `config.js` → `google`.

## La dirección: Luiggi, no Luigi

Su web dice "Ingeniero Luigi 57", pero la calle es **Ingeniero Luiggi** (por el ingeniero Luis Luiggi). Así figura en Google Maps (ficha "Consultorio Odontológico Bahiense, Ing. Luiggi 57"), en OpenStreetMap (el 57 está cargado) y en Doctoralia. La demo usa "Luiggi" en todos lados y el pin del mapa es el de su ficha de Google (-38.7264552, -62.2580672), frente a la plaza Almirante Brown. "Cómo llegar" abre Google Maps con ese punto.

## Qué cambiar en `config.js`

Todo lo que se cambia sin tocar el diseño está ahí: contacto, WhatsApp, Google, fotos, tratamientos, escáner, testimonios, equipo, opciones del turno y **todos los textos** (`textos`). Lo marcado `A CONFIRMAR` hay que preguntarlo.

- **Mensaje de WhatsApp**: `turnos.mensaje` (con `{nombre}`, `{tratamiento}`, `{dia}`, `{horario}`). Días y horarios para elegir: `turnos.dias` y `turnos.horarios`.
- **Equipo**: en `equipo`, cada uno con `nombre`, `especialidad` y `foto` (`{ src: "img/equipo-x.webp", w, h }`). Sin foto se ve el diente del logo sobre un color y "Foto a confirmar".
- **Fotos**: van en `img/` en webp (1400 px la portada, 1200 las demás como máximo). `pos` y `posMovil` mueven el encuadre (ej. `"50% 70%"` baja el foco).
- **Horario**: `contacto.horario`. Vacío no se muestra.

## Pendiente (A CONFIRMAR)

1. **Equipo**: nombres, especialidades y fotos. En su web solo aparece "la Dra. Martina" (en un testimonio). En Google Maps hay otra ficha a nombre de **"Dra Martina Arguelles" y "Dr. Emiliano Reyes"**: preguntar si son ellos y quién más atiende. Hoy hay 4 lugares (Dra. Martina · Ortodoncia, y tres "Nombre a confirmar": Implantología, Odontopediatría, General y estética).
2. **Días y horarios de atención**. No están en su web. Google decía "cierra a las 7 p.m." un miércoles. ¿Atienden sábados? (Cambia `turnos.dias`.)
3. **Fotos de los tratamientos**: las de su web son de banco de imágenes. Si tienen fotos propias (casos, aparatos, el escáner en su consultorio), mejor.
4. **Fotos del equipo** en buena calidad, y si se puede, el escáner en uso en su consultorio (las de ahora son del fabricante).
5. **Su web dice "Luigi"**: avisarles (en la web, en Google y donde lo tengan escrito).
6. **"Más de 20 años"** y **"tres consultorios"** salen de su web: confirmar que siguen así.

## Publicada en Cloudflare: https://odontologiaprueba.costanzovalentino09.workers.dev

Worker `odontologiaprueba` (Cloudflare Workers, como las otras webs), conectado al repo `valenncost/cono`: se publica sola con cada push a `main`. El `name` de `wrangler.jsonc` tiene que ser igual al del Worker. Los encabezados (no indexar y caché) salen de `_headers`. En Vercel no: el plan gratis se llena porque cada push publica todos los proyectos conectados a `cono`.

## Archivos

- `index.html`: la estructura (con los textos de la portada para que se vea al instante).
- `config.js`: datos y textos (lo único que hace falta tocar).
- `css/estilos.css`: colores, letra y diseño. La forma de la placa del logo (esquinas redondeadas arriba a la izquierda y abajo a la derecha) se repite en fotos, botones y el cupón del turno.
- `js/app.js`: arma la página con los datos, la foto de cada grupo de tratamientos, las pestañas del escáner, el formulario de turnos (arma el mensaje en vivo y abre WhatsApp) y el modo muestra (apagado).
- `img/`: logo, ícono y fotos (webp). El diente del logo de las fichas del equipo va adentro del CSS. `fonts/`: Niramit 400 y 600.
- `vercel.json`, `wrangler.jsonc`, `_headers`, `robots.txt`: publicación y noindex.
