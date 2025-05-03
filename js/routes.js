async function fetchRoutes() {
    const response = await fetch('../data/routes-data.json');
    if (!response.ok) throw new Error('No se pudo cargar el archivo de rutas');
    return await response.json();
}

<<<<<<< Updated upstream
// Route data - can be easily expanded or moved to a separate JSON file
const routes = [
    {
        id: "volta-singlera",
        name: "Volta a la Singlera",
        length: 3.5,
        difficulty: "baixa",
        elevation: 120,
        description: "Un recorregut suau i encantador a través d'un bosc dens, perfecte per a famílies i principiants. Gaudeix de la natura i descobreix la tranquil·litat de la Singlera.",
        longDescription: "La Volta a la Singlera és un recorregut circular que t'endinsa en un bosc meravellós ple de vida i tranquil·litat. Ideal per a famílies i principiants, aquest sender et permet gaudir de la natura en el seu estat més pur. Descobriràs una varietat de flora i fauna local, amb vistes impressionants de la vegetació i possibles encontres amb la fauna autòctona.",
        images: [
            "../images/entorn/DJI_0040.jpg",
            "../images/entorn/DJI_0177.jpg",
            "../images/entorn/imatge5.jpg"
        ],
        links: {
            wikiloc: "https://www.wikiloc.com/exemple-volta-singlera",
            komoot: "https://www.komoot.com/exemple-volta-singlera",
            strava: "https://www.strava.com/routes/exemple-volta-singlera"
        },
        image: "../images/entorn/DJI_0040.jpg"
    },
    {
        id: "mirador-busa",
        name: "Mirador de Busa",
        length: 7.2,
        difficulty: "mitja",
        elevation: 320,
        description: "Travessa pintoresca al costat de les singleres amb vistes espectaculars. Descobreix racons amagats i gaudeix de la pau de l'entorn natural de Busa.",
        longDescription: "Una ruta que et porta a través de paisatges impressionants, amb vistes panoràmiques de la serralada de Busa. Ideal per als amants de la natura i la fotografia, aquest recorregut ofereix una experiència única de l'entorn muntanyenc català.",
        images: [
            "../images/entorn/imatge1.jpg",
            "../images/entorn/imatge2.jpg",
            "../images/entorn/imatge3.jpg"
        ],
        links: {
            wikiloc: "https://www.wikiloc.com/exemple-mirador-busa",
            komoot: "https://www.komoot.com/exemple-mirador-busa",
            strava: "https://www.strava.com/routes/exemple-mirador-busa"
        },
        image: "../images/entorn/imatge1.jpg"
    },
    {
        id: "font-arcadi",
        name: "Font de l'Arcadi",
        length: 12.5,
        difficulty: "alta",
        elevation: 580,
        description: "Ruta exigent que travessa terrenys variats i ofereix una experiència de senderisme desafiadora. Descobreix la bellesa de l'entorn natural a través d'un recorregut ple de reptes.",
        longDescription: "Un trajecte per als senderistes més experimentats que busquen un repte físic i una connexió profunda amb la natura. La ruta passa per zones de bosc, camps oberts i zones rocoses, oferint una varietat de paisatges i experiències.",
        images: [
            "../images/entorn/imatge4.jpg",
            "../images/entorn/imatge5.jpg",
            "../images/entorn/imatge6.jpg"
        ],
        links: {
            wikiloc: "https://www.wikiloc.com/exemple-font-arcadi",
            komoot: "https://www.komoot.com/exemple-font-arcadi",
            strava: "https://www.strava.com/routes/exemple-font-arcadi"
        },
        image: "../images/entorn/imatge4.jpg"
    },
    {
        id: "pic-cogul",
        name: "Pic del Cogul",
        length: 9.8,
        difficulty: "alta",
        elevation: 450,
        description: "Ruta espectacular amb vistes panoràmiques úniques. Un repte per als més aventurers que volen gaudir de perspectives inoblidables de la costa.",
        longDescription: "Una ascensió desafiadora que et porta al cim del Pic del Cogul, oferint vistes panoràmiques impressionants de la serralada i la costa. Ideal per a senderistes experimentats que busquen un repte físic i una recompensa visual inoblidable.",
        images: [
            "../images/entorn/imatge5.jpg",
            "../images/entorn/imatge6.jpg",
            "../images/entorn/imatge7.jpg"
        ],
        links: {
            wikiloc: "https://www.wikiloc.com/exemple-pic-cogul",
            komoot: "https://www.komoot.com/exemple-pic-cogul",
            strava: "https://www.strava.com/routes/exemple-pic-cogul"
        },
        image: "../images/entorn/imatge5.jpg"
    },
    {
        id: "font-busa",
        name: "Font de Busa",
        length: 5.6,
        difficulty: "baixa",
        elevation: 120,
        description: "Un passeig relaxant que et transporta a través de camps de lavanda en flor. Ideal per desconnectar i gaudir d'un entorn natural meravellós.",
        longDescription: "Un recorregut suau i encantador que et permet explorar els camps de lavanda i descobrir la tranquil·litat de l'entorn natural de Busa. Perfecte per a famílies i principiants que busquen una experiència relaxant i connectada amb la natura.",
        images: [
            "../images/entorn/DJI_0185.jpg",
            "../images/entorn/imatge8.jpg",
            "../images/entorn/imatge9.jpg"
        ],
        links: {
            wikiloc: "https://www.wikiloc.com/exemple-font-busa",
            komoot: "https://www.komoot.com/exemple-font-busa",
            strava: "https://www.strava.com/routes/exemple-font-busa"
        },
        image: "../images/entorn/DJI_0185.jpg"
    },
    {
        id: "sant-pere-graudescales",
        name: "Sant Pere Graudescales",
        length: 8.3,
        difficulty: "mitja",
        elevation: 250,
        description: "Recorregut que et porta a l'antic nucli de Sant Pere Graudescales. Gaudeix d'una ruta amb historia, patrimoni i paisatges que et transporten en el temps.",
        longDescription: "Un trajecte ple d'historia que et permet descobrir l'antic nucli de Sant Pere Graudescales. Passaràs per antics camins, descobrint el patrimoni arquitectònic i gaudint de paisatges que et transporten a èpoques passades. Una ruta ideal per als amants de la historia i la cultura local.",
        images: [
            "../images/entorn/imatge13.jpg",
            "../images/entorn/imatge14.jpg",
            "../images/entorn/imatge15.jpg"
        ],
        links: {
            wikiloc: "https://www.wikiloc.com/exemple-sant-pere-graudescales",
            komoot: "https://www.komoot.com/exemple-sant-pere-graudescales",
            strava: "https://www.strava.com/routes/exemple-sant-pere-graudescales"
        },
        image: "../images/entorn/imatge13.jpg"
    }
];
=======
function openRouteDetails(routeId) {
    fetchRoutes().then(routes => {
        const route = routes.find(r => r.id === routeId);
        if (route) {
            localStorage.setItem('selectedRoute', JSON.stringify(route));
            window.location.href = `route-details.html`;
        }
    });
}
>>>>>>> Stashed changes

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
