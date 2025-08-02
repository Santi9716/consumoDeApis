let divContainer = document.getElementById('divContainer');
let button = document.getElementById('button');

button.addEventListener('click', () => {
    apiExterna();
});

async function apiExterna() {
    let url = "https://jsonplaceholder.typicode.com/photos";
    try {
        let respuesta = await fetch(url);
        let data = await respuesta.json();
        // Limpiar el contenedor antes de mostrar nuevas imágenes
        divContainer.innerHTML = "";
        // Mostrar solo las primeras 5 imágenes para no saturar la página
        data.slice(0, 5).forEach((u) => {
            divContainer.innerHTML += `
                <div class="card m-2" style="width: 12rem; display: inline-block;">
                    <img src="${u.thumbnailUrl}" class="card-img-top" alt="${u.title}">
                    <div class="card-body">
                        <p class="card-text">${u.id}</p>
                        <p class="card-text">${u.url}</p>
                    </div>
                </div>
            `;
        });
    } catch (error) {
        console.error('Error al buscar la API:', error);
        divContainer.innerHTML = "<p class='text-danger'>No se pudieron cargar las imágenes.</p>";
    }
}



