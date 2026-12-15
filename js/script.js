// ============================================================
// Portfoli Nao · barra de tasques (menú Inici + rellotge)
// ============================================================

const botoInici = document.getElementById('boto-inici');
const menu = document.getElementById('menu-inici');
const llistaProjectes = menu.querySelector('.mi-projectes');
const rellotge = document.getElementById('rellotge');
const dialeg = document.getElementById('dialeg');

// --- 1. Omple el menú Inici amb els mateixos enllaços de l'escriptori ---
document.querySelectorAll('.web a').forEach((enllac) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    const icona = document.createElement('span');

    a.href = enllac.getAttribute('href');
    icona.className = 'mi-icona';
    icona.setAttribute('aria-hidden', 'true');
    icona.textContent = enllac.dataset.icon || '📁';

    a.append(icona, enllac.textContent.trim());
    li.append(a);
    llistaProjectes.append(li);
});

// --- 2. Obrir i tancar el menú ---
function obreMenu(obert) {
    menu.hidden = !obert;
    botoInici.setAttribute('aria-expanded', String(obert));
}

botoInici.addEventListener('click', (e) => {
    e.stopPropagation();
    obreMenu(menu.hidden);
});

// Clic fora del menú: es tanca
document.addEventListener('click', (e) => {
    if (!menu.hidden && !menu.contains(e.target)) {
        obreMenu(false);
    }
});

// Tecla Escape: es tanca i el focus torna al botó
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) {
        obreMenu(false);
        botoInici.focus();
    }
});

// --- 3. Accions dels botons del menú ---
function mostraDialeg(titol, text) {
    document.getElementById('dialeg-titol').textContent = titol;
    document.getElementById('dialeg-text').textContent = text;
    dialeg.showModal();
}

menu.addEventListener('click', (e) => {
    const boto = e.target.closest('[data-accio]');
    if (!boto) return;

    obreMenu(false);

    switch (boto.dataset.accio) {
        case 'quant-a':
            mostraDialeg('Quant a', 'Portfoli de Nao. Fet amb HTML, CSS i una mica de JavaScript, amb molt de vidre i bombolles.');
            break;
        case 'dalt':
            window.scrollTo({ top: 0, behavior: 'smooth' });
            break;
        case 'apaga':
            mostraDialeg('Apaga', 'Ja pots tancar aquesta pestanya amb tota tranquil·litat. Fins aviat!');
            break;
    }
});

// --- 4. Rellotge real (hora i data del visitant) ---
function actualitzaRellotge() {
    const ara = new Date();

    rellotge.textContent = ara.toLocaleTimeString('ca-ES', {
        hour: '2-digit',
        minute: '2-digit',
    });
    rellotge.dateTime = ara.toISOString();
    rellotge.title = ara.toLocaleDateString('ca-ES', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}

actualitzaRellotge();
setInterval(actualitzaRellotge, 10000);
