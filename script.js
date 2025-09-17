let datos = [];

// Agregar alumno
function agregarAlumno() {
  let nombre = document.getElementById("nombreAlumno").value;
  let cedula = document.getElementById("cedulaAlumno").value;
  let curso = document.getElementById("cursoAlumno").value;
  let turno = document.getElementById("turnoAlumno").value;

  if (nombre && cedula && curso) {
    datos.push({ tipo: "Alumno", nombre, cedula, detalle: curso + " - " + turno });
    actualizarTabla();
    limpiarCampos("Alumno");
  }
}

// Agregar docente
function agregarDocente() {
  let nombre = document.getElementById("nombreDocente").value;
  let cedula = document.getElementById("cedulaDocente").value;
  let turno = document.getElementById("turnoDocente").value;

  if (nombre && cedula) {
    datos.push({ tipo: "Docente", nombre, cedula, detalle: "Turno " + turno });
    actualizarTabla();
    limpiarCampos("Docente");
  }
}

// Actualizar tabla
function actualizarTabla() {
  let tabla = document.getElementById("tablaGeneral").getElementsByTagName("tbody")[0];
  tabla.innerHTML = "";
  datos.forEach(d => {
    let fila = `<tr>
                  <td>${d.tipo}</td>
                  <td>${d.nombre}</td>
                  <td>${d.cedula}</td>
                  <td>${d.detalle}</td>
                </tr>`;
    tabla.innerHTML += fila;
  });
}

// Buscar en la tabla
function buscar() {
  let filtro = document.getElementById("buscarInput").value.toLowerCase();
  let filas = document.querySelectorAll("#tablaGeneral tbody tr");

  filas.forEach(fila => {
    let texto = fila.innerText.toLowerCase();
    fila.style.display = texto.includes(filtro) ? "" : "none";
  });
}

// Limpiar inputs
function limpiarCampos(tipo) {
  if (tipo === "Alumno") {
    document.getElementById("nombreAlumno").value = "";
    document.getElementById("cedulaAlumno").value = "";
    document.getElementById("cursoAlumno").value = "";
  } else {
    document.getElementById("nombreDocente").value = "";
    document.getElementById("cedulaDocente").value = "";
  }
}
