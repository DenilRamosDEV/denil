// Navegación responsiva
document.addEventListener('DOMContentLoaded', () => {
    // Control del header
    const header = document.querySelector('.header');
    let headerTimeout;

    function showHeader() {
        header.classList.add('visible');
        clearTimeout(headerTimeout);
        headerTimeout = setTimeout(() => {
            header.classList.remove('visible');
        }, 3000);
    }

    document.addEventListener('mousemove', (e) => {
        if (e.clientY <= 100) {
            showHeader();
        }
    });

    header.addEventListener('mouseenter', showHeader);
    header.addEventListener('mouseleave', () => {
        headerTimeout = setTimeout(() => {
            header.classList.remove('visible');
        }, 3000);
    });

    // Cambiar fondo de hero al hacer hover en cada cuadrante
    const hero = document.querySelector('.hero');
    const heroQuadrants = document.querySelectorAll('.hero__quadrant');
    const heroImages = [
        'assets/img/perfilad.jpg',
        'assets/img/perfilai.png',
        'assets/img/perfilbd.jpg',
        'assets/img/perfilbi.jpg'
    ];
    let heroDefaultBg = hero.style.backgroundImage;
    if (!heroDefaultBg) {
        heroDefaultBg = "url('assets/img/fondo.png')";
    }
    heroQuadrants.forEach((quadrant, idx) => {
        quadrant.addEventListener('mouseenter', () => {
            hero.style.backgroundImage = `url('${heroImages[idx]}')`;
        });
        quadrant.addEventListener('mouseleave', () => {
            hero.style.backgroundImage = heroDefaultBg;
        });
    });

    // Funcionalidad para el scroll suave
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Animación de aparición al scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observar todas las secciones
    document.querySelectorAll('section').forEach(section => {
        section.classList.add('fade-in');
        observer.observe(section);
    });

    // Actualizar navegación activa según la sección visible
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav__links a');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - sectionHeight / 3) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
});