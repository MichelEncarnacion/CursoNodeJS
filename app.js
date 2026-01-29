import express from "express";
import path from "path"; // para que pueda acceder a los archivos estaticos
import { fileURLToPath } from "url"; // {} las llaves son para importar solo una funcion
import hbs from "hbs"; // importa el motor de plantillas

// variables globales

// __filename y __dirname son variables globales que me permiten acceder a la ruta del archivo
const __filename = fileURLToPath(import.meta.url); //convierte la url del archivo en una ruta
const __dirname = path.dirname(__filename); //obtiene el nombre del directorio

const app = express();
const port = 8080;

app.use(express.static("public")); // para que pueda acceder a los archivos estaticos
//vista
app.set("view engine", "hbs"); // le dice a express que vamos a usar hbs como motor de plantillas
hbs.registerPartials(path.join(__dirname, "views", "partials"));

//controladores
app.get("/", (request, response) => {
  response.render("home", {
    titulo: "Curso de Node.js",
    nombre: "Michel Encarnacion",
  });
});

app.get("/elements", (request, response) => {
  response.render("elements", {
    titulo: "Elements",
    nombre: "Michel Encarnacion",
  });
});

app.get("/generic", (request, response) => {
  response.render("generic", {
    titulo: "Generic",
    nombre: "Michel Encarnacion",
  });
});

app.get(/.*/, (request, response) => {
  response.status(404).sendFile(path.join(__dirname, "public", "404.html")); //envia el archivo 404.html
});

app.listen(port, () => {
  console.log(`Escuchando el puerto ${port}`);
});
