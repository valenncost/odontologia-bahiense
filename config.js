/*
  ============================================================
  Consultorio Odontológico Bahiense · DATOS Y TEXTOS DE LA WEB
  ============================================================
  Todo lo que se puede cambiar sin tocar el diseño está acá:
  contacto, WhatsApp, tratamientos, fotos, equipo, testimonios
  y TODOS los textos.

  - Cambiá lo que está entre comillas (o los números) y guardá.
  - Ojo: no borres las comas ni las llaves { } [ ].
  - Lo que dice "A CONFIRMAR" no estaba en odontologiabahiense.com
    o aparecía distinto en dos lugares: hay que preguntarlo.
  - Todo lo demás sale de su web actual (odontologiabahiense.com).
  ============================================================
*/
window.CONFIG = {

  /* ---------- MODO MUESTRA ----------
     true  = el formulario de turnos y los botones de WhatsApp y mail NO mandan nada:
             muestran cómo llegaría el mensaje. (Para mostrar la demo.)
     false = funciona de verdad (abre WhatsApp con el mensaje listo).
     También se activa sola si la dirección termina en ?muestra  */
  modoMuestra: false,   // apagado a pedido de Valen (28/10/2026): los botones mandan de verdad

  /* ---------- COLORES ----------
     azulMarino: el fondo del logo (sacado de sus píxeles).
     celeste y azul: los de su web actual (franjas y botones).
     Sobre el celeste el texto va en azul marino (en blanco no se lee). */
  colores: {
    azulMarino: "#021E46",   // logo · textos, botones y fondos oscuros
    celeste: "#36C4E9",      // su web · grandes superficies y marcas
    azul: "#076B9C",         // su web · links y detalles sobre blanco (se lee bien: 5,9:1)
    fondoSuave: "#EAF3F8"    // un celeste muy claro para separar secciones
  },

  /* ---------- LOGO ----------
     El original de odontologiabahiense.com (logo-5.png), pasado a webp sin tocarlo. */
  logo: { chico: "img/logo-cob-600.webp", grande: "img/logo-cob-1200.webp" },

  /* ---------- EL CONSULTORIO ---------- */
  consultorio: {
    nombre: "Consultorio Odontológico Bahiense",
    sigla: "C.O.B.",
    anios: 20               // "Con más de 20 años de trayectoria" (su web)
  },

  /* ---------- CONTACTO ----------
     Su web dice "Ingeniero Luigi 57", pero la calle se llama Ingeniero LUIGGI
     (así figura en Google Maps, en OpenStreetMap y en Doctoralia). El pin del mapa
     es el de su ficha de Google ("Consultorio Odontológico Bahiense, Ing. Luiggi 57"). */
  contacto: {
    direccion: "Ingeniero Luiggi 57",
    ciudad: "Bahía Blanca",
    provincia: "Buenos Aires",
    codigoPostal: "8000",
    whatsapp: "5492914027590",          // sin + ni espacios
    whatsappVisible: "291 402-7590",
    mail: "odontologiabahiense@gmail.com",
    instagram: "odontologia_bahiense",
    facebook: "https://www.facebook.com/profile.php?id=100050366178537",
    mapaEmbed: "https://maps.google.com/maps?q=-38.7264552,-62.2580672&z=16&output=embed",
    comoLlegar: "https://www.google.com/maps/dir/?api=1&destination=-38.7264552,-62.2580672",
    // A CONFIRMAR: los días y horarios de atención no están en su web.
    // Google decía "cierra a las 7 p.m." (miércoles 28/10/2026). Vacío = no se muestra.
    horario: ""
  },

  /* ---------- GOOGLE ----------
     Su ficha de Google Maps al 28/10/2026. Hay que actualizarlo a mano
     (o poner null para que no aparezca). */
  google: {
    nota: 4.3,
    opiniones: 39,
    link: "https://maps.google.com/?cid=3029118452552099629"
  },

  /* ---------- FOTOS ----------
     Todas de odontologiabahiense.com, en img/ (webp).
     src: la foto · srcset: los tamaños · w y h: el tamaño real.
     pos / posMovil: el encuadre en compu y en celular, ej. "50% 70%" baja el foco. */
  fotos: {
    portada: {
      src: "img/consultorio-celeste-1000.webp",
      srcset: "img/consultorio-celeste-700.webp 700w, img/consultorio-celeste-1000.webp 1000w, img/consultorio-celeste-1400.webp 1400w",
      w: 1000, h: 1000, pos: "40% 50%", posMovil: "45% 58%",
      alt: "Consultorio con sillón celeste y el logo C.O.B. en el monitor"
    },
    salaDeEspera: {
      src: "img/sala-de-espera-900.webp",
      srcset: "img/sala-de-espera-600.webp 600w, img/sala-de-espera-900.webp 900w",
      w: 900, h: 900, pos: "30% 60%",
      alt: "Sala de espera con ventanal a la calle y el logo en la pantalla"
    }
  },

  /* ---------- LOS 3 CONSULTORIOS ---------- */
  consultorios: [
    { src: "img/consultorio-blanco-900.webp", srcset: "img/consultorio-blanco-600.webp 600w, img/consultorio-blanco-900.webp 900w, img/consultorio-blanco-1200.webp 1200w", w: 900, h: 900, pos: "45% 50%", alt: "Consultorio con sillón azul y blanco junto a la ventana" },
    { src: "img/consultorio-azul-900.webp", srcset: "img/consultorio-azul-600.webp 600w, img/consultorio-azul-900.webp 900w, img/consultorio-azul-1200.webp 1200w", w: 900, h: 900, pos: "55% 50%", alt: "Consultorio con sillón azul marino y el logo en el monitor" },
    { src: "img/consultorio-celeste-1000.webp", srcset: "img/consultorio-celeste-700.webp 700w, img/consultorio-celeste-1000.webp 1000w, img/consultorio-celeste-1400.webp 1400w", w: 1000, h: 1000, pos: "45% 50%", alt: "Consultorio con sillón celeste" }
  ],

  /* ---------- TRATAMIENTOS ----------
     Los textos son los de su web, más cortos. Ortopedia y Ortodoncia van juntas.
     id: no lo cambies (se usa para elegirlo en el formulario de turnos).
     foto: la de cada grupo (son las de su web; salvo "cuidado", son de banco de imágenes). */
  tratamientos: [
    {
      grupo: "Ortodoncia y chicos",
      foto: { src: "img/trat-ortodoncia-800.webp", srcset: "img/trat-ortodoncia-500.webp 500w, img/trat-ortodoncia-800.webp 800w", w: 800, h: 800, pos: "50% 55%", alt: "Chica sonriendo con brackets" },
      items: [
        {
          id: "ortodoncia",
          nombre: "Ortodoncia y ortopedia",
          partes: [
            ["Ortopedia", "en chicos y adolescentes, mientras crecen. Con aparatos se guía el crecimiento de los maxilares para que la boca se desarrolle bien."],
            ["Ortodoncia", "a cualquier edad. Con brackets o alineadores invisibles se ordenan los dientes y se corrige la mordida, para que no traiga problemas después."]
          ]
        },
        { id: "odontopediatria", nombre: "Odontopediatría", texto: "Atención pensada para los chicos: prevención, tratamiento de caries y seguimiento de cómo salen y crecen sus dientes." }
      ]
    },
    {
      grupo: "Estética",
      foto: { src: "img/trat-estetica-800.webp", srcset: "img/trat-estetica-500.webp 500w, img/trat-estetica-800.webp 800w", w: 800, h: 796, pos: "50% 50%", alt: "Carilla dental colocándose sobre un diente" },
      items: [
        { id: "carillas", nombre: "Carillas", texto: "Láminas finas que se pegan al frente del diente. Corrigen manchas, desgaste y dientes un poco torcidos para una sonrisa pareja." },
        { id: "blanqueamiento", nombre: "Blanqueamiento dental", texto: "Interno o externo, para una sonrisa más blanca y luminosa." }
      ]
    },
    {
      grupo: "Implantes y prótesis",
      foto: { src: "img/trat-implantes-800.webp", srcset: "img/trat-implantes-500.webp 500w, img/trat-implantes-800.webp 800w", w: 800, h: 800, pos: "60% 50%", alt: "Hombre sonriendo junto al dibujo de un implante dental" },
      items: [
        {
          id: "implantes", nombre: "Implantes dentales",
          texto: "Reemplazan las piezas que faltan con una solución fija, estética y duradera: desde un solo diente hasta la arcada completa.",
          // de la página "Implantes" de su web
          detalle: {
            titulo: "Cómo es un tratamiento con implantes",
            tipos: [
              ["Corona sobre implante", "un implante y una corona por cada pieza que falta. Si hay que sacar el diente, a veces se hace todo en la misma cirugía."],
              ["Puente sobre implantes", "cuando faltan dos o tres dientes seguidos: dos implantes en los extremos sostienen las coronas."],
              ["Prótesis fija sobre implantes", "para reponer varias piezas seguidas con menos implantes que dientes."],
              ["Prótesis fija total", "para quien perdió todos los dientes de un maxilar: de 8 a 10 implantes y coronas fijas, sin encía acrílica."],
              ["Prótesis híbrida", "una arcada completa atornillada a 6 implantes, fija y de aspecto natural."],
              ["Sobredentadura removible", "una prótesis completa que se abrocha a 3 o 4 implantes, cuando hay poco hueso."]
            ],
            notas: [
              "Se coloca con anestesia local y lleva de 10 a 20 minutos por implante.",
              "La prótesis puede ir enseguida o después de 3 a 6 meses, cuando el implante se integró al hueso. Mientras tanto se puede usar una provisoria.",
              "Hace falta una tomografía del maxilar (una panorámica no alcanza) y, a veces, análisis de sangre y orina."
            ]
          }
        },
        { id: "protesis", nombre: "Prótesis dentales", texto: "Coronas, puentes, prótesis e incrustaciones para recuperar las piezas dañadas." }
      ]
    },
    {
      grupo: "Cuidado y prevención",
      intro: "Prevenir es la clave: los controles periódicos detectan a tiempo cualquier problema y mantienen tus dientes fuertes y sanos.",
      foto: { src: "img/trat-cuidado-800.webp", srcset: "img/trat-cuidado-500.webp 500w, img/trat-cuidado-800.webp 800w", w: 800, h: 800, pos: "50% 60%", alt: "Uno de los consultorios, con sillón y monitor" },
      items: [
        { id: "general", nombre: "Odontología general", texto: "Diagnóstico y arreglo de caries chicas o golpes leves que no necesitan prótesis." },
        { id: "profilaxis", nombre: "Limpieza (profilaxis)", texto: "Se saca la placa y el sarro para prevenir caries y gingivitis." },
        { id: "endodoncia", nombre: "Endodoncia", texto: "Tratamiento de conducto: se saca el nervio dañado por una caries o una fractura y se termina el dolor." },
        { id: "periodoncia", nombre: "Periodoncia", texto: "Tratamiento de las encías y del sostén del diente: sangrado, sensibilidad o dientes que se mueven." }
      ]
    }
  ],

  /* ---------- ESCÁNER INTRAORAL ----------
     Las 3 fotos son capturas del video del fabricante (Carestream CS 3600) que usa su web. */
  escaner: [
    { nombre: "El escáner", src: "img/escaner-equipo-900.webp", srcset: "img/escaner-equipo-600.webp 600w, img/escaner-equipo-900.webp 900w", w: 900, h: 900, pos: "40% 50%", alt: "El escáner intraoral en la mano de la odontóloga" },
    { nombre: "En la boca", src: "img/escaner-en-boca-900.webp", srcset: "img/escaner-en-boca-600.webp 600w, img/escaner-en-boca-900.webp 900w", w: 900, h: 900, pos: "50% 50%", alt: "Paciente recostada mientras le escanean los dientes" },
    { nombre: "En la pantalla", src: "img/escaner-modelo-3d-900.webp", srcset: "img/escaner-modelo-3d-600.webp 600w, img/escaner-modelo-3d-900.webp 900w", w: 900, h: 900, pos: "30% 60%", alt: "Modelo 3D de los dientes en la pantalla" }
  ],

  /* ---------- TESTIMONIOS ----------
     Los dos que había en su web, tal cual (se sacó el que decía solo "S").
     No sumar opiniones inventadas. foto: { src } o null (se ve un círculo con la inicial). */
  testimonios: [
    {
      texto: "La atención es excelente, muy profesional. Estoy SUPER contenta con mi tratamiento de ortodoncia con la Dra. Martina. Es una profesional más que excelente, no solo en su especialidad sino como persona. Realmente se preocupa por el bienestar de sus pacientes. Recomiendo ampliamente.",
      nombre: "Silvana Gutiérrez",
      foto: { src: "img/testimonio-silvana-450.webp", w: 450, h: 600 }
    },
    {
      texto: "Profesionales excelentes con dedicada atención. El consultorio de 10. Muy recomendable.",
      nombre: "Mónica Figueroa",
      foto: { src: "img/testimonio-monica-450.webp", w: 450, h: 600 }
    }
  ],

  /* ---------- EQUIPO ----------
     A CONFIRMAR: nombres, especialidades y fotos. En su web solo aparece "la Dra. Martina"
     (en un testimonio, por ortodoncia). En Google Maps hay una ficha a nombre de
     "Dra Martina Arguelles" y "Dr. Emiliano Reyes": preguntar si son ellos y quiénes más atienden.
     nombre vacío = dice "Nombre a confirmar" · foto: { src: "img/equipo-x.webp", w, h } o null */
  equipo: [
    { nombre: "Dra. Martina", especialidad: "Ortodoncia", foto: null },
    { nombre: "", especialidad: "Implantología", foto: null },
    { nombre: "", especialidad: "Odontopediatría", foto: null },
    { nombre: "", especialidad: "Odontología general y estética", foto: null }
  ],

  /* ---------- TURNOS ----------
     Lo que se puede elegir en el formulario y cómo se arma el mensaje de WhatsApp.
     A CONFIRMAR: qué días atienden (¿sábados?). */
  turnos: {
    dias: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Cualquier día"],
    horarios: ["Por la mañana", "Por la tarde", "Cualquier horario"],
    // {nombre}, {tratamiento}, {dia}, {horario} se reemplazan solos
    mensaje: "Hola, quiero sacar un turno.\nNombre: {nombre}\nTratamiento: {tratamiento}\nDía: {dia}\nHorario: {horario}",
    // opciones extra del desplegable de tratamientos (van antes de la lista)
    otros: ["Consulta o control", "No sé, quiero que me revisen"]
  },

  /* ---------- TEXTOS ---------- */
  textos: {
    meta: {
      titulo: "Consultorio Odontológico Bahiense · Dentistas en Bahía Blanca",
      descripcion: "Más de 20 años en Bahía Blanca: implantes, ortodoncia, odontopediatría y todos los tratamientos, con escáner intraoral y tres consultorios propios. Sacá tu turno por WhatsApp."
    },
    nav: {
      tratamientos: "Tratamientos",
      tecnologia: "Tecnología",
      consultorios: "Consultorios",
      equipo: "Equipo",
      contacto: "Cómo llegar",
      turno: "Sacá tu turno",
      turnoCorto: "Turnos",
      inicio: "Consultorio Odontológico Bahiense, inicio",
      saltar: "Saltar al contenido"
    },
    portada: {
      titulo: "Odontología integral en Bahía Blanca",
      bajada: "Más de 20 años atendiendo en Ingeniero Luiggi 57. Implantes, ortodoncia, odontopediatría y controles, en tres consultorios propios.",
      boton: "Sacá tu turno",
      whatsapp: "o escribinos al WhatsApp {whatsapp}"
    },
    tratamientos: {
      titulo: "Tratamientos",
      bajada: "Desde la prevención hasta tratamientos avanzados, con profesionales capacitados y tecnología de última generación.",
      cantidad1: "1 tratamiento",
      cantidad: "{n} tratamientos",
      pedir: "Pedir turno",
      verDetalle: "Cómo es un tratamiento con implantes"
    },
    tecnologia: {
      titulo: "Tecnología: escáner intraoral",
      texto: "Una cámara chica recorre la boca y arma un modelo 3D de tus dientes en la pantalla. Es más cómodo que las impresiones de siempre y acorta los tiempos en restauraciones, ortodoncia e implantes.",
      boton: "Sacá tu turno",
      botonDos: "Ver los consultorios"
    },
    consultorios: {
      titulo: "Tres consultorios propios",
      bajada: "Modernos y pensados para tu comodidad, con tecnología para diagnósticos precisos y tratamientos eficientes."
    },
    testimonios: {
      titulo: "Lo que dicen nuestros pacientes",
      estrellas: "5 de 5 estrellas",
      verMas: "Ver más",
      verMenos: "Ver menos",
      punto: "Ver opinión {n}",
      verGoogle: "Ver más opiniones en Google"
    },
    equipo: {
      titulo: "Nuestro equipo",
      bajada: "Profesionales en rehabilitación, restauración y estética dental, con especialistas en implantología, ortodoncia y odontopediatría.",
      sinNombre: "Nombre a confirmar",
      sinFoto: "Foto a confirmar"
    },
    turnos: {
      titulo: "Sacá tu turno",
      bajada: "Completá tus datos y se abre WhatsApp con el mensaje listo. Te respondemos para confirmar el día y la hora.",
      nombre: "Tu nombre",
      nombreAyuda: "Nombre y apellido",
      tratamiento: "Tratamiento",
      elegir: "Elegí un tratamiento",
      dia: "Día que te queda mejor",
      horario: "Horario",
      enviar: "Enviar por WhatsApp",
      previa: "Así llega tu mensaje",
      llega: "Al WhatsApp {whatsapp}",
      falta: "…",
      errores: {
        nombre: "Escribí tu nombre",
        tratamiento: "Elegí un tratamiento (o “Consulta o control”)"
      },
      listoTitulo: "¡Listo, {nombre}!",
      listoTexto: "Así le llegaría tu mensaje al consultorio. En la web real se abre WhatsApp con este texto y solo tenés que tocar Enviar.",
      listoTextoReal: "Se abrió WhatsApp con tu mensaje. Tocá Enviar y te respondemos para confirmar el turno.",
      otra: "Pedir otro turno",
      sinScript: "Escribinos por WhatsApp al {whatsapp}"
    },
    contacto: {
      titulo: "Dónde estamos",
      whatsapp: "WhatsApp",
      mail: "Mail",
      instagram: "Instagram",
      horario: "Horario",
      comoLlegar: "Cómo llegar",
      mapa: "Mapa: Consultorio Odontológico Bahiense, Ingeniero Luiggi 57, Bahía Blanca"
    },
    flotante: "Escribinos por WhatsApp",
    mensajeFlotante: "Hola, quería hacer una consulta.",
    pie: {
      secciones: "Secciones",
      contacto: "Contacto",
      cono: "Diseño: Cono",
      logoAlt: "Consultorio Odontológico Bahiense"
    },
    muestra: {
      titulo: "Así llega el mensaje",
      para: "Para",
      asunto: "Asunto",
      nota: "Es una demo: no se mandó nada. En la web real se abre WhatsApp con este mensaje listo para enviar.",
      notaMail: "Es una demo: no se mandó nada. En la web real se abre el mail con este texto.",
      entendido: "Entendido",
      cerrar: "Cerrar",
      aviso: "Demo: el formulario y los botones de WhatsApp no mandan nada, solo muestran cómo llegaría el mensaje."
    }
  }
};
