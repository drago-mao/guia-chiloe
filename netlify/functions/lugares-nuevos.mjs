// Lugares que se agregan a la guía desde el código (V 1.24). Cada grupo se carga UNA sola vez;
// después se editan o borran desde la app como cualquier otro lugar. Si ya hay uno con el mismo nombre, no se repite.
export const LUGARES_NUEVOS = [
  {
    id: 'lugares-2026-12-31',
    lista: [
      {
        // Fuentes: Instagram @cortezapanaderia (horario) y chonchiturismo.cl (dirección y teléfono), revisado el 31-12-2026.
        cat: 'comer', sub: 'Panadería', name: 'Corteza Panadería', town: 'Chonchi', lat: -42.6260049, lng: -73.7737418,
        hours: 'M–S 09:00–18:30', tel: '+56999588532', web: 'https://www.instagram.com/cortezapanaderia/',
        desc: 'Pan de masa madre y prefermentos. También es cafetería y pizzería. Dirección: Extensión Sargento Candelaria 55, Chonchi.',
        gmap: 'https://www.google.com/maps/place/Corteza+Panader%C3%ADa/@-42.6260049,-73.7737418,17z/data=!4m6!3m5!1s0x96221f1e5a823213:0x617d74b6764319cc!8m2!3d-42.6260049!4d-73.7737418!16s%2Fg%2F11tf_sfs6r'
      }
    ]
  },
  {
    // Enviados por Drago el 31-12-2026. Horarios, precios y teléfonos de fuentes públicas revisadas ese día:
    // tepuhueico.com, parquetantauco.cl, pasesparques.cl, parquemawunko.cl e Instagram @parqueelpudu.
    id: 'lugares-2026-12-31-b',
    lista: [
      {
        cat: 'visitar', sub: 'Sendero', name: 'Muelle del Tiempo', town: 'Cucao', lat: -42.7466875, lng: -74.1436875,
        hours: 'L–D 09:00–18:00', tel: '+56979777770', web: 'https://tepuhueico.com/trekking/',
        desc: 'Sendero a un muelle de madera frente a los acantilados, en la zona costa del Parque Tepuhueico. Se llega desde Cucao hacia el sur, pasando el acceso al Muelle de las Almas. El horario es el de ingreso.\nEntrada: $7.000 residentes en Chile, $3.500 menores de 12 años; vehículo $6.000 aparte.',
        gmap: 'https://maps.app.goo.gl/UNE4uXsbbipQxT558'
      },
      {
        cat: 'visitar', sub: 'Playa', name: 'Playa Las Piedras', town: 'Cucao', lat: -42.6587198, lng: -74.1173349,
        hours: '', tel: '', web: '',
        desc: 'Playa de piedras redondas y olas fuertes, para caminar y mirar el mar.\nAviso del 30-12-2026: en Cucao y Rahue está prohibido bañarse por fragata portuguesa. No toques las que veas en la orilla y revisa saludresponde.minsal.cl/fragata-portuguesa antes de ir.',
        gmap: 'https://maps.app.goo.gl/qkSH2uoxBWekBA9G7'
      },
      {
        cat: 'visitar', sub: 'Parque', name: 'Parque Nacional Chiloé (entrada Cucao)', town: 'Cucao', lat: -42.6250699, lng: -74.1082552,
        hours: 'L–D 09:00–18:30', tel: '', web: 'https://www.pasesparques.cl/es/chiloe-373/parque-nacional-chiloe-3406',
        desc: 'Sector Chanquín: senderos cortos El Tepual y Dunas. Horario de enero y febrero, con último ingreso a las 17:30; el resto del año cierra antes.\nLa entrada se compra en pasesparques.cl. Lleva tu carnet.',
        gmap: 'https://maps.app.goo.gl/5ZDDpbHanNBpcqo97'
      },
      {
        cat: 'visitar', sub: 'Parque', name: 'Parque Tantauco (acceso norte)', town: 'Quellón', lat: -43.1138201, lng: -73.9480244,
        hours: 'Ingreso desde las 09:00. A Chaiguata por el día, hasta las 17:00', tel: '+56652530741', web: 'https://parquetantauco.cl/',
        desc: 'Parque con lagos, bosque y senderos de todos los niveles. Desde la Ruta 5, 14 km al norte de Quellón, son 18 km de ripio hasta la portería Yaldad y 20 km más hasta Chaiguata. Mejor en vehículo alto.\nEntrada: Yaldad $4.000; Chaiguata $5.000 (incluye Yaldad); menores de 12 y tercera edad $1.000. Senderos largos y alojamiento, con reserva.',
        gmap: 'https://maps.app.goo.gl/7Ugbk2YKTSPTouJ16'
      },
      {
        cat: 'visitar', sub: 'Parque', name: 'Parque El Pudú', town: 'Quellón', lat: -42.9014885, lng: -73.6451842,
        hours: 'L–D 10:00–21:00', tel: '+56991398949', web: 'https://www.instagram.com/parqueelpudu/',
        desc: 'Unas 20 hectáreas de bosque nativo con más de 7 km de senderos, miradores y esculturas al aire libre. Bueno para ir con niños.\nEntrada: $5.000 adultos, $3.000 niños.',
        gmap: 'https://maps.app.goo.gl/9n9eG4YVDUwNN6Mm7'
      },
      {
        cat: 'visitar', sub: 'Parque', name: 'Parque Mawünko', town: 'Ancud', lat: -41.9339595, lng: -73.9072743,
        hours: 'Cambia según la semana: confirma por WhatsApp', tel: '+56936661015', web: 'https://www.parquemawunko.cl/',
        desc: 'Bosque, cascadas y miradores en Lajas Blancas. Hay dos recorridos: "Unión de las Aguas", de 4,5 km y unas 5 horas, con guía y solo con reserva; y "Las Vertientes", corto, sin guía ni reserva los días que abre.',
        gmap: 'https://maps.app.goo.gl/EmfJ1seFpQzWuq5D7'
      },
      {
        cat: 'visitar', sub: 'Sendero', name: 'Senderos Río Gamboa', town: 'Castro', lat: -42.4650494, lng: -73.8085469,
        hours: 'Figura cerrado temporalmente: averigua antes de ir', tel: '', web: 'https://www.facebook.com/people/Senderos-R%C3%ADo-Gamboa/100069736942806/',
        desc: 'Senderos por bosque nativo que llegan al río Gamboa, a unos 5 km de Castro (10 minutos en auto).',
        gmap: 'https://maps.app.goo.gl/gh7LeqsucxDYUZPn6'
      }
    ]
  },
  {
    // Desde la V 1.28 el aviso de fragata portuguesa sale solo, de la lista oficial (avisos-playas.mjs).
    id: 'fragata-automatica', lista: [],
    quitar: [{ name: 'Playa Las Piedras', texto: 'Aviso del 30-12-2026: en Cucao y Rahue está prohibido bañarse por fragata portuguesa. No toques las que veas en la orilla y revisa saludresponde.minsal.cl/fragata-portuguesa antes de ir.' }]
  }
];
