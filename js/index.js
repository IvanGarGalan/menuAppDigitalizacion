
let boton = document.getElementById("boton1")
let botonQuitar = document.getElementById('botonQuitar')

boton.addEventListener("click",mostrarMenu)
botonQuitar.addEventListener('click',quitarMenu)
document.addEventListener("DOMContentLoaded",quitarMenu)

//funcion que hace el menu visible
function mostrarMenu(){
    formulario = document.getElementById('formularioDiv')
    //let boton = document.getElementById("boton1")
    console.log("Hola mundo")
    //para que el formulario aparezca y desaparezca
    formulario.style.visibility = "visible"
}
//funcion que hace el menu invisible
function quitarMenu(){
    formulario = document.getElementById('formularioDiv')
    if (formulario.style.visibility = 'visible') {
        formulario.style.visibility = 'hidden'
    }
}