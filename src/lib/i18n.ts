export type Locale = "en" | "it";

export const translations = {
  en: {
    nav: {
      about: "About",
      services: "Services",
      cocktails: "Cocktails",
      experience: "The Experience",
      gallery: "Gallery",
      contact: "Contact",
    },
    hero: {
      title: "Cocktails & Dreams",
      subtitle:
        "Luxury cocktail experiences for private events, weddings, corporate functions, and exclusive celebrations across Italy.",
      cta: "Book an Experience",
    },
    about: {
      heading: "The Art of Cocktail",
      p1: "Davide Albanesi is a professional bartender with over 25 years of experience. His work is driven by passion, precision, and creativity.",
      p2: "For him, a cocktail is never just a drink \u2014 it is a memory, a moment, an emotion shared between people.",
      p3: "Based in the Marche region, he is available for private and public events across Italy depending on availability.",
      quote:
        "\u201CA cocktail isn\u2019t just a drink. It\u2019s a memory that begins with the first sip.\u201D",
      quoteAuthor: "\u2014 Davide Albanesi",
    },
    services: {
      heading: "Services",
      items: [
        {
          title: "Private Events Bartending",
          desc: "Bespoke cocktail service tailored to your exclusive gathering.",
        },
        {
          title: "Weddings & Luxury Receptions",
          desc: "Elegant bar experiences crafted for your most important day.",
        },
        {
          title: "Corporate Events",
          desc: "Sophisticated cocktail programs for distinguished business occasions.",
        },
        {
          title: "Luxury Villas & Hotels",
          desc: "Premium in-house bar service for the finest accommodations.",
        },
        {
          title: "Private Parties",
          desc: "Unforgettable cocktail moments for intimate celebrations.",
        },
        {
          title: "Live Cocktail Experience",
          desc: "Captivating mixology performances that mesmerise your guests.",
        },
      ],
    },
    cocktails: {
      heading: "Signature Cocktails",
      viewMenu: "View Full Menu (PDF)",
    },
    experience: {
      heading: "The Experience",
      steps: [
        { title: "Personal consultation", num: "01" },
        { title: "Custom cocktail menu creation", num: "02" },
        { title: "Professional bar setup", num: "03" },
        { title: "Premium ingredient selection", num: "04" },
        { title: "Live cocktail service", num: "05" },
        { title: "Elegant guest experience", num: "06" },
      ],
    },
    gallery: {
      heading: "Gallery",
    },
    availability: {
      heading: "Availability",
      text: "Based in the Marche region, available across Italy for private and public events depending on availability.",
    },
    contact: {
      heading: "Get in Touch",
      name: "Name",
      eventType: "Event Type",
      date: "Date",
      location: "Location",
      message: "Message",
      submit: "Request Booking",
    },
    footer: {
      rights: "All rights reserved.",
    },
  },
  it: {
    nav: {
      about: "Chi Siamo",
      services: "Servizi",
      cocktails: "Cocktail",
      experience: "L'Esperienza",
      gallery: "Galleria",
      contact: "Contatti",
    },
    hero: {
      title: "Cocktails & Dreams",
      subtitle:
        "Esperienze di cocktail di lusso per eventi privati, matrimoni, eventi aziendali e celebrazioni esclusive in tutta Italia.",
      cta: "Prenota un'esperienza",
    },
    about: {
      heading: "L'Arte del Cocktail",
      p1: "Davide Albanesi \u00e8 un bartender professionista con oltre 25 anni di esperienza. Il suo lavoro \u00e8 guidato da passione, precisione e creativit\u00e0.",
      p2: "Per lui, un cocktail non \u00e8 mai solo una bevanda \u2014 \u00e8 un ricordo, un momento, un'emozione condivisa tra le persone.",
      p3: "Con sede nelle Marche, \u00e8 disponibile per eventi privati e pubblici in tutta Italia in base alla disponibilit\u00e0.",
      quote:
        "\u201CUn cocktail non \u00e8 solo una bevanda. \u00C8 un ricordo che inizia con il primo sorso.\u201D",
      quoteAuthor: "\u2014 Davide Albanesi",
    },
    services: {
      heading: "Servizi",
      items: [
        {
          title: "Bartending per Eventi Privati",
          desc: "Servizio cocktail su misura per il vostro evento esclusivo.",
        },
        {
          title: "Matrimoni e Ricevimenti di Lusso",
          desc: "Esperienze bar eleganti create per il vostro giorno pi\u00f9 importante.",
        },
        {
          title: "Eventi Aziendali",
          desc: "Programmi cocktail sofisticati per occasioni d'affari distinte.",
        },
        {
          title: "Ville e Hotel di Lusso",
          desc: "Servizio bar premium per le migliori strutture ricettive.",
        },
        {
          title: "Feste Esclusive",
          desc: "Momenti cocktail indimenticabili per celebrazioni intime.",
        },
        {
          title: "Spettacoli di Mixology dal Vivo",
          desc: "Performance di mixology avvincenti che affascinano i vostri ospiti.",
        },
      ],
    },
    cocktails: {
      heading: "Cocktail Signature",
      viewMenu: "Vedi Menu Completo (PDF)",
    },
    experience: {
      heading: "L'Esperienza",
      steps: [
        { title: "Consulenza personalizzata", num: "01" },
        { title: "Creazione menu cocktail su misura", num: "02" },
        { title: "Allestimento bar professionale", num: "03" },
        { title: "Selezione ingredienti premium", num: "04" },
        { title: "Servizio cocktail dal vivo", num: "05" },
        { title: "Esperienza elegante per gli ospiti", num: "06" },
      ],
    },
    gallery: {
      heading: "Galleria",
    },
    availability: {
      heading: "Disponibilit\u00e0",
      text: "Con sede nelle Marche, disponibile in tutta Italia per eventi privati e pubblici in base alla disponibilit\u00e0.",
    },
    contact: {
      heading: "Contattaci",
      name: "Nome",
      eventType: "Tipo di evento",
      date: "Data",
      location: "Luogo",
      message: "Messaggio",
      submit: "Richiedi Prenotazione",
    },
    footer: {
      rights: "Tutti i diritti riservati.",
    },
  },
};

export type TranslationSet = (typeof translations)[Locale];
