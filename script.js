const URL_API = 'https://rickandmortyapi.com/api/character';

async function cargarPersonajes() {
    const contenedor = document.getElementById('contenedor');
    contenedor.innerHTML = '<p class="cargando">⏳ Cargando datos...</p>';

    try {
        // 1. Realizar solicitud HTTP a la API
        const respuesta = await fetch(URL_API);

        if (!respuesta.ok) throw new Error('Error al conectar con la API');

        // 2. Convertir respuesta a formato JSON
        const datos = await respuesta.json();
        const personajes = datos.results;

        // 3. Mostrar en consola para verificar
        console.log('✅ Datos obtenidos correctamente:', personajes);

        // 4. Renderizar en la página
        mostrarPersonajes(personajes);

    } catch (error) {
        console.error('❌ Error:', error);
        contenedor.innerHTML = `<p style="color:red; text-align:center;">❌ No se pudieron cargar los datos: ${error.message}</p>`;
    }
}

function mostrarPersonajes(lista) {
    const contenedor = document.getElementById('contenedor');
    contenedor.innerHTML = '';

    lista.forEach(personaje => {
        contenedor.innerHTML += `
            <div class="card">
                <img src="${personaje.image}" alt="${personaje.name}">
                <div class="info">
                    <h3>${personaje.name}</h3>
                    <p><strong>Estado:</strong> ${personaje.status}</p>
                    <p><strong>Especie:</strong> ${personaje.species}</p>
                    <p><strong>Origen:</strong> ${personaje.origin.name}</p>
                </div>
            </div>
        `;
    });
}
