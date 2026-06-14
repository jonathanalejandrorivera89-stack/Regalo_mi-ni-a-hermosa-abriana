// Variables de control del orden estricto de las hojas
let paginaActual = 0;
const paginas = document.querySelectorAll('.pagina');
const musica = document.getElementById('musica');
const libroContenedor = document.querySelector('.libro-contenedor');

// Inicializar el orden visual de las páginas al arrancar
function inicializarZIndex() {
    for (let i = 0; i < paginas.length; i++) {
        paginas[i].style.zIndex = paginas.length - i;
    }
}
inicializarZIndex();

// Función obligatoria para pasar páginas una por una
function avanzar(indexEsperado) {
    if (indexEsperado !== paginaActual) return;

    // Activar la canción de Junior H automáticamente al abrir la portada
    if (paginaActual === 0) {
        musica.play().catch(error => console.log("La música requiere interacción del usuario primero."));
    }

    paginas[paginaActual].classList.add('volteada');
    paginas[paginaActual].style.zIndex = 20 + paginaActual;
    paginaActual++;
}

// Función para reiniciar el libro completo limpiamente
function reiniciarLibro(event) {
    event.stopPropagation(); 
    for (let i = paginas.length - 1; i >= 0; i--) {
        setTimeout(() => {
            paginas[i].classList.remove('volteada');
            paginas[i].style.zIndex = paginas.length - i;
        }, (paginas.length - 1 - i) * 200);
    }
    paginaActual = 0;
}

/* ==========================================================================
   ✨ EFECTO DINÁMICO 3D (Mouse en PC / Deslizar o inclinar en celular)
   ========================================================================== */
// En Computadora: El libro sigue el cursor suavemente
document.addEventListener('mousemove', (e) => {
    if (window.innerWidth > 768) {
        let xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        let yAxis = (window.innerHeight / 2 - e.pageY) / 25;
        libroContenedor.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    }
});

// En Celular: Da sensación de profundidad al interactuar con la pantalla
document.addEventListener('touchmove', (e) => {
    let touch = e.touches[0];
    let xAxis = (window.innerWidth / 2 - touch.pageX) / 20;
    let yAxis = (window.innerHeight / 2 - touch.pageY) / 20;
    
    // Delimitamos los ángulos máximos de giro para evitar que se descuadre
    xAxis = Math.max(Math.min(xAxis, 15), -15);
    yAxis = Math.max(Math.min(yAxis, 15), -15);
    
    libroContenedor.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
}, { passive: true });

// Al levantar el dedo del celular, el libro regresa automáticamente a su eje central
document.addEventListener('touchend', () => {
    libroContenedor.style.transform = `rotateY(0deg) rotateX(0deg)`;
});