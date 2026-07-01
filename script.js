// Escuchamos el click del botón para actualizar los datos asíncronamente
document.getElementById('btn-cargar').addEventListener('click', cargarNoticias);

function cargarNoticias() {
    const contenedor = document.getElementById('contenedor-noticias');
    contenedor.innerHTML = '<p class="mensaje-estado">Buscando nuevas actualizaciones...</p>';

    // Petición Fetch AJAX a la API externa
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
        .then(response => {
            if (!response.ok) {
                throw new Error(`Error en el servidor (Código: ${response.status})`);
            }
            return response.json(); 
        })
        .then(data => {
            if (!data || data.length === 0) {
                contenedor.innerHTML = '<p class="mensaje-estado" style="color: #e67e22;">No hay noticias disponibles.</p>';
                return;
            }
            mostrarNoticias(data); 
        })
        .catch(error => {
            console.error('Hubo un problema con la petición AJAX:', error);
            contenedor.innerHTML = `
                <div style="text-align: center; color: #c0392b; background-color: #fce4d6; padding: 15px; border-radius: 8px; margin-top: 20px;">
                    <p style="font-weight: bold; margin: 0;">El servicio de noticias no está disponible temporalmente.</p>
                    <p style="font-size: 13px; margin: 5px 0 0 0;">Detalle: ${error.message}</p>
                </div>
            `;
        });
}

function mostrarNoticias(noticias) {
    const contenedor = document.getElementById('contenedor-noticias');
    contenedor.innerHTML = ''; 

    noticias.forEach(noticia => {
        const tarjeta = document.createElement('article');
        tarjeta.className = 'noticia-card';

        // Estructura interna con clase específica para capturar el click en el título
        tarjeta.innerHTML = `
            <img src="https://picsum.photos/id/${noticia.id}/300/200" alt="Imagen de noticia" width="150" height="100">
            <div class="noticia-info">
                <h2 class="noticia-titulo">${noticia.title}</h2>
                <div class="noticia-meta">Publicación ID: #00${noticia.id} | Autor: Usuario ${noticia.userId}</div>
                <p class="noticia-cuerpo">${noticia.body.substring(0, 60)}...</p>
            </div>
        `;

        // Dinamismo: Agregar evento clic directamente al título de esta tarjeta
        const tituloElemento = tarjeta.querySelector('.noticia-titulo');
        tituloElemento.addEventListener('click', () => {
            abrirModalNoticia(noticia);
        });

        contenedor.appendChild(tarjeta);
    });
}

// Funciones para controlar la Ventana Modal
function abrirModalNoticia(noticia) {
    const modal = document.getElementById('modal-noticia');
    
    // Inyectamos los datos completos de la noticia seleccionada dentro del modal
    document.getElementById('modal-titulo').innerText = noticia.title;
    document.getElementById('modal-meta').innerText = `Publicación ID: #00${noticia.id} | Autor: Usuario ${noticia.userId}`;
    document.getElementById('modal-cuerpo').innerText = noticia.body + ". Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum ut elementum ante, ac luctus diam.";

    modal.style.display = 'block'; // Mostramos el modal
}

// Lógica para cerrar el modal al presionar la 'X' o fuera de la ventana
document.querySelector('.btn-cerrar').addEventListener('click', () => {
    document.getElementById('modal-noticia').style.display = 'none';
});

window.addEventListener('click', (event) => {
    const modal = document.getElementById('modal-noticia');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});