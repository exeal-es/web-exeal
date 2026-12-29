// Todas las direcciones conocidas de academia.exeal.com y adónde lleva cada una.
//   node --test redirects/*.test.mjs
//   ACADEMIA_LIVE=1 node --test redirects/*.test.mjs   # lo mismo, preguntando a producción
import assert from "node:assert/strict";
import { test } from "node:test";
import { onRequest } from "../functions/_middleware.js";

const PORTADA = "https://campus.exeal.com/";
const curso = (slug) => `https://aprende.exeal.com/cursos/${slug}/`;
const WEB = Symbol("la propia web, sin redirigir");

const live = process.env.ACADEMIA_LIVE === "1";

const visit = (address) =>
  live
    ? fetch(address, { method: "HEAD", redirect: "manual" })
    : onRequest({ request: new Request(address), next: () => WEB });

const leadsTo = (address, expected) =>
  test(`${address} -> ${expected}`, async () => {
    const response = await visit(address);
    assert.equal(response.status, 302);
    assert.equal(response.headers.get("location"), expected);
  });

const academia = (paths) => {
  for (const [path, expected] of Object.entries(paths)) leadsTo(`https://academia.exeal.com${path}`, expected);
};

// Cursos que siguen con el mismo nombre.
for (const slug of [
  "10-pasos-para-mejorar-tu-codigo-hoy",
  "a-prueba-de-fallos-tests-automaticos",
  "apis-rest-para-produccion",
  "buenas-practicas-de-programacion",
  "ciberseguridad-para-developers",
  "curso-de-csharp-y-net",
  "de-commit-a-produccion",
  "de-developer-a-arquitecto",
  "domina-tu-entorno-de-desarrollo",
  "economia-del-software",
  "enriquece-tu-dominio",
  "fundamentos-de-docker",
  "git-desde-la-consola",
  "hazte-un-hueco",
  "java-primeros-pasos",
  "liderar-un-equipo-tecnico",
  "mas-alla-del-codigo",
  "masterclass-arquitectura-hexagonal",
  "mentalidad-exealente",
  "productos-con-impacto",
  "programar-en-equipo",
  "refactorizacion",
  "rescata-tu-proyecto-legacy",
  "tdd-en-el-mundo-real",
  "web-de-punta-a-punta",
]) {
  academia({ [`/courses/${slug}`]: curso(slug) });
}

academia({ "/courses/practica-con-katas": "https://aprende.exeal.com/katas/" });

// Cursos que cambiaron de nombre o que ahora son parte de otro.
academia({
  "/courses/introduccion-a-test-driven-development": curso("tdd-en-el-mundo-real"),
  "/courses/OLD-introduccion-a-test-driven-development": curso("tdd-en-el-mundo-real"),
  "/courses/tdd-paso-a-paso": curso("tdd-en-el-mundo-real"),
  "/courses/taller-de-outside-in-tdd": curso("tdd-en-el-mundo-real"),
  "/courses/diseno-outside-in": curso("tdd-en-el-mundo-real"),
  "/courses/object-calisthenics": curso("10-pasos-para-mejorar-tu-codigo-hoy"),
  "/courses/productividad-con-el-ide": curso("domina-tu-entorno-de-desarrollo"),
  "/courses/testing-automatico": curso("a-prueba-de-fallos-tests-automaticos"),
  "/courses/a-prueba-de-fallos": curso("a-prueba-de-fallos-tests-automaticos"),
  "/courses/web-apis": curso("apis-rest-para-produccion"),
  "/courses/rescata-tu-proyecto": curso("rescata-tu-proyecto-legacy"),
  "/courses/code-smells": curso("mas-alla-del-codigo"),
  "/courses/principios-solid-y-mas-alla": curso("mas-alla-del-codigo"),
  "/courses/patrones-de-diseno": curso("mas-alla-del-codigo"),
  "/courses/object-oriented-design": curso("mas-alla-del-codigo"),
  "/courses/curso-avanzado-de-diseno-de-software": curso("mas-alla-del-codigo"),
  "/courses/curso-avanzado-de-diseno-de-software-en-java": curso("mas-alla-del-codigo"),
  "/courses/curso-avanzado-dise%C3%B1o-software-csharp": curso("mas-alla-del-codigo"),
});

// Cursos sin sucesor, y todo lo que no nombra un curso.
for (const path of [
  "/courses/bootcamp-de-buenas-practicas",
  "/courses/curso-de-onboarding",
  "/courses/ddd-fundamentals",
  "/courses/de-idea-a-produccion",
  "/courses/desarrollo-agil-de-software",
  "/courses/fundamentos-de-orientacion-a-objetos",
  "/courses/Lab",
  "/courses/lider-desarrollador",
  "/courses/master-arquitecto",
  "/courses/onboarding-academia",
  "/courses/onboarding-bootcamp-de-buenas-practicas-de-desarrollo",
  "/courses/pilares-del-software",
  "/courses/pilares-del-software-proxima-edicion",
  "/courses/sesiones-en-directo",
  "/",
  "/collections",
  "/collections/courses",
  "/collections/nivel-1-primeros-pasos",
  "/collections/nivel-2-el-sistema",
  "/collections/nivel-3-especializacion",
  "/pages/terms",
  "/enrollments",
  "/enroll/3209522?price_id=4235954",
  "/enroll/3209522?price_id=4097710",
  "/enroll/3360975?price_id=4267678",
  "/enroll/3360976?price_id=4267675",
  "/enroll/3360982?price_id=4267685",
  "/enroll/3360984?price_id=4267689",
  "/enroll/3360987?price_id=4267694",
  "/enroll/3360990?price_id=4267703",
  "/enroll/3372757?price_id=4313779",
  "/users/sign_in",
  "/patterns/finito/",
  "/courses",
  "/courses/",
  "/courses/take",
  "/courses/no-existe",
  "/courses/constructor",
]) {
  academia({ [path]: PORTADA });
}

// Un curso nombrado en una ruta más larga, o escrito de otra forma.
academia({
  "/courses/refactorizacion/": curso("refactorizacion"),
  "/courses/Refactorizacion": curso("refactorizacion"),
  "/courses/take/refactorizacion": curso("refactorizacion"),
  "/courses/take/refactorizacion/lessons/27384950-que-es-refactorizar": curso("refactorizacion"),
  "/courses/take/tdd-paso-a-paso/texts/27384950-antes-de-comenzar": curso("tdd-en-el-mundo-real"),
  "/courses/take/lider-desarrollador/lessons/1-hola": PORTADA,
});

// De los parámetros pasan los utm, y solo ellos: el campus tiene los suyos (los del login, por ejemplo).
academia({
  "/courses/web-apis?utm_source=exeal.com&utm_campaign=c%C3%B3digo+limpio&code=x&state=y":
    `${curso("apis-rest-para-produccion")}?utm_source=exeal.com&utm_campaign=c%C3%B3digo+limpio`,
  "/enroll/3372757?price_id=4280871&utm_source=exeal.com&utm_medium=website&utm_campaign=pilares_del_software_sept25&utm_content=curso":
    `${PORTADA}?utm_source=exeal.com&utm_medium=website&utm_campaign=pilares_del_software_sept25&utm_content=curso`,
});

if (!live) {
  // Un % mal escrito: en producción puede rechazarlo Cloudflare antes de llegar a la función.
  academia({ "/courses/%E0%A4%A": PORTADA });

  // Los demás dominios de la web siguen igual.
  test("www y las previews no se redirigen", async () => {
    for (const address of ["https://www.exeal.com/courses/refactorizacion", "https://rama.web-exeal.pages.dev/"]) {
      assert.equal(await visit(address), WEB);
    }
  });

  for (const [address, expected] of Object.entries({
    "https://exeal.com/blog/?a=1": "https://www.exeal.com/blog/?a=1",
    "https://www.exeal.com/patterns/finito/": "https://www.exeal.com/patrones/finito/",
    "https://patterns.exeal.com/tags/ia/": "https://www.exeal.com/tags/ia/",
  })) {
    test(`${address} -> ${expected}`, async () => {
      const response = await visit(address);
      assert.equal(response.status, 301);
      assert.equal(response.headers.get("location"), expected);
    });
  }
}
