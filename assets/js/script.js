let plantas = [];

async function cargarPlantas() {
    try {
        const response = await fetch('data/data.json');
        if (!response.ok) {
            throw new Error('Error al cargar los datos');
        }
        plantas = await response.json();
        renderizarPlantas(plantas);
    } catch (error) {
        console.error('Error:', error);
        document.getElementById('galeria-plantas').innerHTML = '<p>Error al cargar la galería. Inténtalo más tarde.</p>';
    }
}

function renderizarPlantas(plantasAMostrar) {
    const galeria = document.getElementById('galeria-plantas');
    galeria.innerHTML = '';

    plantasAMostrar.forEach(planta => {
        const card = document.createElement('div');
        card.className = 'planta-card fade-in';
        card.innerHTML = `
            <img src="${planta.imagen}" alt="${planta.nombre}">
            <div class="planta-info">
                <h3>${planta.nombre}</h3>
                <p>Tipo: ${planta.tipo.charAt(0).toUpperCase() + planta.tipo.slice(1)}</p>
                <p>Precio: $${planta.precio.toFixed(2)}</p>
            </div>
        `;
        galeria.appendChild(card);
    });
}

function filtrarPlantas(tipo) {
    const galeria = document.getElementById('galeria-plantas');
    const cards = galeria.querySelectorAll('.planta-card');

    // Aplicar animación de salida
    cards.forEach(card => {
        card.classList.remove('fade-in');
        card.classList.add('fade-out');
    });

    // Esperar a que la animación termine antes de filtrar y volver a renderizar
    setTimeout(() => {
        const filtradas = tipo === 'todos' 
            ? plantas 
            : plantas.filter(p => p.tipo === tipo);
        
        renderizarPlantas(filtradas);
    }, 500);
}

// Carga inicial
document.addEventListener('DOMContentLoaded', () => {
    cargarPlantas();
});
