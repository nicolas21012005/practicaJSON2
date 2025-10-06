const buttonInfo = document.getElementById('cargarInfo')

function cargarMenu() {

    fetch("menu.json")
        .then(response => response.json())
        .then(menu => {
            console.log('los datos han sido traidos con exito')
            menu.forEach(plato => {
                console.log(`Platillo: ${plato.platillo} \n Precio: ${plato.precio} \n Tipo: ${plato.tipo}`)
            });
        })
        .catch(error => {
            console.error('Ha habido un error en la traida de la informacion', error)
        })
}

buttonInfo.addEventListener('click', cargarMenu)