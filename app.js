let listaInscripciones = []
let indiceEdicion = null

const nombreInput = document.getElementById("nombrePersona")
const actividadInput = document.getElementById("actividadSeleccionada")
const botonGuardar = document.getElementById("botonGuardar")
const tabla = document.getElementById("cuerpoTablaInscripciones")

botonGuardar.addEventListener("click", guardarInscripcion)

function guardarInscripcion() {
    const nombre = nombreInput.value.trim()
    const actividad = actividadInput.value
    const turno = document.querySelector("input[name='turnoActividad']:checked")

    if (nombre === "" || actividad === "" || !turno) {
        alert("Todos los campos son obligatorios")
        return
    }

    const nueva = {
        nombre,
        actividad,
        turno: turno.value
    }

    if (indiceEdicion === null) {
        listaInscripciones.push(nueva)
    } else {
        listaInscripciones[indiceEdicion] = nueva
        indiceEdicion = null
    }

    limpiarFormulario()
    mostrarInscripciones()
}

function mostrarInscripciones() {
    tabla.innerHTML = ""

    listaInscripciones.forEach((item, index) => {
        tabla.innerHTML += `
        <tr>
            <td>${item.nombre}</td>
            <td>${item.actividad}</td>
            <td>${item.turno}</td>
            <td>
                <button class="btn btn-warning btn-sm" onclick="editar(${index})">Editar</button>
                <button class="btn btn-danger btn-sm" onclick="borrar(${index})">Borrar</button>
            </td>
        </tr>
        `
    })
}

function borrar(index) {
    listaInscripciones.splice(index, 1)
    mostrarInscripciones()
}

function editar(index) {
    const item = listaInscripciones[index]

    nombreInput.value = item.nombre
    actividadInput.value = item.actividad

    document.querySelectorAll("input[name='turnoActividad']").forEach(r => {
        r.checked = (r.value === item.turno)
    })

    indiceEdicion = index
}

function limpiarFormulario() {
    nombreInput.value = ""
    actividadInput.value = ""
    document.querySelectorAll("input[name='turnoActividad']").forEach(r => r.checked = false)
}