// ===================================
// Script Principal - Taróloga Flavia
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    // Inicializa todas as funcionalidades
    initScrollAnimations();
    initSmoothScroll();
    initMobileMenu();
    initParticles();
    initNavbarScroll();
    initWhatsAppLinks();
});

// ===================================
// Menu Mobile
// ===================================
function initMobileMenu() {
    const mobileToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });

        // Fecha o menu ao clicar em um link
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
            });
        });

        // Fecha o menu ao clicar fora
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
            }
        });
    }
}

// ===================================
// Partículas de Fundo
// ===================================
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    
    if (particlesContainer) {
        const particleCount = 50;
        
        for (let i = 0; i < particleCount; i++) {
            createParticle(particlesContainer);
        }
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Posição aleatória
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
    particle.style.animationDelay = Math.random() * 5 + 's';
    particle.style.opacity = Math.random() * 0.5 + 0.2;
    particle.style.width = (Math.random() * 4 + 2) + 'px';
    particle.style.height = particle.style.width;
    
    container.appendChild(particle);
}

// ===================================
// Navbar Scroll Effect
// ===================================
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(15, 23, 42, 0.98)';
                navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
            } else {
                navbar.style.background = 'rgba(15, 23, 42, 0.9)';
                navbar.style.boxShadow = 'none';
            }
        });
    }
}

// ===================================
// Animações ao Scroll
// ===================================
function initScrollAnimations() {
    // Seleciona todos os elementos que devem ter animação
    const animatedElements = document.querySelectorAll(
        '.service-card, .about-card, .cta-card, .section-header, .step-card, .faq-item'
    );

    // Configura o Intersection Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in', 'visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Adiciona classe fade-in e observa cada elemento
    animatedElements.forEach(element => {
        element.classList.add('fade-in');
        observer.observe(element);
    });

    // Hero section já deve estar visível
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        setTimeout(() => {
            heroContent.classList.add('visible');
        }, 300);
    }
}

// ===================================
// Scroll Suave para Links Internos
// ===================================
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Verifica se é um link interno válido
            if (targetId !== '#' && targetId.startsWith('#')) {
                e.preventDefault();
                
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 0;
                    const offsetTop = targetElement.offsetTop - navbarHeight - 20;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// ===================================
// Configuração dos Links do WhatsApp
// ===================================
function initWhatsAppLinks() {
    // Adiciona parâmetros de UTM para rastreamento
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
    
    whatsappLinks.forEach(link => {
        const href = link.getAttribute('href');
        
        // Adiciona parâmetro de origem se não existir
        if (!href.includes('utm_source')) {
            const separator = href.includes('?') ? '&' : '?';
            link.setAttribute('href', href + separator + 'utm_source=website');
        }
    });
}

// ===================================
// Console Log para Debug
// ===================================
console.log('🔮 Site da Taróloga Flavia carregado com sucesso!');
console.log('✨ Animações e interatividade ativadas.');
