//objeto con todos los gimnasios
const gimnasios = {
    gimnasio1: () => ({id : 1,nombre : 'Gimnasio1',ciudad: 'Talavera de LA Reina',actividades: []}),//objeto con todos los datos
    gimnasio2: () => ({id : 1,nombre : 'Gimnasio2',ciudad: 'Talavera de LA Reina',actividades: []}),
    gimnasio3: () => ({id : 3,nombre : 'Gimnasio3',ciudad: 'Talavera de LA Reina',actividades: []}),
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
document.addEventListener("DOMContentLoaded",quitarMenu)

//funcion que hace el menu visible
function mostrarMenu(gimnasio){
    console.log(gimnasio.nombre)
    formulario = document.getElementById('formularioDiv')
    //para que el formulario aparezca
    formulario.style.visibility = "visible"
    titulo.textContent = gimnasio.nombre
}
//funcion que hace el menu invisible
function quitarMenu(){
    formulario = document.getElementById('formularioDiv')
    formulario.style.visibility = 'hidden'
  
}