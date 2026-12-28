export interface Experience {
  id: string
  company: string
  role: string
  location: string
  period: string
  description: string[]
  /** Single strongest achievement, shown in the timeline. Must be a condensed
   *  version of one of the `description` items, never new information. */
  highlight: string
  roleEn?: string
  companyEn?: string
  locationEn?: string
  periodEn?: string
  descriptionEn?: string[]
  highlightEn?: string
}

export const experience: Experience[] = [
  {
    id: "best-sytel-frontend",
    company: "Best Sytel S.A.C.",
    // TODO: verify the company name. "Best Sytel S.A.C." looks like a typo;
    // confirm the legal name before publishing it.
    role: "Desarrollador Frontend",
    roleEn: "Frontend Developer",
    companyEn: "Best Sytel S.A.C.",
    location: "Lima, Perú",
    locationEn: "Lima, Peru",
    period: "Mayo 2025 - Noviembre 2025",
    periodEn: "May 2025 - November 2025",
    highlight:
      "Reduje el tiempo de inicio de la app de unos 5 s a unos 2 s optimizando el renderizado y la gestión del estado.",
    highlightEn:
      "Reduced app startup time from about 5 s to about 2 s through rendering and state management optimization.",
    description: [
      "Refactoricé aplicaciones en React y React Native utilizando TypeScript, mejorando la mantenibilidad y reduciendo errores en desarrollo.",
      "Implementé arquitectura modular y patrón MVC, separando responsabilidades en capas claras.",
      "Reduje el tiempo de inicio de la app de unos 5 s a unos 2 s mediante optimización de renderizado y gestión eficiente del estado.",
      "Implementé gestión de estado global con Zustand para mejorar escalabilidad y organización del frontend.",
      "Desarrollé una aplicación web en React que reemplazó catálogos PDF por una plataforma interactiva dinámica.",
      "Integré APIs REST y colaboré en el diseño de endpoints con el equipo backend.",
      "Participé en revisiones de código y aplicación de buenas prácticas.",
    ],
    descriptionEn: [
      "Refactored React and React Native applications using TypeScript, improving maintainability and reducing development errors.",
      "Implemented modular architecture and MVC pattern, separating responsibilities in clear layers.",
      "Reduced app startup time from about 5 s to about 2 s through rendering optimization and efficient state management.",
      "Implemented global state management with Zustand to improve scalability and frontend organization.",
      "Developed a React web application that replaced PDF catalogs with a dynamic interactive platform.",
      "Integrated REST APIs and collaborated with backend team on endpoint design.",
      "Participated in code reviews and application of best practices.",
    ],
  },
  {
    id: "best-sytel-practicante",
    company: "Best Sytel S.A.C.",
    role: "Practicante en Ingeniería de Software",
    roleEn: "Software Engineering Intern",
    companyEn: "Best Sytel S.A.C.",
    location: "Lima, Perú",
    locationEn: "Lima, Peru",
    period: "Diciembre 2023 - Abril 2025",
    periodEn: "December 2023 - April 2025",
    highlight:
      "Migré la aplicación hacia una arquitectura modular y mantuve sus funcionalidades en React y React Native.",
    highlightEn:
      "Led the migration towards a modular architecture and maintained features in React and React Native.",
    description: [
      "Desarrollé y mantuve funcionalidades en aplicaciones usando React y React Native.",
      "Participé en la migración hacia arquitectura modular.",
      "Resolví bugs y ejecuté actualizaciones críticas.",
      "Colaboré en integración de APIs REST y pruebas funcionales.",
    ],
    descriptionEn: [
      "Developed and maintained functionalities in applications using React and React Native.",
      "Participated in migration towards modular architecture.",
      "Fixed bugs and executed critical updates.",
      "Collaborated on REST APIs integration and functional testing.",
    ],
  },
]
