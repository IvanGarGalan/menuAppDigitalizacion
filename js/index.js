//objeto con todos los gimnasios
const gimnasios = {
    gimnasio1: () => ({id : 1,nombre : 'Polideportivo',ciudad: 'Talavera de La Reina',actividades: ['Natación', 'Baloncesto', 'Fútbol Sala', 'Atletismo', 'Balonmano']}),//objeto con todos los datos
    gimnasio2: () => ({id : 1,nombre : 'Thunderbox',ciudad: 'Talavera de La Reina',actividades: ['Boxeo', 'Muay Thai', 'MMA', 'Kickboxing', 'CrossFit']}),
    gimnasio3: () => ({id : 3,nombre : 'Basic Fit',ciudad: 'Talavera de La Reina',actividades: ['Musculación', 'Yoga', 'Pilates', 'Spinning', 'Zumba']}),
}

let botones = document.querySelectorAll('.botonMenu')
let botonQuitar = document.getElementById('botonQuitar')
let titulo = document.getElementById('gym')

//array que le da cada boton la funcion de mostrar el menu segun el gimnasio elegido
botones.forEach(boton =>{
    boton.addEventListener('click',function(){
        let botonElegido = this.dataset.action
        let datosGimnasio = gimnasios[botonElegido]()
        mostrarMenu(datosGimnasio)

    })
})

botonQuitar.addEventListener('click',quitarMenu)

//funcion que hace el menu visible
function mostrarMenu(gimnasio){
    console.log(gimnasio.nombre)
    formulario = document.getElementById('formularioDiv')
    //para que el formulario aparezca
    formulario.style.visibility = "visible"
    titulo.textContent = gimnasio.nombre
    //para poner las opciones del select
    let select = document.getElementById('actividad')
    //cada vez que se elige uno nuevo,se borra
    select.innerHTML = ''
    gimnasio.actividades.forEach(actividad =>{
        let opcion = document.createElement('option')
        opcion.value = actividad
        opcion.textContent = actividad
        select.appendChild(opcion)
    })
}
//funcion que hace el menu invisible
function quitarMenu(){
    formulario = document.getElementById('formularioDiv')
    formulario.style.visibility = 'hidden'
  
}

quitarMenu()