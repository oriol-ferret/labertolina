async function fetchRoutes() {
    const response = await fetch('../data/routes-data.json');
    if (!response.ok) throw new Error('No se pudo cargar el archivo de rutas');
    return await response.json();
}

function openRouteDetails(routeId) {
    fetchRoutes().then(routes => {
        const route = routes.find(r => r.id === routeId);
        if (route) {
            localStorage.setItem('selectedRoute', JSON.stringify(route));
            window.location.href = `route-details.html`;
        }
    });
}

function renderRoutes(filteredRoutes) {
    const routesList = document.getElementById('routes-list');
    routesList.innerHTML = '';

    filteredRoutes.forEach(route => {
        const routeCard = document.createElement('div');
        routeCard.classList.add('route-card');
        routeCard.setAttribute('data-route-id', route.id);
        routeCard.innerHTML = `
            <img src="${route.image}" alt="${route.name}">
            <div class="route-info">
                <h2>${route.name}</h2>
                <p><strong>Longitud:</strong> ${route.length} km</p>
                <p><strong>Dificultat:</strong> ${route.difficulty.charAt(0).toUpperCase() + route.difficulty.slice(1)}</p>
                <p class="route-description">${route.description}</p>
            </div>
        `;
        routeCard.addEventListener('click', () => openRouteDetails(route.id));
        routesList.appendChild(routeCard);
    });
}

function sortRoutes(routes, criteria) {
    return routes.sort((a, b) => {
        const difficultyOrder = { 'baixa': 1, 'mitja': 2, 'alta': 3 };
        switch(criteria) {
            case 'length-asc': return a.length - b.length;
            case 'length-desc': return b.length - a.length;
            case 'difficulty-asc': return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
            case 'difficulty-desc': return difficultyOrder[b.difficulty] - difficultyOrder[a.difficulty];
            default: return 0;
        }
    });
}

function filterRoutes(routes, difficulty) {
    return difficulty === 'all' ? routes : routes.filter(route => route.difficulty === difficulty);
}

document.addEventListener('DOMContentLoaded', async () => {
    const sortSelect = document.getElementById('sort-select');
    const difficultyFilter = document.getElementById('difficulty-filter');

    try {
        let routes = await fetchRoutes();
        let currentRoutes = [...routes];

        renderRoutes(currentRoutes);

        sortSelect.addEventListener('change', () => {
            currentRoutes = sortRoutes([...routes], sortSelect.value);
            currentRoutes = filterRoutes(currentRoutes, difficultyFilter.value);
            renderRoutes(currentRoutes);
        });

        difficultyFilter.addEventListener('change', () => {
            currentRoutes = filterRoutes(routes, difficultyFilter.value);
            currentRoutes = sortRoutes(currentRoutes, sortSelect.value);
            renderRoutes(currentRoutes);
        });
    } catch (error) {
        console.error("Error al cargar las rutas:", error);
    }
});
