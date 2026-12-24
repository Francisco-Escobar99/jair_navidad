const envelope = document.querySelector('.envelope-wrapper');
const letter = document.querySelector('.letter');
const hintText = document.getElementById('hintText');
const btnSorpresa = document.getElementById('btnSorpresa');
const btnCerrarCarta = document.getElementById('btnCerrarCarta');
const btnCerrarX = document.getElementById('btnCerrarX');
const modal = document.getElementById('modalFoto');

let cartaAbierta = false;
let cartaLeida = false;
let animando = false;

function actualizarGuia() {
    if (letter.classList.contains('opened')) {
        hintText.textContent = 'Desliza para leer la nota y guárdala al terminar ✉️';
    } else if (cartaLeida) {
        hintText.textContent = '¡Sorpresa desbloqueada! Presiona el botón de abajo 🎁✨';
        btnSorpresa.classList.add('desbloqueado');
    } else if (envelope.classList.contains('flap')) {
        hintText.textContent = 'Ahora toca la carta que está dentro del sobre 🎄';
    } else {
        hintText.textContent = 'Toca el sello dorado para abrir el sobre ✨';
    }
}

function abrirCarta() {
    if (animando || letter.classList.contains('opened')) return;
    animando = true;
    cartaAbierta = true;

    letter.classList.add('letter-opening');
    envelope.classList.add('disable-envelope');

    setTimeout(() => {
        letter.classList.remove('letter-opening');
        letter.classList.add('opened');
        animando = false;
        actualizarGuia();
    }, 500);
}

function cerrarCarta() {
    if (animando || !letter.classList.contains('opened')) return;
    animando = true;

    if (cartaAbierta) {
        cartaLeida = true;
    }

    letter.classList.remove('opened');
    letter.classList.add('closing-letter');
    envelope.classList.remove('disable-envelope');

    setTimeout(() => {
        letter.classList.remove('closing-letter');
        animando = false;
        actualizarGuia();
    }, 500);
}

btnCerrarCarta.addEventListener('click', (e) => {
    e.stopPropagation();
    cerrarCarta();
});

btnCerrarX.addEventListener('click', (e) => {
    e.stopPropagation();
    cerrarCarta();
});

document.addEventListener('click', (e) => {
    if (modal.classList.contains('activo')) return;

    if (letter.classList.contains('opened')) {
        if (!e.target.closest('.letter') && !e.target.closest('#btnSorpresa')) {
            cerrarCarta();
        }
        return;
    }

    if (
        e.target.matches('.envelope') ||
        e.target.matches('.tap-right') ||
        e.target.matches('.tap-left') ||
        e.target.matches('.seal')
    ) {
        envelope.classList.toggle('flap');
        actualizarGuia();
    } else if (e.target.closest('.letter')) {
        if (!envelope.classList.contains('flap')) {
            envelope.classList.add('flap');
            actualizarGuia();
            return;
        }

        abrirCarta();
    }
});

function mostrarFoto() {
    if (!cartaLeida) {
        const msg = document.getElementById('mensajeCarta');
        msg.classList.add('mostrar');

        setTimeout(() => {
            msg.classList.remove('mostrar');
        }, 2800);

        return;
    }

    modal.classList.add('activo');
}

function cerrarFoto() {
    modal.classList.remove('activo');
}

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        cerrarFoto();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('activo')) {
        cerrarFoto();
    }
});

// Generador de copos de nieve navideños
function crearNieve() {
    const snowContainer = document.getElementById('snow-container');
    const simbolos = ['❄', '❅', '❆', '•'];
    const cantidad = window.innerWidth < 500 ? 28 : 48;

    for (let i = 0; i < cantidad; i++) {
        const copo = document.createElement('span');
        copo.className = 'snowflake';
        copo.textContent = simbolos[Math.floor(Math.random() * simbolos.length)];

        const size = (Math.random() * 12 + 9).toFixed(1);
        const left = (Math.random() * 100).toFixed(2);
        const duration = (Math.random() * 8 + 7).toFixed(2);
        const delay = (Math.random() * -12).toFixed(2);
        const opacity = (Math.random() * 0.6 + 0.3).toFixed(2);
        const drift = ((Math.random() - 0.5) * 70).toFixed(0);

        copo.style.left = `${left}%`;
        copo.style.fontSize = `${size}px`;
        copo.style.opacity = opacity;
        copo.style.animationDuration = `${duration}s`;
        copo.style.animationDelay = `${delay}s`;
        copo.style.setProperty('--drift', `${drift}px`);

        snowContainer.appendChild(copo);
    }
}

crearNieve();
