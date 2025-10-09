const contenedor = document.getElementById('contenedor');
const buttonInfo = document.getElementById('cargarInfo');

function showMenu() {

    fetch("menu.json")
        .then(response => response.json())
        .then(menu => {
            menu.forEach(plato => {
                const containerPlatillo = document.createElement('div');
                containerPlatillo.innerHTML = `Platillo: ${plato.platillo} \n Precio: ${plato.precio} \n Tipo: ${plato.tipo}`
                contenedor.appendChild(containerPlatillo)
            });
        })
        .catch(error => {
            contenedor.textContent = 'Ha habido un error en la obtencion de la informacion'
        })

}
buttonInfo.addEventListener('click', showMenu)