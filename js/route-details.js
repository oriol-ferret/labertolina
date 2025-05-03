document.addEventListener('DOMContentLoaded', async () => {
    // Función para capitalizar la primera letra
    function capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    // Recuperar la ruta seleccionada del almacenamiento local
    // Cargar las rutas desde routes-data.json
    async function loadRoutes() {
        try {
            const response = await fetch('../data/routes-data.json');
            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Error loading routes:', error);
            return [];
        }
    }

    const selectedRouteJson = localStorage.getItem('selectedRoute');
    
    if (selectedRouteJson) {
        const route = JSON.parse(selectedRouteJson);

        // Establecer el título de la página dinámicamente
        document.title = `${route.name} - Rutes a La Bertolina`;

        // Cargar contenido de la ruta
        const routeDetailsContent = document.getElementById('route-details-content');
        routeDetailsContent.innerHTML = `
            <div class="route-details-wrapper">
                <div class="route-gallery-container">
                    <div class="route-gallery-main">
                        <img src="${route.images[0]}" alt="${route.name} - Imatge principal" id="main-gallery-image">
                    </div>
                    <div class="route-gallery-thumbnails">
                        ${route.images.map((img, index) => `
                            <img src="${img}" alt="${route.name} - Miniatura ${index + 1}" 
                                 class="route-gallery-thumbnail ${index === 0 ? 'active' : ''}" 
                                 data-full-image="${img}">
                        `).join('')}
                    </div>
                </div>

                <div class="route-details-sidebar">
                    <div class="route-title-container">
                        <h1>${route.name}</h1>
                    </div>
                    <div class="route-stats">
                        <div class="route-stat">
                            <strong>Longitud:</strong> ${route.length} km
                        </div>
                        <div class="route-stat">
                            <strong>Desnivell:</strong> ${route.elevation} m
                        </div>
                        <div class="route-stat">
                            <strong>Dificultat:</strong> ${capitalize(route.difficulty)}
                        </div>
                    </div>

                    <div class="route-description">
                        <h2>Descripció</h2>
                        <p>${route.description}</p>
                    </div>

                    ${route.links ? `
                    <div class="route-external-links">
                        <h3>Segueix la ruta a:</h3>
                        <div class="external-links-container">
                            <a href="${route.links.wikiloc}" target="_blank" class="external-link wikiloc">
                                <img src="../images/logos/wikiloc-logo.png" alt="Wikiloc">
                            </a>
                            <a href="${route.links.komoot}" target="_blank" class="external-link komoot">
                                <img src="../images/logos/komoot-logo.webp" alt="Komoot">
                            </a>
                            <a href="${route.links.strava}" target="_blank" class="external-link strava">
                                <img src="../images/logos/strava-logo.svg" alt="Strava">
                            </a>
                        </div>
                    </div>
                    ` : ''}

                    
                </div>
            </div>
        `;

        // Añadir event listeners para miniaturas
        const thumbnails = document.querySelectorAll('.route-gallery-thumbnail');
        const mainImage = document.getElementById('main-gallery-image');

        // Establecer la primera imagen como activa por defecto
        if (thumbnails.length > 0) {
            thumbnails[0].classList.add('active');
        }

        thumbnails.forEach((thumbnail, index) => {
            thumbnail.addEventListener('click', () => {
                // Quitar clase 'active' de todas las miniaturas
                thumbnails.forEach(t => t.classList.remove('active'));
                
                // Añadir clase 'active' a la miniatura clickeada
                thumbnail.classList.add('active');
                
                // Cambiar imagen principal
                mainImage.src = thumbnail.dataset.fullImage || thumbnail.src;
                mainImage.alt = thumbnail.alt;

                // Animación de transición suave
                mainImage.style.opacity = '0';
                setTimeout(() => {
                    mainImage.style.opacity = '1';
                }, 50);
            });
        });
    } else {
        // Si no hay ruta seleccionada, redirigir a la página de rutas
        window.location.href = 'routes.html';
    }
});
