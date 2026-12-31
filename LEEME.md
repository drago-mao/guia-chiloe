# Chiloé a tu Manera – V 1.30

Guía de Chiloé con mapa, lugares, horarios, teléfonos, valoraciones y mareas de Castro siempre al día.
Se publica sola en Netlify cada vez que se sube un cambio a la rama `main` de este repositorio.

## Perfiles
| Perfil | Cómo entra | Qué puede hacer |
|---|---|---|
| **Administrador** | Con su correo y contraseña | Editar todo desde la web: agregar, cambiar o quitar lugares (con foto y ubicación en el mapa), crear, renombrar, ordenar o eliminar secciones (Comer, Visitar…), aprobar o rechazar sugerencias, editar las mareas, ver usuarios, cambiar su perfil, darles una contraseña nueva o borrarlos |
| **Usuario registrado** | Crea su cuenta en la app | Ver todo, guardar favoritos (se sincronizan entre sus aparatos), sugerir lugares y cambiar su contraseña |
| **Visualizador** | Botón "Solo mirar, sin cuenta" | Solo mirar. Sus favoritos quedan en su teléfono |

## Regreso por otro camino (V 1.29)
- En 14 recorridos hay dos botones: **"Ida"** y **"Regreso por otro camino"**, con sus km, tiempo, ripio y lugares cercanos. "Abrir en Google Maps" sigue ese mismo camino. En Cucao y Chepu no hay otro camino que valga la pena.
- Los caminos están en `public/regresos.json` (calculados con OpenStreetMap). En la V 1.30 se comparó cada uno con Google Maps y se cambiaron Castro y Chonchi (por Rauco), Puñihuil (por Cocotué) y Lelbun (por Detico y Contuy): Google no permite girar desde la W-853 hacia la W-883 viniendo de Lelbun. Si el administrador cambia dónde termina un recorrido, su regreso deja de mostrarse hasta calcularlo de nuevo.

## Fragata portuguesa (V 1.28)
- El servidor lee cada 2 horas la lista oficial de playas con prohibición de baño (`netlify/functions/avisos-playas.mjs`, página de Salud Responde) y las fichas de playa muestran el aviso solas: rojo si está prohibida, amarillo si no figura pero hay prohibición en otras playas de Chiloé.
- Si la página cambia de forma o los números no cuadran, se mantiene la última lista leída, con su fecha; después de 7 días sin poder leerla, no se muestra nada.
- "Playa Las Piedras" se compara con "Playa Rahue" (mismo sector).

## Feriados (V 1.25)
- `public/feriados.js` calcula solo los feriados nacionales de cualquier año (incluye los que se mueven al lunes, Semana Santa y Fiestas Patrias). Si una ley agrega un feriado nuevo, se suma ahí. No incluye elecciones ni feriados regionales.
- En un feriado, los lugares que abrirían ese día dicen **"Feriado: confirma si abre"** en vez de "Abierto". Hay un aviso en la portada (desde el día antes), en las listas y en la ficha, y el horario semanal marca el día.
- No cambia en los lugares de 24 horas ni en urgencias y policía.

## Google Maps (V 1.24)
- Al pegar un enlace de Google Maps se completan la ubicación, el nombre, el **pueblo** (según límites de comuna) y la **sección y el tipo** (según el nombre: "Museo…" → Visitar). Nunca cambia lo que se eligió a mano. Reglas en `public/pueblos.js`.
- Cada ficha tiene **"Ver en Google Maps"**: usa el enlace guardado del lugar o, si no tiene, busca por nombre y pueblo.
- El teléfono, el horario y la nota no se copian de Google: su servicio es de pago y no permite guardar esos datos.
- Si el enlace trae varios lugares (los que se miraron antes), se usa el que está abierto.
- Para sumar lugares desde el código: agregar un grupo con otro `id` en `netlify/functions/lugares-nuevos.mjs`. Se carga una sola vez.

## Elegir en el mapa (V 1.23)
- Al agregar un lugar o evento, el mapa para elegir el punto parte en **lo que se está mirando** en el mapa principal, con el mismo acercamiento. Si ya tenía punto, parte ahí.
- Usa el mismo mapa de calles que la pantalla principal.

## Fiestas costumbristas 2027 (V 1.22)
- `netlify/functions/fiestas-2027.mjs` tiene las fiestas de enero a marzo de 2027 de Ancud, Castro, Puqueldón, Quinchao y Curaco de Vélez, tomadas de los calendarios municipales publicados en fiestascostumbristas.cl (31-12-2026).
- Se agregan a los eventos **una sola vez**, la primera vez que alguien abre la guía. Después se editan o borran como cualquier evento y no vuelven a aparecer.
- Si un evento ya estaba (misma comuna, mismo día y nombre o lugar parecido) no se repite: solo se completa la hora y la ubicación si estaban vacías.
- Las ubicaciones son aproximadas al sector (OpenStreetMap). Quedan sin punto en el mapa las que no tienen lugar publicado.
- No se incluyó: Festival Costumbrista Estero Chacao (el municipio publica dos fechas: 23–24 de enero y 13–14 de febrero) ni las actividades deportivas o recreativas.
- Para otro año: crear un archivo igual con otro nombre de `CARGA` y cambiarlo al final de `api.mjs`.

## Diseño Costa (V 1.21)
- **Mapa grande, como Google Maps:** buscador arriba, botones redondos al costado (Mareas, Pueblos, Mi ubicación; el administrador también tiene Agregar), **menú deslizable** abajo con tres alturas y **secciones fijas** en una barra transparente: Comer, Visitar, Comprar, Servicios, Rutas y Eventos.
- Si hay más de 4 secciones, la barra muestra las 3 primeras y el resto queda en **"Más"**.
- **Portada:** lo que está abierto ahora, próximos eventos, la marea y las rutas. Se vuelve a ella tocando el logo.
- **Abierto / Cerrado** se calcula con el horario escrito en la ficha (formato `L–V 10:00–18:00 · S 10:00–14:00`, hora de Chile). Si el texto no tiene ese formato, se muestra tal cual y no se calcula. En hospitales y policía nunca dice "Cerrado": muestra el número de emergencia.
- **Filtros** sin deslizar hacia el lado: Pueblo, Tipo y Abierto. La tabla se abre con el botón junto a la X.
- **Buscador** de toda la guía: lugares, pueblos, eventos y recorridos.
- Las fichas de lugares, eventos, recorridos y mareas se abren en el menú, con el mapa a la vista. **Compartir** da un enlace que abre la guía justo en ese lugar, evento o recorrido.
- **Logo:** tres palafitos. La versión está en el menú y en la entrada. "Guardados" está en el menú.
- **Dibujos** (`public/arte.js`) mientras un lugar no tiene foto; al subir la foto, se reemplazan solos.
- **Mapa con calles** (`public/mapa.js`): vectores de OpenFreeMap (gratis, sin clave) con los colores de la guía, dibujados con MapLibre dentro de Leaflet. Si el teléfono no puede o no carga, usa el mapa clásico de OpenStreetMap; y si tampoco, solo la costa.
- **Enlaces de Google Maps:** al agregar un lugar o evento se puede pegar el enlace corto de "Compartir" (maps.app.goo.gl). El servidor lo abre (`POST /api/enlace-mapa`, con sesión iniciada, solo direcciones de Google) y pone la ubicación y, si falta, el nombre.

## Ruta de las Iglesias (V 1.20)
- En **Recorridos**, los que se llaman "Iglesias…" (ej. "Iglesias de Quinchao") salen juntos y primero, bajo el título **Ruta de las Iglesias**. Para sumar otro circuito basta con crear un recorrido cuyo nombre empiece con "Iglesias".
- Las 16 iglesias Patrimonio de la Humanidad son lugares de la sección **Visitar**, tipo **Iglesia**. Datos: rutaiglesiaschiloe.cl. Chelín y Caguach no están en un circuito porque se llega en lancha.
- Pueblos nuevos: **Curaco de Vélez** y **Puqueldón** (se agrupan en "Islas").

## Eventos y actividades (V 1.19)
- Botón **"Eventos"** en la barra de abajo (el número dice cuántos vienen) y menú > **"Eventos y actividades"**.
- Tres vistas: **Próximos** (agrupados por mes), **Calendario** (mes con puntos en los días con eventos; se toca un día para ver solo ese) e **Histórico** (los que ya pasaron). El pueblo se elige igual que en los lugares.
- Cada evento sale **en el mapa** con el día del mes (gris si ya pasó, amarillo si está por revisar).
- Ficha: fecha (uno o varios días), hora, lugar, entrada o precio, detalles, enlace, teléfono y foto o afiche. Botones **Cómo llegar**, **Ver en el mapa**, **Compartir por WhatsApp** y **Agregar a mi calendario** (Google o archivo .ics para iPhone y otros; horas de Chile).
- **Administrador:** "Agregar un evento" (también con el botón + del mapa estando en Eventos), editar, borrar. Al pasar la fecha el evento **no se borra**: queda en el Histórico. Desde ahí, **"Publicar de nuevo"** copia todo (con la foto) y corre las fechas al próximo año; las fechas quedan marcadas en amarillo para revisarlas. La casilla "Se repite todos los años" sirve para reconocer los anuales.
- **Usuario registrado:** "Sugerir un evento". Queda por revisar: el administrador lo ve en Panel > Sugerencias ("Eventos por revisar") y lo aprueba o rechaza.
- Servidor: `GET /api/eventos`, `POST /api/eventos` (administrador; el mismo envío repetido no crea dos), `POST /api/eventos/sugerir`, `DELETE /api/eventos/:id`, `GET /api/eventos/:id/foto`. Se guardan en Netlify Blobs (`guia-datos/eventos`, fotos en `guia-fotos/e/…`).

## Compartir la guía (V 1.18)
- Menú ⋯ > **"Compartir la guía"** (primera opción, para todos los perfiles) y, en la pantalla de entrada, **"Compartir la guía con alguien"**.
- Muestra un **código QR** (se escanea con la cámara del teléfono), el enlace con botón **Copiar**, un botón **WhatsApp** con un mensaje listo y, en teléfonos que lo permiten, **"Más opciones"** (Instagram, correo, mensajes…).
- El enlace es siempre la dirección donde está publicada la guía (hoy guia-chiloe.netlify.app); si cambia el dominio, se actualiza solo.
- El QR se genera en el teléfono con `public/vendor/qrcode.js` (qrcode-generator de Kazuhiko Arase, licencia MIT), que se carga solo al abrir esta pantalla.

## Filtros en el celular (V 1.17, reemplazado en la V 1.21)
- Debajo del título de la lista hay **una sola fila**: a la izquierda el botón del pueblo (ej. "Castro ▾") y a su lado los tipos (Restaurante, Bar, Café…).
- El botón del pueblo abre un selector con botones grandes que dicen cuántos lugares hay de esa sección en cada pueblo.
- Si hay más botones de los que caben, la orilla se ve desvanecida: eso indica que se puede deslizar. Al elegir un tipo aparece "Quitar" para borrar el filtro.
- En el celular no hay botones + y −: se acerca con dos dedos. Si los botones del mapa no caben sobre la lista, se esconden los menos usados (siguen en el menú).

## Recorridos con camino (V 1.14) y editor (V 1.16)
Botón del mapa (o menú > "Recorridos con el camino"). Son 12 salidas de un día desde Castro: eliges una y el mapa muestra el camino real, las paradas numeradas, los cruces en barco o lancha (línea punteada) y los lugares de la guía que quedan cerca del camino. Desde ahí se abre la ruta en Google Maps.
- Los datos están en `public/rutas.json` (caminos calculados con OSRM sobre OpenStreetMap, el 18-10-2026). Para cambiar textos o paradas se edita ese archivo y se corre `npm test`, que revisa que los tramos estén pegados y las paradas dentro de Chiloé.
- Tiempos y distancias son aproximados en auto, sin paradas ni esperas. El tramo de lancha a Isla Mechuque es una línea recta de referencia.
- **Editor (solo administrador):** en la pantalla de Recorridos aparece "Crear un recorrido"; dentro de cada recorrido, "Editar este recorrido". Se cambia el nombre, la descripción, las paradas (lugar de la guía o punto elegido en el mapa), su orden, y se puede borrar. Al guardar, el camino se calcula solo (OSRM, desde el navegador del administrador): si una parada queda en otra isla sin barco, ese tramo se dibuja como línea recta. Si solo se cambian textos, no se recalcula. Lo guardado vive en el servidor (`GET/PUT/DELETE /api/rutas`); "Volver a los recorridos originales" borra los cambios y vuelve a `public/rutas.json`.

## Primera vez: crear al administrador
1. Abre la guía en internet.
2. Toca **"Primera vez: configurar al administrador"** (aparece solo mientras no exista administrador).
3. Escribe el código de instalación (te lo entrega quien armó la guía), tu nombre, correo y contraseña.

El código solo sirve una vez. Después, el botón desaparece.

## Cómo está hecha
- `public/index.html`: la app (mapa Leaflet + OpenStreetMap).
- `netlify/functions/api.mjs`: servidor (cuentas, lugares, fotos, sugerencias, mareas, recorridos). Guarda los datos en Netlify Blobs.
- `netlify/functions/seed.mjs`: los 65 lugares y las mareas iniciales (se cargan solo la primera vez).
- `netlify/functions/mareas-calc.mjs`: calcula las mareas de Castro para cualquier fecha (ver "Mareas siempre al día").
- `tools/calibrar-mareas.mjs`: repite la calibración de las mareas si algún día hay una tabla de Castro más larga o más confiable.
- `public/rutas.json`: los recorridos (caminos y paradas).
- `tests/`: pruebas automáticas (`npm test`).

## Mareas siempre al día
Las mareas de Castro **no hay que cargarlas**: el servidor las calcula cada vez que alguien abre la pantalla, desde ayer hasta 30 días después de hoy (hora de Chile, con cambio de horario incluido). No dependen de ningún sitio externo ni de claves.

- **Cómo se calculan:** constantes armónicas de la estación Puerto Montt (la más cercana con datos abiertos; TICON-4, licencia CC BY 4.0, vía la base abierta `@neaps/tide-database`), corregidas para Castro con 5 números calibrados con 10 días de mareas de Castro del modelo FES2022 (tidesatlas.com, 18-10-2026).
- **Qué tan exactas son:** contra esos 10 días el error típico es de ~7 minutos y ~6 cm (máximo 19 min y 14 cm); calibrando con una parte de los días y probando con la otra, 5–9 min y 5–7 cm. La app avisa que pueden diferir hasta unos 30 minutos y 20 cm de la tabla oficial del SHOA. Solo son predicciones astronómicas: no incluyen viento ni lluvia, y no sirven para navegar.
- **Corrección a mano:** el administrador puede cambiar cualquier día desde Panel > Mareas. Lo que escriba reemplaza el cálculo de esos días y el resto sigue calculándose solo.
- **Mejorarlas:** con una tabla de Castro más larga (idealmente de un año, por ejemplo la oficial del SHOA) se corre `node tools/calibrar-mareas.mjs tabla.json` y se pegan los 5 números nuevos en `CALIB`.

## Secciones editables
El administrador maneja las secciones desde **Menú > Panel de administración > Secciones**: agregar (nombre, ícono y color), editar, subir o bajar para cambiar el orden y eliminar. Puede haber hasta 12. Al eliminar una sección con lugares (o con sugerencias pendientes) hay que elegir a qué sección pasan, así nunca se pierde nada. "Guardados" es especial: siempre va al final y no se edita. Se guardan en Netlify Blobs; mientras no se cambie nada, quedan las 4 de partida.

## Cosas a saber
- No hay correo de "olvidé mi contraseña": el administrador crea una contraseña temporal desde Panel > Usuarios.
- Los enlaces cortos de Google Maps (maps.app.goo.gl) no traen la ubicación; usa "Elegir en el mapa".
- Las cuentas antiguas que estaban guardadas en cada teléfono (V 1.6) ya no sirven: hay que crear la cuenta de nuevo.
