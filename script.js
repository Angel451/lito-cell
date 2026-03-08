// ==========================================
// ANIMACIÓN 1: Seguimiento del Ratón (Luz Dorada)
// ==========================================
const cursorLight = document.querySelector('.cursor-light');

document.addEventListener('mousemove', (e) => {
    // Mueve la luz de fondo suavemente
    cursorLight.style.left = e.clientX + 'px';
    cursorLight.style.top = e.clientY + 'px';
});

// Efecto de pulso al hacer click
document.addEventListener('mousedown', () => {
    cursorLight.style.width = '200px';
    cursorLight.style.height = '200px';
    cursorLight.style.background = 'radial-gradient(circle, rgba(212, 175, 55, 0.4) 0%, rgba(0,0,0,0) 70%)';
});

document.addEventListener('mouseup', () => {
    cursorLight.style.width = '600px';
    cursorLight.style.height = '600px';
    cursorLight.style.background = 'radial-gradient(circle, rgba(212, 175, 55, 0.15) 0%, rgba(0,0,0,0) 70%)';
});


// ==========================================
// ANIMACIÓN 2: ScrollReveal (Aparición de elementos)
// ==========================================
// Configuración base de ScrollReveal
const sr = ScrollReveal({
    origin: 'bottom',
    distance: '60px',
    duration: 1000,
    delay: 200,
    reset: false // Cambiar a true si quieres que la animación se repita al subir
});

// Animaciones específicas
sr.reveal('.reveal-top', { origin: 'top' });
sr.reveal('.reveal-bottom', {});
sr.reveal('.reveal-left', { origin: 'left', distance: '100px', delay: 300 });

// Animación de tarjetas con rotación y cascada (interval)
sr.reveal('.reveal-rotate', {
    interval: 150, // Tiempo entre cada tarjeta
    rotate: { x: 0, y: 80, z: 0 },
    duration: 1200,
    opacity: 0,
    scale: 0.8,
    easing: 'ease-out'
});


// ==========================================
// FUNCIONALIDAD: Carrito de Compras Simple
// ==========================================
let cartCount = 0;
const cartDisplay = document.getElementById('cart-count');

function addToCart(productName) {
    cartCount++;
    cartDisplay.innerText = cartCount;
    
    // Animación de pulso en el botón del carrito
    const cartBtn = document.querySelector('.cart-btn');
    cartBtn.style.transform = 'scale(1.2)';
    cartBtn.style.borderColor = '#D4AF37';
    
    setTimeout(() => {
        cartBtn.style.transform = 'scale(1)';
        cartBtn.style.borderColor = 'transparent';
    }, 300);

    // Notificación elegante (puedes cambiar esto por un modal)
    console.log(`%c LitoCell: ${productName} añadido`, 'color: #D4AF37; font-weight: bold;');
}

function toggleCart() {
    alert(`LitoCell Checkout:\nTienes ${cartCount} productos listos para pago seguro.`);
}