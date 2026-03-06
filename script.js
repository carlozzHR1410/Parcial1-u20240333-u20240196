// ---- NAVEGACION ENTRE SECCIONES ----
const navLinks = document.querySelectorAll('.nav-link');
const secciones = document.querySelectorAll('.seccion');

navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        // quitar clase activa de todos
        navLinks.forEach(l => l.classList.remove('active'));
        secciones.forEach(s => s.classList.remove('activa'));

        // activar la sección clickeada
        this.classList.add('active');
        const id = this.getAttribute('data-seccion');
        document.getElementById(id).classList.add('activa');

        // cerrar menu hamburguesa si estaba abierto
        document.getElementById('menu-toggle').checked = false;
    });
});

// ---- CONTADOR DE CURSOS ----
function actualizarContador() {
    const total = document.querySelectorAll('.tarjeta-curso').length;
    document.getElementById('contador').textContent = total;
}

// contar los que ya existen al cargar la página
actualizarContador();

// ---- ELIMINAR CURSO ----
function eliminarCurso(btn) {
    if (confirm('¿Eliminar este curso?')) {
        btn.closest('.tarjeta-curso').remove();
        actualizarContador();
    }
}

// ---- AGREGAR CURSO ----
document.getElementById('form-curso').addEventListener('submit', function(e) {
    e.preventDefault();

    const nombre   = document.getElementById('inp-nombre');
    const docente  = document.getElementById('inp-docente');
    const duracion = document.getElementById('inp-duracion');

    // limpiar errores anteriores
    document.getElementById('err-nombre').textContent   = '';
    document.getElementById('err-docente').textContent  = '';
    document.getElementById('err-duracion').textContent = '';

    // validaciones
    let valido = true;

    if (nombre.value.trim().length < 3) {
        document.getElementById('err-nombre').textContent = 'El nombre debe tener al menos 3 caracteres.';
        valido = false;
    }
    if (docente.value.trim().length < 5) {
        document.getElementById('err-docente').textContent = 'El docente debe tener al menos 5 caracteres.';
        valido = false;
    }
    if (duracion.value.trim() === '') {
        document.getElementById('err-duracion').textContent = 'La duración es obligatoria.';
        valido = false;
    }

    if (!valido) return;

    // crear tarjeta con createElement
    const tarjeta = document.createElement('div');
    tarjeta.classList.add('tarjeta-curso');

    tarjeta.innerHTML = `
        <div class="curso-header">
            <i class="fas fa-book"></i>
            <h4>${nombre.value.trim()}</h4>
        </div>
        <p><i class="fas fa-user"></i> ${docente.value.trim()}</p>
        <p><i class="fas fa-clock"></i> ${duracion.value.trim()}</p>
        <button class="btn-eliminar" onclick="eliminarCurso(this)">
            <i class="fas fa-trash"></i> Eliminar
        </button>
    `;

    // agregar la tarjeta al contenedor
    document.getElementById('lista-cursos').appendChild(tarjeta);

    // actualizar contador
    actualizarContador();

    // limpiar formulario
    this.reset();
});
