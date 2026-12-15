/* =====================================================================
   PLANTILLA DE CONTENIDO · Calle Calandria al 700
   ---------------------------------------------------------------------
   Todo el texto de la página sale de este archivo. Se edita acá y la
   página se actualiza sola al recargar (F5).

   Cómo completar:
   - Lo que está entre corchetes [ ASÍ ] es un dato pendiente. En la
     página se ve resaltado para que no se escape ninguno.
   - Lo que está entre llaves {asi} toma el valor de "DATOS GENERALES":
     el precio, la entrega o los m² se completan una sola vez abajo y
     aparecen solos en todas las secciones.
   - Escribí entre comillas. Si el texto lleva comillas, usá « ».
   - Las fotos van en la carpeta img/ y se nombran acá con su archivo.
   - "encuadre" mueve el recorte de la foto: "50% 50%" es el centro;
     el segundo número más alto muestra más la parte de abajo.
   ===================================================================== */

window.CASA = {

  /* ===== 0. DATOS GENERALES (se usan en varias secciones) ===== */
  general: {
    direccion: "Calle Calandria al 700",
    barrio: "La Liguria",
    ciudad: "Resistencia, Chaco",
    moneda: "USD",
    precio: "50.000",
    whatsapp: "5493624872552",
    terreno: "10 × 32 m",
    terrenoM2: "320",
    cubiertos: "100",
    dormitorios: "2",
    banos: "1",
    entrega: "al firmar la escritura",
    servicios: "Agua corriente, luz y cloaca"
  },

  /* ===== 1. HERO (primera pantalla) ===== */
  hero: {
    foto: "img/frente.jpg",
    encuadre: "50% 50%",
    lineaSuperior: [
      { titulo: "Escritura al día", detalle: "Inscripta y en orden" },
      { titulo: "Visitas con día y hora", detalle: "Se coordinan por WhatsApp" }
    ],
    etiqueta: "La Liguria — Resistencia, Chaco",
    titulo: ["Venta", "Dueño Directo."],          // cada elemento es una línea
    bajada: "Calle Calandria al 700, La Liguria. Casa con dos dormitorios, patio grande y garage cubierto, sobre un terreno de 320 m².",
    // La barra de vidrio dorado. "ir" es la sección a la que lleva al tocarla.
    barra: [
      { etiqueta: "Barrio", valor: "La Liguria", ir: "#barrio" },
      { etiqueta: "Ambientes", valor: "2 dormitorios", ir: "#ambientes" },
      { etiqueta: "Terreno", valor: "320 m²", ir: "#croquis" },
      { etiqueta: "Precio", valor: "{moneda} {precio}", ir: "#contacto" }
    ],
    boton: "Consultar por WhatsApp"
  },

  /* ===== 2. LA CASA (presentación y ficha) ===== */
  casa: {
    etiqueta: "01 — La casa",
    titulo: "Dos dormitorios, garage cubierto y un patio grande con parrilla, en La Liguria.",
    principios: ["Escritura al día", "Trato directo con los dueños", "Entrega: {entrega}"],
    foto: "img/parrilla.jpg",
    encuadre: "50% 55%",
    fotoAlt: "Parrilla de ladrillo en el patio del fondo",
    texto: "Una casa de una planta con 100 m² cubiertos entre casa, garage, porch y patio cubierto, sobre un terreno de 320 m²: living y dormitorio al frente, cocina, baño y segundo dormitorio en el medio, comedor y patio cubierto con lavadero al fondo, y un patio de unos 190 m² con parrilla.",
    // Ficha de datos. "numero" anima el valor contando desde cero.
    ficha: [
      { etiqueta: "Terreno", valor: "320", unidad: "m²", detalle: "10 × 32 m", numero: true },
      { etiqueta: "Superficie cubierta", valor: "{cubiertos}", unidad: "m²", detalle: "Casa 59 m² + garage", numero: true },
      { etiqueta: "Dormitorios", valor: "2", detalle: "Uno al frente", numero: true },
      { etiqueta: "Baño", valor: "1", detalle: "Sobre el corredor", numero: true },
      { etiqueta: "Garage", valor: "Cubierto", chico: true, detalle: "2 autos en fila" },
      { etiqueta: "Servicios", valor: "{servicios}", chico: true, detalle: "Conexiones de la casa" }
    ],
    enlace: { texto: "Ver cómo se distribuye", ir: "#croquis" }
  },

  /* ===== 3. AMBIENTES (selector con foto) =====
     Cada ambiente aparece en el selector. Uno sin "foto" no se muestra:
     cuando tengas la foto del living, completá "foto" y aparece solo. */
  ambientes: {
    etiqueta: "02 — Ambientes",
    titulo: "Recorrela, ambiente por ambiente.",
    texto: "Elegí un ambiente o tocá un número en el croquis. Las fotos son actuales.",
    boton: "Coordinar una visita",
    lista: [
      {
        id: "frente", nombre: "Frente y jardín", ubicacion: "Al frente",
        foto: "img/frente.jpg", encuadre: "50% 55%",
        alt: "Frente de la casa con jardín, galería y entrada al garage",
        texto: "Jardín al frente con reja sobre Calle Calandria. Desde el jardín se entra al living; el garage tiene su propia entrada.",
        datos: [["Ubicación", "Sobre la calle"], ["Cierre", "Reja"], ["Fondo", "3 m"]]
      },
      {
        id: "living", nombre: "Living", ubicacion: "Al frente",
        foto: "img/living.jpg", encuadre: "50% 55%",
        alt: "Living con ventana, biblioteca, escritorio y mesa",
        texto: "Living con ventana amplia, biblioteca y lugar para la mesa y un escritorio.",
        datos: [["Ubicación", "Al frente"], ["Da a", "El jardín"], ["Medidas", "3,10 × 4,15 m"]]
      },
      {
        id: "dormitorio-1", nombre: "Primer dormitorio", ubicacion: "Al frente",
        foto: "img/dormitorio-2b.jpg", encuadre: "50% 60%",
        alt: "Primer dormitorio con cucheta, cama y cajonera",
        texto: "Dormitorio al frente, con lugar para cucheta, otra cama y cajonera. Los dos dormitorios salen al pequeño corredor que lleva a la cocina y al baño.",
        datos: [["Ubicación", "Al frente"], ["Placard", "Sí"], ["Medidas", "2,70 × 3 m"]]
      },
      {
        id: "dormitorio-2", nombre: "Segundo dormitorio", ubicacion: "En el medio",
        foto: "img/dormitorio-1.jpg", encuadre: "50% 62%",
        alt: "Segundo dormitorio con cama de dos plazas y estantes",
        texto: "Dormitorio detrás del primero, con lugar para cama de dos plazas y estantes.",
        datos: [["Ubicación", "En el medio"], ["Placard", "Sí"], ["Medidas", "2,70 × 3 m"]]
      },
      {
        id: "bano", nombre: "Baño", ubicacion: "En el medio",
        foto: "img/bano.jpg", encuadre: "50% 60%",
        alt: "Baño con ducha, inodoro, bidet y lavatorio",
        texto: "Baño completo con ducha, inodoro, bidet, lavatorio y botiquín con espejo. Sale al corredor que une los dormitorios con la cocina.",
        datos: [["Ubicación", "En el medio"], ["Ducha", "Sí"], ["Piso", "Cerámico"]]
      },
      {
        id: "cocina", nombre: "Cocina", ubicacion: "En el medio",
        foto: "img/cocina.jpg", encuadre: "50% 58%",
        alt: "Cocina con mesada, bacha y campana",
        texto: "Cocina con mesada, bacha, campana y lugar para la cocina. Queda pegada al comedor.",
        datos: [["Mesada", "Con bacha"], ["Junto a", "Comedor"], ["Medidas", "2 × 3 m"]]
      },
      {
        id: "comedor", nombre: "Comedor", ubicacion: "Al fondo",
        foto: "", encuadre: "50% 55%",               // sin foto: no aparece en el selector
        alt: "Comedor",
        texto: "Comedor al fondo de la casa, con salida al patio trasero cubierto.",
        datos: [["Ubicación", "Al fondo"], ["Sale a", "Patio cubierto"], ["Techo", "Losa"]]
      },
      {
        id: "parrilla", nombre: "Patio y parrilla", ubicacion: "Al fondo",
        foto: "img/parrilla-2.jpg", encuadre: "50% 55%",
        alt: "Patio con parrilla de ladrillo y árboles",
        texto: "Parrilla de ladrillo en el patio del fondo, con pasto y árboles alrededor.",
        datos: [["Parrilla", "De ladrillo"], ["Piso", "Pasto"], ["Sombra", "Árboles"]]
      },
      {
        id: "fondo", nombre: "Fondo del terreno", ubicacion: "Al fondo",
        foto: "img/fondo.jpg", encuadre: "50% 60%",
        alt: "Fondo del terreno con pasto y palmeras",
        texto: "Al fondo, un patio de unos 190 m² con pasto, palmeras y árboles.",
        datos: [["Terreno", "10 × 32 m"], ["Patio", "≈ 10 × 19 m"], ["Cerco", "Muro de ladrillo"]]
      },
      {
        id: "garage", nombre: "Garage", ubicacion: "Al costado",
        foto: "img/garage.jpg", encuadre: "50% 55%",
        alt: "Garage cubierto",
        texto: "Garage cubierto de casi 10 metros de largo, al costado de la casa, con entrada desde la calle. Entran dos autos en fila.",
        datos: [["Medidas", "2,60 × 9,85 m"], ["Ubicación", "Al costado"], ["Autos", "2, en fila"]]
      }
    ]
  },

  /* ===== 4. CROQUIS (plano con números) =====
     x / y = posición del número sobre el dibujo, en % (0 = izquierda/arriba).
     "ambiente" conecta el número con el selector de arriba (mismo id).
     Sin "ambiente", el número muestra solo el nombre. */
  croquis: {
    etiqueta: "03 — Croquis",
    titulo: "Cómo se distribuye.",
    texto: "Una planta, de la calle hasta el fondo. Tocá un número para ver la foto de ese lugar.",
    imagen: "img/croquis.png",
    nota: "Croquis a escala, con las medidas del plano de la casa.",
    puntos: [
      { nombre: "Frente y jardín", x: 37.0, y: 69.0, ambiente: "frente" },
      { nombre: "Living", x: 63.1, y: 44.3, ambiente: "living" },
      { nombre: "Primer dormitorio", x: 37.0, y: 44.3, ambiente: "dormitorio-1" },
      { nombre: "Garage", x: 17.1, y: 15.4, ambiente: "garage" },
      { nombre: "Segundo dormitorio", x: 37.0, y: 26.3, ambiente: "dormitorio-2" },
      { nombre: "Baño", x: 60.4, y: 26.0, ambiente: "bano" },
      { nombre: "Cocina", x: 79.1, y: 26.3, ambiente: "cocina" },
      { nombre: "Comedor", x: 65.6, y: 15.4, ambiente: "" },
      { nombre: "Patio cubierto", x: 35.9, y: 14.0, ambiente: "" },
      { nombre: "Parrilla", x: 76.6, y: 7.6, ambiente: "parrilla" },
      { nombre: "Fondo del terreno", x: 19.6, y: 7.6, ambiente: "fondo" }
    ]
  },

  /* ===== 5. FOTOS (tira que se mueve + visor) ===== */
  fotos: {
    etiqueta: "04 — Fotos",
    titulo: "Todas las fotos.",
    texto: "Tocá una para verla grande. Con las flechas pasás a la siguiente.",
    lista: [
      { src: "img/frente.jpg", nombre: "Frente", alt: "Frente de la casa con galería, cochera y jardín", ancha: true },
      { src: "img/fachada.jpg", nombre: "Desde la calle", alt: "Frente de la casa con jardín y reja", ancha: true },
      { src: "img/living.jpg", nombre: "Living", alt: "Living con ventana, biblioteca y escritorio", ancha: true },
      { src: "img/living-2.jpg", nombre: "Living", alt: "Living con mesa, biblioteca y mueble" },
      { src: "img/cocina.jpg", nombre: "Cocina", alt: "Cocina con mesada, bacha y campana" },
      { src: "img/bano.jpg", nombre: "Baño", alt: "Baño con ducha, inodoro, bidet y lavatorio" },
      { src: "img/dormitorio-2.jpg", nombre: "Primer dormitorio", alt: "Primer dormitorio con cucheta", ancha: true },
      { src: "img/dormitorio-2b.jpg", nombre: "Primer dormitorio", alt: "Primer dormitorio con cucheta y cajonera" },
      { src: "img/dormitorio-1.jpg", nombre: "Segundo dormitorio", alt: "Segundo dormitorio con cama de dos plazas" },
      { src: "img/parrilla.jpg", nombre: "Parrilla", alt: "Parrilla de ladrillo con lugar para la leña", ancha: true },
      { src: "img/parrilla-2.jpg", nombre: "Patio y parrilla", alt: "Patio con parrilla y árboles" },
      { src: "img/fondo.jpg", nombre: "Fondo", alt: "Fondo del terreno con pasto y palmeras", ancha: true },
      { src: "img/fondo-2.jpg", nombre: "Fondo", alt: "Patio del fondo con muro de ladrillo" },
      { src: "img/garage.jpg", nombre: "Garage", alt: "Garage cubierto" }
    ]
  },

  /* ===== 6. LO QUE TIENE (filas con foto) ===== */
  tiene: {
    etiqueta: "05 — Lo que tiene",
    titulo: "Adentro y afuera.",
    texto: "Todo en una planta, con un patio grande para usar todo el año.",
    grupos: [
      {
        titulo: "Adentro", foto: "img/living-2.jpg", encuadre: "50% 50%", alt: "Living con mesa y biblioteca",
        items: [
          { nombre: "Living al frente", detalle: "Sobre la calle, a la entrada", dato: "Al frente" },
          { nombre: "Dos dormitorios", detalle: "Uno al frente y otro en el medio", dato: "Comparten pared" },
          { nombre: "Cocina con mesada y bacha", detalle: "Con campana, pegada al comedor", dato: "En el medio" },
          { nombre: "Comedor", detalle: "Sale al patio cubierto", dato: "Al fondo" },
          { nombre: "Baño", detalle: "Sobre el corredor", dato: "1 baño" }
        ]
      },
      {
        titulo: "Afuera", foto: "img/fondo-2.jpg", encuadre: "50% 45%", alt: "Patio del fondo",
        items: [
          { nombre: "Patio grande con árboles", detalle: "Pasto, palmeras y árboles", dato: "≈ 190 m²" },
          { nombre: "Parrilla de ladrillo", detalle: "En el patio del fondo", dato: "Al fondo" },
          { nombre: "Cochera cubierta para 2 autos", detalle: "En fila, al costado de la casa, con portón", dato: "9,85 m" },
          { nombre: "Patio trasero cubierto", detalle: "Con lavadero, entre el garage y el comedor", dato: "Techado" },
          { nombre: "Jardín al frente con reja", detalle: "Sobre Calle Calandria", dato: "Reja" }
        ]
      }
    ]
  },

  /* ===== 7. CÓMO COMPRAR (pasos con la línea de luz) ===== */
  comprar: {
    etiqueta: "06 — Cómo comprar",
    titulo: "Cómo es comprarla.",
    texto: "Cuatro pasos, con trato directo con los dueños.",
    pasos: [
      { titulo: "Nos escribís", texto: "Por WhatsApp, contándonos qué buscás y cómo pensás pagar." },
      { titulo: "La visitás", texto: "Acordamos día y hora para que la recorras con tiempo." },
      { titulo: "Reservás con una seña", texto: "Se firma un recibo de seña con el precio y la fecha de escritura." },
      { titulo: "Firmás la escritura", texto: "Ante escribano, con la documentación al día. Ahí se entregan las llaves, salvo que acordemos otra fecha." }
    ],
    nota: "Aceptamos crédito hipotecario. Llegá con la preaprobación del banco: así la seña y la escritura se coordinan sin apuro."
  },

  /* ===== 8. BARRIO ===== */
  barrio: {
    etiqueta: "07 — El barrio",
    titulo: "La Liguria, Resistencia.",
    foto: "img/fachada.jpg", encuadre: "50% 40%",
    fotoEtiqueta: "Calle Calandria al 700 — La Liguria",
    texto: "Barrio residencial tranquilo y familiar, de calles internas con poco tránsito y vecinos de toda la vida. Escuelas, jardines, supermercados y plazas a pocas cuadras, y salida directa por Av. 9 de Julio y Av. Paraguay hacia el centro de Resistencia y Barranqueras.",
    // Lo que hay cerca, por grupo. "min" es a pie, salvo que diga otra cosa.
    cercaTitulo: "Qué hay cerca",
    cercaNota: "Minutos a pie desde la casa",
    cerca: [
      { grupo: "Escuelas y jardines", lugares: [
        { nombre: "E.E.P. N.º 319 «Juan Manuel Rossi»", detalle: "Aristóbulo del Valle 195 · con jardín anexo", min: "10 min" },
        { nombre: "E.E.P. N.º 626", detalle: "Av. Paraguay 4210", min: "8 min" },
        { nombre: "Jardín Maternal N.º 43", detalle: "Av. 9 de Julio 3148", min: "15 min" }
      ] },
      { grupo: "Colectivos", lugares: [
        { nombre: "Av. 9 de Julio y Aliso", detalle: "Líneas 101, 106, 110 y 122, y ramales urbanos e interurbanos", min: "5 min" },
        { nombre: "Diagonal Eva Perón 55", detalle: "Líneas 101 y 110, y ramales interurbanos", min: "5 min" }
      ] },
      { grupo: "Supermercados", lugares: [
        { nombre: "Supermercado Tresson", min: "3 min" },
        { nombre: "Supermercado San Martín", min: "5 min" }
      ] },
      { grupo: "Plazas", lugares: [
        { nombre: "Plazoleta de los Enamorados", min: "4 min" },
        { nombre: "Plaza de la Integración", detalle: "Av. 9 de Julio y España", min: "8 min" }
      ] },
      { grupo: "Salud", lugares: [
        { nombre: "Centro Comunitario B° La Liguria", detalle: "Atención sanitaria", min: "12 min" }
      ] },
      { grupo: "Al centro", lugares: [
        { nombre: "Plaza 25 de Mayo y microcentro", detalle: "Directo por Av. 9 de Julio", min: "13 min en auto" }
      ] }
    ],
    mapa: "https://www.google.com/maps/search/?api=1&query=Calandria+700+Resistencia+Chaco",
    botonMapa: "Ver la zona en el mapa"
  },

  /* ===== 9. PREGUNTAS FRECUENTES ===== */
  preguntas: {
    etiqueta: "08 — Preguntas",
    titulo: "Lo que todos preguntan.",
    lista: [
      { p: "¿Se puede comprar con crédito hipotecario?", r: "Sí, aceptamos crédito hipotecario y la escritura está al día. La aprobación depende del banco, así que conviene llegar con la preaprobación." },
      { p: "¿La documentación está en orden?", r: "Sí. La escritura está inscripta y al día." },
      { p: "¿Cuándo se entrega?", r: "Las llaves se entregan {entrega}, como indica el Código Civil y Comercial (art. 1139), salvo que acordemos otra fecha por escrito." },
      { p: "¿Cómo coordino una visita?", r: "Escribinos por WhatsApp desde esta página y acordamos día y hora." },
      { p: "¿Qué gastos tiene la compra?", r: "Se reparten según la ley vigente, salvo que acordemos otra cosa por escrito. En general, el comprador paga los honorarios del escribano y los gastos de su escritura, y los vendedores, los de verificar el título y las deudas de la casa. Conviene pedirle el detalle al escribano antes de firmar." }
    ]
  },

  /* ===== 10. CIERRE (foto grande + llamado) ===== */
  cierre: {
    foto: "img/fondo.jpg", encuadre: "50% 50%",
    fotoAlt: "Fondo del terreno con palmeras",
    fotoEtiqueta: "La Liguria — Resistencia",
    fotoTitulo: "Pasto, palmeras y parrilla.",
    etiqueta: "Visitas con día y hora acordados",
    titulo: "¿Querés conocerla?",
    texto: "Escribinos por WhatsApp. Respondemos los dueños, sin intermediarios.",
    boton: "Escribir por WhatsApp",
    enlace: { texto: "Volver al croquis", ir: "#croquis" },
    nota: "Esta página no guarda tus datos: el mensaje va directo a WhatsApp."
  },

  /* ===== 11. CAJITA DE WHATSAPP ===== */
  whatsapp: {
    titulo: "Consulta por la casa",
    subtitulo: "Calle Calandria al 700 · La Liguria",
    preguntaPara: "¿Para qué la buscás?",
    opcionesPara: [["vivir", "Para vivir", "La busco para vivir."], ["invertir", "Para invertir", "La busco como inversión."]],
    preguntaPago: "¿Cómo pensás pagar?",
    opcionesPago: [["contado", "Contado", "Pensaría pagar de contado."], ["credito", "Crédito hipotecario", "Pensaría pagar con crédito hipotecario."], ["otra", "Otra forma", "Pensaría pagar de otra forma."]],
    saludo: "Hola, vi en la web la casa de Calle Calandria al 700 (La Liguria) y me interesa.",
    firma: "(Ref. WEB)",
    boton: "Abrir WhatsApp",
    nota: "Se abre WhatsApp con el mensaje listo para enviar."
  },

  /* ===== 12. PIE DE PÁGINA ===== */
  pie: {
    marca: "Calandria al 700",
    texto: "Casa en venta por dueño directo en La Liguria, Resistencia, Chaco.",
    visitas: "Con día y hora acordados",
    contacto: "Consultas solo por WhatsApp",
    derechos: "© 2026 · Venta directa de los dueños"
  }
};
