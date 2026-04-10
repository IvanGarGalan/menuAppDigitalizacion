
let botones = document.querySelectorAll('.botonMenu')
let botonQuitar = document.getElementById('botonQuitar')

//array que le da cada boton la funcion de mostrar el menu
botones.forEach(boton =>{
    boton.addEventListener('click',mostrarMenu)
})

botonQuitar.addEventListener('click',quitarMenu)
document.addEventListener("DOMContentLoaded",quitarMenu)

//funcion que hace el menu visible
function mostrarMenu(){
    formulario = document.getElementById('formularioDiv')
    //para que el formulario aparezca
    formulario.style.visibility = "visible"
}
//funcion que hace el menu invisible
function quitarMenu(){
    formulario = document.getElementById('formularioDiv')
    if (formulario.style.visibility = 'visible') {
        formulario.style.visibility = 'hidden'
    }
}