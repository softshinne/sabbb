function saludar (){
    alert(`hi, bienvenidoop`)
}

//vald form
const form= document.getElementById(`ContactForm`)
form.addEventListener(`submit`, function(event){
    const nombre=document.getElementById(`nombre`).value
    const email=document.getElementById(`email`).value

    if (nombre===``){
        alert(`por favor, digita el nombre.`)
    }
    if (email===``){
        alert(`por favor, digita el email.`)
        return
    }
    event.preventDefault()
    alert(`datos enviados correctamente!`)
})
 
