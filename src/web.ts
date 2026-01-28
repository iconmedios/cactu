// types.ts - Definición de tipos
export interface ContentSection {
  title: string;
  content: string[];
  callToAction?: {
    text: string;
    link?: string;
  }[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface LanguageContent {
  metadata: {
    title: string;
    description: string;
  };
  navigation: {
    home: string;
    about: string;
    services: string;
    donorCatalog: string;
    medicalTourism: string;
    faq: string;
    contact: string;
    language: string;
  };
  sections: {
    hero: ContentSection;
    about: ContentSection;
    services: ContentSection;
    donorCatalog: ContentSection;
    medicalTourism: ContentSection;
    faq: {
      title: string;
      items: FAQItem[];
    };
    contact: ContentSection;
  };
  footer: {
    legal: string;
    tagline: string;
  };
}

export interface SiteContent {
  es: LanguageContent;
  en: LanguageContent;
}

// data.ts - Datos del sitio
export const siteContent: SiteContent = {
  es: {
    metadata: {
      title: "ONELIFE FERTILITY - Servicios Internacionales de Fertilidad",
      description: "Servicios internacionales de banco de esperma bajo supervisión médica"
    },
    navigation: {
      home: "INICIO",
      about: "QUIÉNES SOMOS",
      services: "BANCO DE ESPERMA",
      donorCatalog: "CATÁLOGO DE DONANTES",
      medicalTourism: "TURISMO MÉDICO EN RD",
      faq: "PREGUNTAS FRECUENTES",
      contact: "CONTACTO",
      language: "ENGLISH"
    },
    sections: {
      hero: {
        title: "Servicios Internacionales de Banco de Esperma bajo Supervisión Médica",
        content: [
          "ONELIFE FERTILITY se especializa en servicios internacionales de banco de esperma, brindando acceso a muestras de esperma de donantes cuidadosamente evaluados, provenientes de bancos internacionales con más de 20 años de experiencia.",
          "Operamos exclusivamente bajo supervisión médica y trabajamos únicamente con médicos y clínicas de fertilidad certificadas. Todas las muestras se liberan solo para uso médico y se entregan directamente a las clínicas autorizadas.",
          "Nuestro rol es garantizar seguridad, trazabilidad y manejo ético del esperma donado, sin sustituir nunca el criterio médico."
        ],
        callToAction: [
          { text: "Solicitar información del banco de esperma" },
          { text: "Para médicos y clínicas" }
        ]
      },
      about: {
        title: "QUIÉNES SOMOS",
        content: [
          "ONELIFE FERTILITY conecta pacientes y clínicas con bancos internacionales de esperma con más de 20 años de experiencia en evaluación de donantes, conservación criogénica y control de calidad.",
          "Trabajamos únicamente con programas que cumplen con estrictos protocolos médicos, genéticos y psicológicos, alineados con estándares internacionales de fertilidad."
        ],
        callToAction: [
          { text: "Conoce nuestro modelo" }
        ]
      },
      services: {
        title: "BANCO DE ESPERMA",
        content: [
          "Ofrecemos acceso controlado a bancos internacionales de esperma, garantizando:",
          "• Evaluación rigurosa de donantes",
          "• Conservación criogénica segura",
          "• Trazabilidad médica completa",
          "Las muestras se liberan exclusivamente a médicos y clínicas certificadas."
        ],
        callToAction: [
          { text: "Solicitar acceso médico" }
        ]
      },
      donorCatalog: {
        title: "CATÁLOGO DE DONANTES",
        content: [
          "Herramienta de referencia médica – Acceso restringido",
          "El catálogo de donantes es una herramienta clínica de referencia destinada a médicos y pacientes acompañados. No es un listado público ni comercial."
        ],
        callToAction: [
          { text: "Solicitar acceso guiado" }
        ]
      },
      medicalTourism: {
        title: "TURISMO MÉDICO EN RD",
        content: [
          "República Dominicana se ha posicionado como un destino emergente en turismo médico reproductivo, con especialistas calificados, clínicas certificadas y costos competitivos.",
          "ONELIFE FERTILITY acompaña a pacientes internacionales que desean realizar sus tratamientos de fertilidad en RD."
        ],
        callToAction: [
          { text: "Planifica tu tratamiento en RD" }
        ]
      },
      faq: {
        title: "PREGUNTAS FRECUENTES",
        items: [
          {
            question: "¿Venden esperma directamente a los pacientes?",
            answer: "No. Todas las muestras se liberan exclusivamente a médicos y clínicas de fertilidad certificadas."
          },
          {
            question: "¿Los pacientes pueden ver perfiles de donantes?",
            answer: "Sí, mediante una revisión guiada bajo supervisión médica."
          },
          {
            question: "¿Los donantes son evaluados médicamente?",
            answer: "Sí. Los donantes pasan por evaluaciones médicas, genéticas y psicológicas conforme a estándares internacionales."
          },
          {
            question: "¿Trabajan con pacientes internacionales?",
            answer: "Sí. Coordinamos procesos de fertilidad para pacientes internacionales que desean tratarse en República Dominicana."
          }
        ]
      },
      contact: {
        title: "CONTACTO",
        content: [
          "Nuestro equipo está disponible para orientar y coordinar tu proceso de fertilidad con responsabilidad médica."
        ],
        callToAction: [
          { text: "Contactar a un asesor especializado" }
        ]
      }
    },
    footer: {
      legal: "ONELIFE FERTILITY no presta tratamientos médicos. Todas las decisiones y procedimientos médicos son realizados exclusivamente por médicos y clínicas de fertilidad certificadas. La información de este sitio tiene fines informativos y educativos.",
      tagline: "ONELIFE FERTILITY – Servicios internacionales de banco de esperma bajo estricta supervisión médica."
    }
  },
  en: {
    metadata: {
      title: "ONELIFE FERTILITY - International Fertility Services",
      description: "International sperm bank services under medical supervision"
    },
    navigation: {
      home: "HOME",
      about: "ABOUT US",
      services: "SPERM BANK SERVICES",
      donorCatalog: "DONOR CATALOG",
      medicalTourism: "MEDICAL TOURISM IN THE RD",
      faq: "FAQ",
      contact: "CONTACT",
      language: "ESPAÑOL"
    },
    sections: {
      hero: {
        title: "International Sperm Bank Services Under Medical Supervision",
        content: [
          "ONELIFE FERTILITY specializes in international sperm bank services, providing access to carefully screened donor sperm from established international banks with over 20 years of experience.",
          "We operate exclusively under medical supervision and work only with licensed physicians and certified fertility clinics. All sperm samples are released strictly for medical use and delivered directly to authorized clinics.",
          "Our role is to ensure safety, traceability, and ethical handling of donor sperm—never to replace medical decision-making."
        ],
        callToAction: [
          { text: "Request Sperm Bank Information" },
          { text: "For Physicians & Clinics" }
        ]
      },
      about: {
        title: "ABOUT US",
        content: [
          "ONELIFE FERTILITY connects patients and clinics with internationally established sperm banks that have over 20 years of experience in donor screening, cryopreservation, and quality control.",
          "We collaborate only with programs that follow rigorous medical, genetic, and psychological evaluation protocols and operate under international fertility standards."
        ],
        callToAction: [
          { text: "Learn How We Work" }
        ]
      },
      services: {
        title: "SPERM BANK SERVICES",
        content: [
          "We provide controlled access to international sperm bank services, ensuring:",
          "• Thorough donor screening",
          "• Secure cryogenic storage",
          "• Full medical traceability",
          "All samples are released exclusively to licensed physicians and certified fertility clinics."
        ],
        callToAction: [
          { text: "Request Medical Access" }
        ]
      },
      donorCatalog: {
        title: "DONOR CATALOG",
        content: [
          "Medical Reference Tool – Restricted Access",
          "The donor catalog is a clinical reference tool designed for physicians and guided patient review. Profiles are not public listings and are never commercialized."
        ],
        callToAction: [
          { text: "Request Guided Access" }
        ]
      },
      medicalTourism: {
        title: "MEDICAL TOURISM IN THE DOMINICAN REPUBLIC",
        content: [
          "The Dominican Republic is an emerging destination for fertility medical tourism, offering experienced specialists, certified clinics, and competitive costs.",
          "ONELIFE FERTILITY coordinates international patients seeking fertility treatments in the Dominican Republic, ensuring continuity of care and medical oversight."
        ],
        callToAction: [
          { text: "Plan Your Treatment in the DR" }
        ]
      },
      faq: {
        title: "FAQ",
        items: [
          {
            question: "Do you sell sperm directly to patients?",
            answer: "No. All samples are released exclusively to licensed physicians and certified fertility clinics."
          },
          {
            question: "Can patients view donor profiles?",
            answer: "Yes, guided review is available under medical supervision."
          },
          {
            question: "Are donors medically screened?",
            answer: "Yes. Donors undergo medical, genetic, and psychological evaluations following international standards."
          },
          {
            question: "Do you work with international patients?",
            answer: "Yes. We coordinate fertility processes for international patients seeking treatment in the Dominican Republic."
          }
        ]
      },
      contact: {
        title: "CONTACT",
        content: [
          "Our team is available to provide guidance and coordinate your fertility process with medical responsibility."
        ],
        callToAction: [
          { text: "Contact a Fertility Care Coordinator" }
        ]
      }
    },
    footer: {
      legal: "ONELIFE FERTILITY does not provide medical treatment. All medical decisions and procedures are performed exclusively by licensed physicians and certified fertility clinics. Information provided on this website is for educational purposes only.",
      tagline: "ONELIFE FERTILITY – International sperm bank services under strict medical supervision."
    }
  }
};

// Ejemplo de uso en Astro para las rutas estáticas
export async function getStaticPaths() {
  return Object.entries(siteContent).map(([lang, content]) => ({
    params: { lang },
    props: { content }
  }));
}