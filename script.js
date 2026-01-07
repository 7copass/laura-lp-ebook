// ========================================
// FAQ ACCORDION
// ========================================
function toggleFaq(button) {
    const faqItem = button.parentElement;
    const isActive = faqItem.classList.contains('active');
    
    // Fecha todos os outros
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Abre/fecha o clicado
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// ========================================
// SMOOTH SCROLL PARA LINKS INTERNOS
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// ANIMAÇÃO DE ENTRADA DOS ELEMENTOS
// ========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observa elementos que devem animar
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll(
        '.dor-card, .calendario-card, .campanha-item, .para-quem-box, .ancoragem-item, .details-list li'
    );
    
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `all 0.5s ease ${index * 0.05}s`;
        observer.observe(el);
    });
});

// Adiciona classe de animação
document.head.insertAdjacentHTML('beforeend', `
    <style>
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    </style>
`);

// ========================================
// EFEITO PARALLAX NO HERO
// ========================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const bgCircles = document.querySelectorAll('.bg-circle');
    
    if (hero && scrolled < hero.offsetHeight) {
        bgCircles.forEach((circle, index) => {
            const speed = (index + 1) * 0.1;
            circle.style.transform = `translateY(${scrolled * speed}px)`;
        });
    }
});

// ========================================
// CONTADOR DE URGÊNCIA (OPCIONAL)
// ========================================
function createCountdown() {
    // Data final - pode ser configurada
    const countdownEl = document.querySelector('.countdown');
    if (!countdownEl) return;
    
    function updateCountdown() {
        const now = new Date();
        const end = new Date();
        end.setHours(23, 59, 59);
        
        const diff = end - now;
        
        if (diff > 0) {
            const hours = Math.floor(diff / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);
            
            countdownEl.innerHTML = `
                <span>${String(hours).padStart(2, '0')}</span>:
                <span>${String(minutes).padStart(2, '0')}</span>:
                <span>${String(seconds).padStart(2, '0')}</span>
            `;
        }
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// ========================================
// TRACKING DE CLIQUES NO CTA (ANALYTICS)
// ========================================
document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('click', function(e) {
        // Dispara evento para analytics (se configurado)
        if (typeof gtag !== 'undefined') {
            gtag('event', 'click', {
                'event_category': 'CTA',
                'event_label': this.innerText.trim()
            });
        }
        
        // Facebook Pixel (se configurado)
        if (typeof fbq !== 'undefined') {
            fbq('track', 'InitiateCheckout');
        }
    });
});

// ========================================
// EFEITO HOVER NOS CARDS
// ========================================
document.querySelectorAll('.calendario-card, .dor-card, .campanha-item').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// ========================================
// PRELOAD DE FONTES CRÍTICAS
// ========================================
const preloadFonts = () => {
    const fontLinks = [
        'https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800;900&display=swap',
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap'
    ];
    
    fontLinks.forEach(href => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'style';
        link.href = href;
        document.head.appendChild(link);
    });
};

// Init
document.addEventListener('DOMContentLoaded', () => {
    preloadFonts();
    createCountdown();
});

// ========================================
// SCROLL TO TOP - BOTÃO FLUTUANTE (OPCIONAL)
// ========================================
const createScrollToTop = () => {
    const button = document.createElement('button');
    button.innerHTML = '↑';
    button.className = 'scroll-to-top';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #1FE1B2 0%, #00FFC6 100%);
        color: #050B12;
        border: none;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 0 20px rgba(31, 225, 178, 0.3);
    `;
    
    document.body.appendChild(button);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            button.style.opacity = '1';
            button.style.visibility = 'visible';
        } else {
            button.style.opacity = '0';
            button.style.visibility = 'hidden';
        }
    });
    
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
};

createScrollToTop();
