//objeto con todos los gimnasios
const gimnasios = {
  gimnasio1: () => ({ id: 1, nombre: 'Polideportivo', ciudad: 'Talavera de La Reina', actividades: ['Natación', 'Baloncesto', 'Fútbol Sala', 'Atletismo', 'Balonmano'] }),
  gimnasio2: () => ({ id: 2, nombre: 'Thunderbox', ciudad: 'Talavera de La Reina', actividades: ['Boxeo', 'Muay Thai', 'MMA', 'Kickboxing', 'CrossFit'] }),
  gimnasio3: () => ({ id: 3, nombre: 'Basic Fit', ciudad: 'Talavera de La Reina', actividades: ['Musculación', 'Yoga', 'Pilates', 'Spinning', 'Zumba'] }),
}

let botones = document.querySelectorAll('.botonMenu')
let botonQuitar = document.getElementById('botonQuitar')
let titulo = document.getElementById('gym')
let formulario = document.getElementById('formularioDiv')

botones.forEach(boton => {
  boton.addEventListener('click', function () {
    let botonElegido = this.dataset.action
    let datosGimnasio = gimnasios[botonElegido]()
    mostrarMenu(datosGimnasio)
  })
})

botonQuitar.addEventListener('click', quitarMenu)

function mostrarMenu(gimnasio) {
  // Reinicia la animación si ya estaba visible
  formulario.classList.remove('visible')
  void formulario.offsetWidth // fuerza reflow para reiniciar el keyframe

  titulo.textContent = gimnasio.nombre

  let select = document.getElementById('actividad')
  select.innerHTML = ''
  gimnasio.actividades.forEach(actividad => {
    let opcion = document.createElement('option')
    opcion.value = actividad
    opcion.textContent = actividad
    select.appendChild(opcion)
  })

  formulario.classList.add('visible')
}

function quitarMenu() {
  formulario.classList.remove('visible')
}

quitarMenu()