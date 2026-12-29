// academia.exeal.com, la antigua academia en Thinkific, lleva a la página pública de cada curso, en aprende.exeal.com.
// 302 y no 301: los navegadores recuerdan un 301 y un destino equivocado ya no se podría corregir.
export const ACADEMIA_HOST = "academia.exeal.com";
const CAMPUS = "https://campus.exeal.com"; // la portada: quien venía a entrar, entra
const APRENDE = "https://aprende.exeal.com";

// Curso público: los nombres antiguos que llevan a él. Las direcciones de academia.exeal.com ya no
// crecen: un curso nuevo no hace falta aquí.
const COURSES = {
  "10-pasos-para-mejorar-tu-codigo-hoy": ["object-calisthenics"],
  "a-prueba-de-fallos-tests-automaticos": ["testing-automatico", "a-prueba-de-fallos"],
  "apis-rest-para-produccion": ["web-apis"],
  "buenas-practicas-de-programacion": [],
  "ciberseguridad-para-developers": [],
  "curso-de-csharp-y-net": [],
  "de-commit-a-produccion": [],
  "de-developer-a-arquitecto": [],
  "domina-tu-entorno-de-desarrollo": ["productividad-con-el-ide"],
  "economia-del-software": [],
  "enriquece-tu-dominio": [],
  "fundamentos-de-docker": [],
  "git-desde-la-consola": [],
  "hazte-un-hueco": [],
  "java-primeros-pasos": [],
  "liderar-un-equipo-tecnico": [],
  "mas-alla-del-codigo": [
    "code-smells",
    "principios-solid-y-mas-alla",
    "patrones-de-diseno",
    "object-oriented-design",
    "curso-avanzado-de-diseno-de-software",
    "curso-avanzado-de-diseno-de-software-en-java",
    "curso-avanzado-diseño-software-csharp",
  ],
  "masterclass-arquitectura-hexagonal": [],
  "mentalidad-exealente": [],
  "productos-con-impacto": [],
  "programar-en-equipo": [],
  refactorizacion: [],
  "rescata-tu-proyecto-legacy": ["rescata-tu-proyecto"],
  "tdd-en-el-mundo-real": [
    "introduccion-a-test-driven-development",
    "old-introduccion-a-test-driven-development",
    "tdd-paso-a-paso",
    "taller-de-outside-in-tdd",
    "diseno-outside-in",
  ],
  "web-de-punta-a-punta": [],
};

// Fue un curso; hoy cada kata tiene su página.
const KATAS = "practica-con-katas";

const CURRENT = new Map(Object.entries({ ...COURSES, [KATAS]: [] }).flatMap(([slug, old]) => [slug, ...old].map((name) => [name, slug])));

// /courses/<curso>[/...] y /courses/take/<curso>[/...], la de una lección. Undefined si no nombra un curso público.
const courseIn = (path) => {
  const [, name] = path.match(/^\/courses\/(?:take\/)?([^/]+)/) ?? [];
  if (!name) return undefined;
  try {
    return CURRENT.get(decodeURIComponent(name).normalize("NFC").toLowerCase());
  } catch {
    return undefined; // un % mal escrito
  }
};

export const academiaTarget = (url) => {
  const slug = courseIn(url.pathname);
  const target = slug === KATAS ? new URL("/katas/", APRENDE) : slug ? new URL(`/cursos/${slug}/`, APRENDE) : new URL("/", CAMPUS);
  // Solo los utm: el campus y aprende leen otros parámetros suyos, como los del login o el nivel.
  for (const [key, value] of url.searchParams) if (key.startsWith("utm_")) target.searchParams.append(key, value);
  return target.toString();
};
