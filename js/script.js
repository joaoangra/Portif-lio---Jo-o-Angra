// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {
    
    // Elementos do DOM
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.querySelector('.header');
    const contactForm = document.getElementById('contactForm');
    
    // Menu Mobile Toggle
    function toggleMobileMenu() {
        mobileMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Previne scroll quando menu está aberto
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    }
    
    // Event listener para o botão do menu mobile
    if (mobileMenu) {
        mobileMenu.addEventListener('click', toggleMobileMenu);
    }
    
    // Fecha o menu mobile quando um link é clicado
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });
    
    // Scroll suave para links de navegação
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Header transparente/opaco baseado no scroll
    function handleHeaderScroll() {
        const scrollTop = window.pageYOffset;
        
        if (scrollTop > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.05)';
        }
    }
    
    // Destaque do link ativo na navegação
    function highlightActiveSection() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.pageYOffset + header.offsetHeight + 50;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                // Remove active class de todos os links
                navLinks.forEach(link => link.classList.remove('active'));
                // Adiciona active class ao link atual
                if (correspondingLink) {
                    correspondingLink.classList.add('active');
                }
            }
        });
    }
    
    // Animações de entrada (Intersection Observer)
    function createObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        // Observa elementos para animação
        const animatedElements = document.querySelectorAll(
            '.about-content, .skill-category, .project-card, .contact-content, .stat'
        );
        
        animatedElements.forEach(el => {
            observer.observe(el);
        });
    }
    
    // Efeito de digitação no título hero
    function typewriterEffect() {
        const heroTitle = document.querySelector('.hero-title');
        if (!heroTitle) return;
        
        const originalText = heroTitle.innerHTML;
        const nameSpan = heroTitle.querySelector('.highlight');
        
        if (nameSpan) {
            const nameText = nameSpan.textContent;
            const beforeName = originalText.split('<span')[0];
            const afterName = originalText.split('</span>')[1];
            
            heroTitle.innerHTML = beforeName;
            
            let i = 0;
            const typeInterval = setInterval(() => {
                if (i < nameText.length) {
                    if (i === 0) {
                        heroTitle.innerHTML = beforeName + '<span class="highlight">';
                    }
                    heroTitle.innerHTML += nameText.charAt(i);
                    i++;
                } else {
                    heroTitle.innerHTML += '</span>' + afterName;
                    clearInterval(typeInterval);
                }
            }, 100);
        }
    }
    
    // Validação e envio do formulário de contato
    function handleContactForm() {
        if (!contactForm) return;
        
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Elementos do formulário
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const subject = document.getElementById('subject');
            const message = document.getElementById('message');
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            
            // Validação básica
            let isValid = true;
            const fields = [name, email, subject, message];
            
            fields.forEach(field => {
                if (!field.value.trim()) {
                    field.style.borderColor = '#e53e3e';
                    isValid = false;
                } else {
                    field.style.borderColor = '#e2e8f0';
                }
            });
            
            // Validação de email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email.value && !emailRegex.test(email.value)) {
                email.style.borderColor = '#e53e3e';
                isValid = false;
            }
            
            if (isValid) {
                // Simula envio do formulário
                submitBtn.textContent = 'Enviando...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    alert('Mensagem enviada com sucesso! Entrarei em contato em breve.');
                    contactForm.reset();
                    submitBtn.textContent = 'Enviar Mensagem';
                    submitBtn.disabled = false;
                }, 2000);
            } else {
                alert('Por favor, preencha todos os campos corretamente.');
            }
        });
        
        // Remove erro visual quando o usuário começa a digitar
        const formInputs = contactForm.querySelectorAll('input, textarea');
        formInputs.forEach(input => {
            input.addEventListener('input', function() {
                this.style.borderColor = '#e2e8f0';
            });
        });
    }
    
    // Contador animado para estatísticas
    function animateCounters() {
        const counters = document.querySelectorAll('.stat h3');
        
        const observerOptions = {
            threshold: 0.5
        };
        
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.textContent);
                    const increment = target / 50;
                    let current = 0;
                    
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            counter.textContent = target + '+';
                            clearInterval(timer);
                        } else {
                            counter.textContent = Math.floor(current) + '+';
                        }
                    }, 30);
                    
                    counterObserver.unobserve(counter);
                }
            });
        }, observerOptions);
        
        counters.forEach(counter => {
            counterObserver.observe(counter);
        });
    }
    
    // Efeito parallax suave no hero
    function parallaxEffect() {
        const hero = document.querySelector('.hero');
        if (!hero) return;
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        });
    }
    
    // Smooth scroll para o indicador de scroll
    function handleScrollIndicator() {
        const scrollIndicator = document.querySelector('.scroll-indicator');
        if (!scrollIndicator) return;
        
        scrollIndicator.addEventListener('click', () => {
            const aboutSection = document.querySelector('#about');
            if (aboutSection) {
                aboutSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    
    // Efeito de hover nos cards de projeto
    function enhanceProjectCards() {
        const projectCards = document.querySelectorAll('.project-card');
        
        projectCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
    }
    
    // Lazy loading para imagens
    function lazyLoadImages() {
        const images = document.querySelectorAll('img');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;

                    
                    img.onload = () => {
                        img.style.opacity = '1';
                    };
                    
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // Event listeners para scroll
    window.addEventListener('scroll', () => {
        handleHeaderScroll();
        highlightActiveSection();
    });
    
    // Inicialização das funcionalidades
    function init() {
        createObserver();
        handleContactForm();
        animateCounters();
        handleScrollIndicator();
        enhanceProjectCards();
        lazyLoadImages();
        
        // Efeitos que dependem do carregamento completo
        setTimeout(() => {
            typewriterEffect();
            parallaxEffect();
        }, 500);
    }
    
    // Inicia todas as funcionalidades
    init();
    
    // Adiciona classe para animações CSS
    document.body.classList.add('js-loaded');
});

// Função para smooth scroll (fallback para navegadores mais antigos)
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = element.offsetTop - headerHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Preloader (opcional)
window.addEventListener('load', function() {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 300);
    }
});

// Função para detectar dispositivo móvel
function isMobile() {
    return window.innerWidth <= 768;
}

// Otimizações para performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Aplica debounce aos event listeners de scroll
const debouncedScrollHandler = debounce(() => {
    handleHeaderScroll();
    highlightActiveSection();
}, 10);

// Substitui os event listeners de scroll por versões otimizadas
window.removeEventListener('scroll', () => {
    handleHeaderScroll();
    highlightActiveSection();
});

window.addEventListener('scroll', debouncedScrollHandler);

