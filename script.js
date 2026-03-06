// ============================================================
// script.js — Lógica del Panel de Cursos UDO
// ============================================================

// ── Cursos de ejemplo que cargamos al inicio ──
// Son datos hardcodeados para que la página no aparezca vacía
const cursosIniciales = [
  { nombre: "Cálculo I",          docente: "Prof. Rodríguez",  duracion: "16 semanas" },
  { nombre: "Programación Web",   docente: "Prof. Martínez",   duracion: "12 semanas" },
  { nombre: "Física II",          docente: "Prof. Sanchez",    duracion: "16 semanas" },
  { nombre: "Base de Datos",      docente: "Prof. Herrera",    duracion: "10 semanas" },
];

// ── Referencias a los elementos del DOM ──
// Los buscamos una sola vez para no repetir querySelector
const listaCursos = document.getElementById("lista-cursos");
const contadorEl  = document.getElementById("contador");

// ── Al cargar la página, insertamos los cursos iniciales ──
window.onload = function () {
  cursosIniciales.forEach(function (c) {
    crearTarjeta(c.nombre, c.docente, c.duracion);
  });
};

// ============================================================
// FUNCIÓN: mostrarSeccion(id)
// Muestra la sección que el usuario clickeó y oculta las demás
// Se llama desde los onclick del nav en el HTML
// ============================================================
function mostrarSeccion(id) {
  // Tomamos todas las secciones y las ocultamos
  var secciones = document.querySelectorAll(".seccion");
  secciones.forEach(function (s) {
    s.classList.add("oculto");
  });

  // Mostramos solo la que nos pidieron
  document.getElementById(id).classList.remove("oculto");

  // Actualizamos el enlace activo en el nav
  var links = document.querySelectorAll(".nav-link");
  links.forEach(function (link) {
    link.classList.remove("activo");
  });

  // El enlace cuyo onclick contiene el id recibe la clase activo
  links.forEach(function (link) {
    if (link.getAttribute("onclick").includes(id)) {
      link.classList.add("activo");
    }
  });
}

// ============================================================
// FUNCIÓN: actualizarContador()
// Cuenta cuántas tarjetas hay y actualiza el badge
// ============================================================
function actualizarContador() {
  var total = listaCursos.querySelectorAll(".tarjeta").length;
  contadorEl.textContent = total + " curso" + (total !== 1 ? "s" : "");
}

// ============================================================
// FUNCIÓN: crearTarjeta(nombre, docente, duracion)
// Construye una tarjeta con createElement y la agrega a la lista
// ============================================================
function crearTarjeta(nombre, docente, duracion) {

  // Creamos el contenedor principal de la tarjeta
  var tarjeta = document.createElement("div");
  tarjeta.classList.add("tarjeta");

  // Título del curso
  var titulo = document.createElement("h4");
  titulo.textContent = nombre;

  // Datos del docente
  var pDocente = document.createElement("p");
  pDocente.innerHTML = '<i class="fa-solid fa-chalkboard-user"></i> ' + docente;

  // Duración del curso
  var pDuracion = document.createElement("p");
  pDuracion.innerHTML = '<i class="fa-solid fa-clock"></i> ' + duracion;

  // Botón de eliminar
  var btnEliminar = document.createElement("button");
  btnEliminar.classList.add("btn-eliminar");
  btnEliminar.innerHTML = '<i class="fa-solid fa-trash"></i> Eliminar';

  // Al hacer clic en eliminar, borramos la tarjeta y actualizamos el contador
  btnEliminar.addEventListener("click", function () {
    tarjeta.remove();         // remove() elimina el nodo del DOM
    actualizarContador();     // actualizamos el número
  });

  // Ensamblamos la tarjeta: appendchild agrega cada elemento adentro
  tarjeta.appendChild(titulo);
  tarjeta.appendChild(pDocente);
  tarjeta.appendChild(pDuracion);
  tarjeta.appendChild(btnEliminar);

  // Finalmente la pegamos en la lista de cursos
  listaCursos.appendChild(tarjeta);

  // Cada vez que creamos una tarjeta, actualizamos el contador
  actualizarContador();
}

// ============================================================
// FUNCIÓN: agregarCurso()
// Valida el formulario y llama a crearTarjeta si todo está bien
// Se llama desde el onclick del botón en el HTML
// ============================================================
function agregarCurso() {

  // Leemos los valores de los campos
  var nombre   = document.getElementById("nombre-curso").value.trim();
  var docente  = document.getElementById("docente").value.trim();
  var duracion = document.getElementById("duracion").value.trim();

  // Limpiamos mensajes de error anteriores
  document.getElementById("err-nombre").textContent  = "";
  document.getElementById("err-docente").textContent = "";
  document.getElementById("err-duracion").textContent = "";

  // Flag para saber si todo salió bien
  var valido = true;

  // Validación del nombre (obligatorio y mínimo 3 caracteres)
  if (nombre.length < 3) {
    document.getElementById("err-nombre").textContent = "⚠ El nombre debe tener al menos 3 caracteres.";
    valido = false;
  }

  // Validación del docente (obligatorio y mínimo 5 caracteres)
  if (docente.length < 5) {
    document.getElementById("err-docente").textContent = "⚠ El nombre del docente debe tener al menos 5 caracteres.";
    valido = false;
  }

  // Validación de duración (no puede estar vacío)
  if (duracion === "") {
    document.getElementById("err-duracion").textContent = "⚠ La duración es obligatoria.";
    valido = false;
  }

  // Si alguna validación falló, no seguimos
  if (!valido) return;

  // Todo correcto: creamos la tarjeta
  crearTarjeta(nombre, docente, duracion);

  // Limpiamos el formulario para el próximo uso
  document.getElementById("nombre-curso").value = "";
  document.getElementById("docente").value      = "";
  document.getElementById("duracion").value     = "";
}
