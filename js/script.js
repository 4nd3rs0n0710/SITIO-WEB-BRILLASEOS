// === MENÚ MÓVIL ===
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('nav ul');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('open'); // Añadimos animación del ícono
    });
}

// === SMOOTH SCROLL ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 60, // Ajuste para el header fijo
                behavior: 'smooth'
            });
        }
        navMenu.classList.remove('active'); // Cierra menú en móviles
    });
});

// === ANIMACIONES DE ENTRADA CON INTERSECTION OBSERVER ===
const animatedElements = document.querySelectorAll('.card, .section, .product-item');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.15 });

animatedElements.forEach(el => observer.observe(el));

// === EFECTO PARALLAX SUAVE AL HACER SCROLL ===
window.addEventListener('scroll', () => {
    document.querySelectorAll('.parallax').forEach(el => {
        const speed = el.dataset.speed || 0.3;
        el.style.transform = `translateY(${window.scrollY * speed}px)`;
    });
});

// === BOTÓN “VOLVER ARRIBA” ===
const backToTop = document.createElement('button');
backToTop.innerHTML = '⬆';
backToTop.className = 'back-to-top';
document.body.appendChild(backToTop);

window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 400);
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// === EFECTO BURBUJAS EN FONDO (INTERACTIVO CON EL RATÓN) ===
const createBubble = () => {
    const bubble = document.createElement('span');
    bubble.classList.add('bubble');
    bubble.style.left = `${Math.random() * 100}%`;
    bubble.style.animationDuration = `${3 + Math.random() * 2}s`;
    document.body.appendChild(bubble);

    setTimeout(() => bubble.remove(), 5000);
};
setInterval(createBubble, 600);
