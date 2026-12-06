export type Locale = 'es'

export type WineProduct = {
  name: string
  year: string
  desc: string
  image: string
  imageOffsetY: number
}

type Dictionary = {
  nav: { home: string; wines: string; media: string; contact: string }
  cta: { visit: string; explore: string; discover: string; send: string;}
  home: {
    heroKicker: string
    heroTitle: string
    quote: string
    quoteAuthor: string
    sectionTimeTitle: string
    sectionTimeBody: string
    sectionEstateTitle: string
    sectionEstateBody: string
    experiencesTitle: string
    experiencesBody: string
    exp: { name: string; desc: string }[]
  }
  wines: {
    kicker: string
    title: string
    intro: string
    terroirBody: string
    list: WineProduct[]
    tastingBody: string
    ctaTitle: string
    ctaButton: string
  }
  media: {
    kicker: string
    title: string
    intro: string
    articles: { tag: string; title: string; desc: string; date: string }[]
    galleryTitle: string
  }
  contact: {
    kicker: string
    title: string
    intro: string
    whatsappCta: string
    emailTitle: string
    emailNote: string
    formName: string
    formSubject: string
    formMessage: string
    submitButton: string
    hoursTitle: string
    hours: { day: string; time: string }[]
  }
  footer: {
    tagline: string
    navTitle: string
    subscribeTitle: string
    subscribeBody: string
    firstName: string
    lastName: string
    email: string
    subscribe: string
    subscribed: string
    rights: string
  }
}

export const dictionaries: Record<Locale, Dictionary> = {
  es: {
    nav: { home: 'Inicio', wines: 'Nuestros Vinos', media: 'Sobre nosotros', contact: 'Contacto' },
    cta: {
      visit: 'Planificar una visita',
      explore: 'Explorar variedades',
      discover: 'Descubrir nuestros vinos',
      send: 'Enviar solicitud',
    },
    home: {
      heroKicker: 'Familia Fumagalli',
      heroTitle: 'Transmitiendo nuestra historia, desde Carate Brianza a Cerro Leones.',
            quote: 'El vino es la suma de todos los terroirs...',
      quoteAuthor: 'Michel Rolland',
      sectionTimeTitle: 'Nuestros Vinos',
      sectionTimeBody:
        'El vino es la suma de todos los terroirs, la aridez de Mendoza, la altura de Salta, y el clima fresco de Tandil. Cada uva lleva la huella de su tierra, y al encontrarse en nuestros vinos, dan lugar a una expresión special, bien Argentina.',
      sectionEstateTitle: 'Quienes somos',
      sectionEstateBody:
        'Chapeaurouge, Cerro Leones, Tandil. Nuestra bodega se encuentra en el corazon de la Tandilia, entre campos y sierras, un paisaje similar a donde nuestra historia comienzaba..',
      experiencesTitle: 'Tres experiencias de degustación',
      experiencesBody:
        'Lo que viviran cuando visiten nuestra bodega,',
      exp: [
        { name: 'La vid', desc: 'Donde hablaremos sobre nuestra eleccion de uvas y las propiedades del terroir tandilense.' },
        { name: 'Sala de barricas', desc: 'Un recorrido íntimo y sensorial a nuestra bodega subterranea.' },
        { name: 'Cata en la terraza', desc: 'Degustación al aire libre con vistas a las hileras de viñas al atardecer.' },
      ],
    },
    wines: {
      kicker: 'Nuestros Vinos',
    title: 'Un homenaje a nuestra historia familiar',
    intro:
      'Elaboramos un número limitado de vinos, cada uno criado con el máximo respeto hacia el arte y el producto.',
    terroirBody:
      'Actualmente utilizamos uvas del sur de Mendoza, donde cada uva guarda la esencia de su tierra. Así logramos vinos de sabores intensos y expresivos, donde la riqueza de la fruta se encuentra con la frescura y la elegancia del origen.',
      list: [
        {
          name: 'Malbec - Syrah',
          year: '2024',
          desc: 'Nuestro vino insignia, un ensamblaje entre la elegancia del Malbec y la personalidad del Syrah.',
          image: '/images/malbec-syrah-2024.jpg',
          imageOffsetY: 0,
        },
        {
          name: 'Pinot Noir',
          year: '2026',
          desc: 'Elegante, sutil y cautivador. Nuestro Pinot Noir, con su característico color rubí, es una invitación a descubrir la delicadeza en su máxima expresión.',
          image: '/images/pinot-noir-2026.jpg',
          imageOffsetY: -2.5,
        },
        {
          name: 'Cabernet Franc',
          year: '2025',
          desc: 'Un vino con personalidad, fresco y fácil de disfrutar.',
          image: '/images/cabernet-franc-2025.jpg',
          imageOffsetY: 0.5,
        },
        {
          name: 'Merlot - Syrah',
          year: '2026',
          desc: 'Nuestro último tinto, que conserva la personalidad del Syrah y la equilibra con la suavidad propia del Merlot.',
          image: '/images/merlot-syrah-2026.jpg',
          imageOffsetY: -0.5,
        },
        {
          name: 'Chardonnay',
          year: '2024',
          desc: 'Toda la suavidad y las notas frutales propias de la uva.',
          image: '/images/chardonnay-2024.jpg',
          imageOffsetY: 0.5,
        },
        {
          name: 'Sauvignon Blanc',
          year: '2024',
          desc: 'En este vino van a poder apreciar notas más cítricas y herbáceas, una expresión de frescura.',
          image: '/images/sauvignon-blanc-2024.jpg',
          imageOffsetY: -0.5,
        },
        {
          name: '“Naranjo”',
          year: '2024',
          desc: 'Nuestro blend de Chardonnay y Sauvignon Blanc, al cual llamamos “Naranjo” por su particular color, conseguido a base de crianza en barrica de roble tostado. Su carácter dulce y fresco lo hace una gran elección para disfrutarlo a bajas temperaturas en climas cálidos.',
          image: '/images/naranjo-2024.jpg',
          imageOffsetY: 0.5,
        },
        {
          name: 'Moscatel Rosada',
          year: '2026',
          desc: 'Con un hermoso color y carácter floral y afrutado, este vino suave es ideal para servirlo bien fresco.',
          image: '/images/moscatel-rosada-2026.jpg',
          imageOffsetY: -0.5,
        },
      ],
      tastingBody:
        'Cada botella es el resultado de un año de trabajo, paciencia y respeto al arte vitivinícola. Te invitamos a descubrirlo.',
      ctaTitle: 'Conseguí tu botella',
      ctaButton: 'Escribinos',
    },
    media: {
      kicker: 'Contenido',
      title: 'Historias desde la finca',
      intro: 'Noticias, prensa y momentos capturados a lo largo del año en Viña Solara.',
      articles: [
        { tag: 'Vendimia', title: 'Crónica de la cosecha 2025', desc: 'Un año excepcional marcado por un clima equilibrado y uvas de gran concentración.', date: 'Octubre 2025' },
        { tag: 'Premios', title: '95 puntos para nuestra Gran Reserva', desc: 'La crítica internacional reconoce el trabajo de nuestro equipo enológico.', date: 'Julio 2025' },
        { tag: 'Eventos', title: 'Cena maridaje bajo las estrellas', desc: 'Una velada única en la terraza del viñedo con cocina de temporada.', date: 'Mayo 2025' },
      ],
      galleryTitle: 'Galería',
    },
    contact: {
      kicker: 'Contacto',
      title: 'Escribinos para conseguir tu botella',
      intro: 'Contanos qué vinos te interesan y te ayudamos a conseguirlos.',
      whatsappCta: 'Consultar por WhatsApp',
      emailTitle: 'Mandanos un email',
      emailNote:
        'Al enviar, se abrirá tu aplicación de correo con el mensaje listo para revisar y enviar.',
      formName: 'Nombre',
      formSubject: 'Asunto',
      formMessage: '¿Qué vino te interesa?',
      submitButton: 'Abrir email',
      hoursTitle: 'Horarios',
      hours: [
        { day: 'Lunes – Viernes', time: '10:00 – 18:00' },
        { day: 'Sábado', time: '10:00 – 20:00' },
        { day: 'Domingo', time: '11:00 – 16:00' },
      ],
    },
    footer: {
      tagline: 'Transmitiendo nuestra historia, desde Carate Brianza a Cerro Leones.',
      navTitle: 'Navegación',
      subscribeTitle: 'Recibe nuestra información',
      subscribeBody: 'Déjanos tus datos y te enviaremos un correo con información y horarios de la bodega.',
      firstName: 'Nombre',
      lastName: 'Apellido',
      email: 'Correo electrónico',
      subscribe: 'Suscribirme',
      subscribed: '¡Gracias por suscribirte!',
      rights: 'Todos los derechos reservados.',
    },
  },
}
