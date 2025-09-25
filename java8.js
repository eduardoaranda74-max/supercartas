var boton_mas = document.getElementById('mas')

function masideas() {
    boton_mas.style.display = 'block'
}


function elegirnum() {
    var numero = prompt('Elige un numero (1) (2) (3) (4) (5) para saber cual es tu regalo!!! ')

    if(numero == 1) {

        var imagenNueva = document.createElement('img')
        imagenNueva.src = 'imagenes12/Gardel.png';
        document.getElementById('reg1').appendChild(imagenNueva)

    }

    if(numero == 2) {
      
        var imagenNueva = document.createElement('img')
        imagenNueva.src = 'imagenes12/diego.png';
        document.getElementById('reg2').appendChild(imagenNueva)
    
    }

    if(numero == 3) {

        var imagenNueva = document.createElement('img')
        imagenNueva.src = 'imagenes12/rango.png';
        document.getElementById('reg3').appendChild(imagenNueva)
    

    }

    if(numero == 4) {

        var imagenNueva = document.createElement('img')
        imagenNueva.src = 'imagenes12/messi.png';
        document.getElementById('reg4').appendChild(imagenNueva)
    

    }

    if(numero == 5) {

        var imagenNueva = document.createElement('img')
        imagenNueva.src = 'imagenes12/clint.png';
        document.getElementById('reg5').appendChild(imagenNueva)
    

    }

}
