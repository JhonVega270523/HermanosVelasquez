// ============================================
// SCROLL EFFECTS - Header y Scroll to Top
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('.main-header');
    const scrollToTopBtn = document.getElementById('scrollToTop');
    
    // Header sticky con efecto
    function handleScroll() {
        const scrollY = window.scrollY;
        
        // Header effect
        if (header) {
            if (scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
        
        // Scroll to top button
        if (scrollToTopBtn) {
            if (scrollY > 300) {
                scrollToTopBtn.classList.add('show');
            } else {
                scrollToTopBtn.classList.remove('show');
            }
        }
    }
    
    // Scroll to top functionality
    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Smooth scroll para enlaces de navegación
    // Excluir enlaces del accordion (FAQ) y otros elementos interactivos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        // Excluir enlaces del accordion y otros elementos interactivos de Bootstrap
        if (anchor.hasAttribute('data-bs-toggle') || 
            anchor.closest('.accordion') || 
            anchor.closest('#accordion') ||
            anchor.closest('.faq-accordion')) {
            return; // No aplicar smooth scroll a estos enlaces
        }
        
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                // Solo hacer scroll si el target es una sección o elemento de navegación
                if (target && (target.tagName === 'SECTION' || target.id === 'hero' || target.id === 'main' || target.id === 'misNumeros' || target.id === 'ganadores' || target.id === 'faq')) {
                    const headerHeight = header ? header.offsetHeight : 0;
                    const targetPosition = target.offsetTop - headerHeight;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Cerrar menú móvil si está abierto
                    const navbarCollapse = document.querySelector('.navbar-collapse');
                    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                        const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                        bsCollapse.hide();
                    }
                }
            }
        });
    });
    
    // Intersection Observer para animaciones de secciones
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observar todas las secciones
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
    
    // Event listener para scroll
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Ejecutar una vez al cargar
    handleScroll();
    
    // Ajustar padding del body según altura del header (solo para otras secciones, no hero)
    function adjustBodyPadding() {
        // No aplicamos padding al body, el hero tiene su propio margin-top
    }
});

