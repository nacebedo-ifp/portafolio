const sliders = document.querySelectorAll('.filtres input[type="range"]');

sliders.forEach(slider => {
    slider.addEventListener('input', () => {
        const img = slider.parentElement.querySelector('img');
        const filtre = slider.dataset.filtre;
        const unitat = slider.dataset.unitat;
        const valor = slider.value;

        if (filtre === 'drop-shadow') {
            // drop-shadow necesita desplazamiento x, y, desenfoque y color
            img.style.filter = `drop-shadow(${valor}px ${valor}px ${valor}px rgba(0,0,0,0.6))`;
        } else {
            img.style.filter = `${filtre}(${valor}${unitat})`;
        }
    });
});