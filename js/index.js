//objeto con todos los gimnasios
const gimnasios = {
    gimnasio1: () => 'gimnasio1',
    gimnasio2: () => 'gimnasio2',
    gimnasio3: () => 'gimnasio3'
}

let botones = document.querySelectorAll('.botonMenu')
let botonQuitar = document.getElementById('botonQuitar')
let titulo = document.getElementById('gym')

//array que le da cada boton la funcion de mostrar el menu segun el gimnasio elegido
botones.forEach(boton =>{
    boton.addEventListener('click',function(){
        let botonElegido = this.dataset.action
        gimnasios[botonElegido]()
        mostrarMenu(botonElegido)

    })
})

botonQuitar.addEventListener('click',quitarMenu)
document.addEventListener("DOMContentLoaded",quitarMenu)

//funcion que hace el menu visible
function mostrarMenu(nombreGimnasio){
    console.log(nombreGimnasio)
    formulario = document.getElementById('formularioDiv')
    //para que el formulario aparezca
    formulario.style.visibility = "visible"
    titulo.textContent = nombreGimnasio
}
//funcion que hace el menu invisible
function quitarMenu(){
    formulario = document.getElementById('formularioDiv')
    formulario.style.visibility = 'hidden'
  
}