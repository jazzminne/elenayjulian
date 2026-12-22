// ============================================================
//  BODA · White Swan
//  Todo lo personalizable está aquí. El diseño no se toca.
//  (Nombres, fecha y lugares son DATOS DE EJEMPLO.)
// ============================================================
window.EVENTO = {
  id: "white-swan",                     // igual que el nombre de la carpeta
  novios: ["Elena", "Julián"],          // [novia, novio]

  // Fecha con zona horaria (Tepic, Nayarit: -07:00). De aquí sale la cuenta regresiva.
  inicio: "2027-10-16T17:00:00-07:00",
  fin: "2027-10-17T01:00:00-07:00",
  fechaTexto: "Sábado 16 de octubre de 2027",
  horaTexto: "5:00 PM",
  confirmarAntesDe: "15 de septiembre",

  puertas: "Detrás de estas puertas comienza nuestra historia",   // frase sobre las puertas
  apertura: "Una historia de amor que merece ser celebrada",
  mensaje: "Con la alegría de compartir este momento, te invitamos a celebrar nuestra boda.",

  ceremonia: "Capilla de San Gabriel",
  recepcion: "Hacienda Los Cisnes",
  direccion: "Av. Insurgentes 1200, Centro, Tepic, Nayarit",
  lugar: { nombre: "Hacienda Los Cisnes" },   // lo usan el panel y el mensaje final
  mapa: "",                             // link de Google Maps; vacío = busca la dirección de arriba

  // Para quitar cualquiera de estas secciones, borra su bloque.
  historia: {
    texto: "Nos conocimos en la boda de unos amigos y no paramos de platicar en toda la noche. Años después nos toca a nosotros abrir las puertas, y queremos cruzarlas rodeados de las personas que nos han visto crecer juntos.",
    foto: "photo-1748628727234-90a141445150",
  },

  familia: [
    { titulo: "Padres de la novia", nombres: ["Laura Méndez", "Roberto Salas"] },
    { titulo: "Padres del novio", nombres: ["Patricia Ortega", "Julián Robles"] },
    { titulo: "Padrinos", nombres: ["Mónica Salas", "Ernesto Vidal"] },
  ],

  programa: [
    { hora: "5:00 PM", titulo: "Ceremonia", texto: "En la Capilla de San Gabriel" },
    { hora: "6:30 PM", titulo: "Cóctel de bienvenida", texto: "En los jardines de la hacienda" },
    { hora: "8:00 PM", titulo: "Cena", texto: "En el salón principal" },
    { hora: "9:30 PM", titulo: "Primer baile", texto: "Y después, la pista es de todos" },
  ],

  vestimenta: {
    tipo: "Formal",
    texto: "Vestido largo y traje. Te sugerimos estos tonos suaves; el blanco y el marfil los reservamos para la novia.",
    colores: ["#dcc49a", "#a9b494", "#d9b3a6", "#a9b7c6", "#8d7f9b"],
  },

  // Fotos: de Unsplash (ejemplo) o archivos propios, p. ej. "fotos/1.jpg"
  galeria: ["photo-1726766406089-0308c800b6b2", "photo-1741377772412-b1bbbcb58896", "photo-1739312023925-19eca8ca00aa"],

  regalos: {
    texto: "Tu presencia es nuestro mejor regalo. Si además deseas tener un detalle con nosotros, aquí te dejamos algunas opciones.",
    mesas: [
      // Número de ejemplo: cámbialo por el número de evento real de Liverpool
      { tienda: "Liverpool", numero: "51234567", url: "https://mesaderegalos.liverpool.com.mx/milistaderegalo/51234567" },
    ],
    sobres: "El día de la boda también habrá lluvia de sobres en la recepción.",
  },

  // Preguntas extra en la confirmación
  bebidas: ["Vino tinto", "Vino blanco", "Champaña", "Tequila", "Mezcal", "Sin alcohol"],

  despedida: "Gracias por ser parte de nuestra historia. Nos hará muy felices verte ese día.",

  // Sin link personal, ¿cuántos acompañantes puede poner alguien?
  maxAcompanantesGeneral: 3,
  // Dirección del guardado de respuestas (ver CONECTAR-GOOGLE-SHEETS.md).
  // Vacío = demostración: se guardan solo en este navegador.
  rsvpEndpoint: "",

  // INVITADOS · su link: .../white-swan/?i=CODIGO
  invitados: [
    { codigo: "f8p3", nombre: "Familia Pérez", lugares: 4, telefono: "" },
    { codigo: "t2r6", nombre: "Tía Rosa",      lugares: 1, telefono: "" },
    { codigo: "k9m4", nombre: "Carlos y Ana",  lugares: 2, telefono: "" },
    { codigo: "s3v7", nombre: "Sofía Ramírez", lugares: 2, telefono: "" },
  ],
};
