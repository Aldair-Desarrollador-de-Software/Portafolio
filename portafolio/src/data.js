// ✏️ Edita SOLO este archivo para actualizar todo el portafolio.

export const perfil = {
  usuario: "Aldair-Desarrollador-de-Software",
  nombre: "Aldair Carrillo Acosta",
  rol: "Desarrollador Fullstack",
  titulo: "Ingeniero en Software y Sistemas Computacionales · UNID",
  resumen:
    "Desarrollo sistemas y aplicaciones web de gestión, facturación y votación con APIs REST, bases de datos y buenas prácticas de seguridad. Busco mi oportunidad como desarrollador fullstack para crecer en un equipo de producto.",
  correo: "carrilloacostaaldair@gmail.com",
  github: "https://github.com/Aldair-Desarrollador-de-Software",
  youtube: "https://youtube.com/@IngenieroDesoftware-m9e3e",
  repoVentas: "https://github.com/Aldair-Desarrollador-de-Software/Sistema-de-ventas-java",
};

export const stack = {
  "Backend": ["Java 17", "Spring Boot", "REST APIs", "Python", "PHP", "C#", "C++"],
  "Frontend": ["React", "JavaScript", "HTML", "CSS", "Bootstrap"],
  "Datos": ["PostgreSQL", "MySQL", "MariaDB", "SQL"],
  "Herramientas": ["Git", "GitHub Actions", "Docker", "Linux", "Odoo", "XAMPP"],
  "Redes y seguridad": ["Wireshark", "Nmap", "Kali Linux", "Pentesting básico"],
  "Móvil": ["Kotlin", "Swift"],
};

export const proyectos = [
  {
    nombre: "Sistema de ventas e inventario",
    desc: "Aplicación fullstack para dar de alta productos, controlar inventario y registrar ventas. Descuenta stock en una transacción y usa bloqueo pesimista para evitar sobreventa.",
    tags: ["Java 17", "Spring Boot", "PostgreSQL", "React", "Docker", "GitHub Actions"],
    repo: "https://github.com/Aldair-Desarrollador-de-Software/Sistema-de-ventas-java",
    destacado: true,
  },
  {
    nombre: "Pokémon React",
    desc: "Aplicación web en React que consume una API pública de Pokémon.",
    tags: ["React", "JavaScript", "API REST"],
    repo: "https://github.com/Aldair-Desarrollador-de-Software/Pokemon-react",
  },
  {
    nombre: "Extracción de bases de datos SQL",
    desc: "Scripts en Python para extraer y trabajar con datos de bases de datos SQL.",
    tags: ["Python", "SQL", "Automatización"],
    repo: "https://github.com/Aldair-Desarrollador-de-Software/Extraccion-de-bases-de-datos-SQL",
  },
  {
    nombre: "Bloc de notas",
    desc: "Aplicación de notas hecha con JavaScript.",
    tags: ["JavaScript", "DOM"],
    repo: "https://github.com/Aldair-Desarrollador-de-Software/Block-Notas",
  },
  {
    nombre: "Login",
    desc: "Pantalla de inicio de sesión con HTML y CSS.",
    tags: ["HTML", "CSS"],
    repo: "https://github.com/Aldair-Desarrollador-de-Software/Login",
  },
  {
    nombre: "Juego de dados",
    desc: "Juego interactivo de dados para el navegador.",
    tags: ["HTML", "JavaScript"],
    repo: "https://github.com/Aldair-Desarrollador-de-Software/Juego-de-dados",
  },
];

export const formacion = [
  { t: "Ingeniería en Software y Sistemas Computacionales", d: "Universidad Interamericana para el Desarrollo (UNID)" },
  { t: "Técnico en Programación", d: "Cetis 111 · Titulado" },
  { t: "Certificaciones", d: "Programación, redes, ciberseguridad, electrónica y Office 365" },
  { t: "Idiomas", d: "Inglés nivel intermedio" },
];

export const experiencia = [
  { t: "Vendedor · Elektra", f: "2025", d: "Ventas y atención al cliente." },
  { t: "Repartidor · Coca-Cola FEMSA", f: "2023 – 2024", d: "Reparto por ruta." },
  { t: "Cajero · Soriana", f: "2021 – 2022", d: "Manejo de efectivo y cobro en punto de venta." },
];
