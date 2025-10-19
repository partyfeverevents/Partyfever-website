// Party Fever 38° - Main JavaScript File

// Global variables
let currentLightboxIndex = 0;
const galleryImages = [
    'resources/gallery-1.jpg',
    'resources/gallery-2.jpg',
    'resources/gallery-3.jpg',
    'resources/gallery-4.jpg',
    'resources/gallery-5.jpg',
    'resources/gallery-6.jpg',
    'resources/gallery-7.jpg',
    'resources/gallery-8.jpg',
    'resources/gallery-9.jpg'
];

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeScrollReveal();
    initializeFireParticles();
    initializeTypewriter();
    initializeNavigation();
    initializeFAQ();
    initializeBackToTop();
    initializeTicketSelection();
    initializeContactForm();
});

// Initialize text animations
function initializeAnimations() {
    // Split text for character-by-character animation
    Splitting();
    
    // Animate hero title
    anime({
        targets: '[data-splitting] .char',
        translateY: [100, 0],
        opacity: [0, 1],
        easing: 'easeOutExpo',
        duration: 1400,
        delay: anime.stagger(30)
    });
    
    // Animate temperature gauge pulsing
    anime({
        targets: '.temperature-gauge::after',
        scale: [1, 1.1, 1],
        opacity: [0.5, 0.8, 0.5],
        easing: 'easeInOutSine',
        duration: 1500,
        loop: true
    });
}

// Initialize scroll reveal animations
function initializeScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // Animate gallery items with stagger
                if (entry.target.id === 'gallery') {
                    anime({
                        targets: '.gallery-item',
                        translateY: [50, 0],
                        opacity: [0, 1],
                        easing: 'easeOutExpo',
                        duration: 800,
                        delay: anime.stagger(100)
                    });
                }
                
                // Animate ticket cards
                if (entry.target.id === 'tickets') {
                    anime({
                        targets: '.ticket-card',
                        scale: [0.8, 1],
                        opacity: [0, 1],
                        easing: 'easeOutElastic(1, .8)',
                        duration: 1000,
                        delay: anime.stagger(200)
                    });
                }
            }
        });
    }, observerOptions);
    
    // Observe all scroll reveal elements
    document.querySelectorAll('.scroll-reveal').forEach(el => {
        observer.observe(el);
    });
}

// Initialize fire particle system
function initializeFireParticles() {
    const particleContainer = document.getElementById('fireParticles');
    
    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random horizontal position
        particle.style.left = Math.random() * 100 + '%';
        
        // Random animation duration
        particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
        
        // Random delay
        particle.style.animationDelay = Math.random() * 2 + 's';
        
        particleContainer.appendChild(particle);
        
        // Remove particle after animation
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 8000);
    }
    
    // Create particles periodically
    setInterval(createParticle, 300);
    
    // Create initial particles
    for (let i = 0; i < 10; i++) {
        setTimeout(createParticle, i * 200);
    }
}

// Initialize typewriter effect for hero tagline
function initializeTypewriter() {
    const typed = new Typed('#heroTagline', {
        strings: [
            'The hottest student parties in Madrid.',
            'Where 300+ students unite every week.',
            'International vibes, unforgettable nights.',
            'The temperature rises when we party.'
        ],
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 2000,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    });
}

// Initialize navigation functionality
function initializeNavigation() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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
    
    // Update active navigation on scroll
    window.addEventListener('scroll', updateActiveNavigation);
}

// Update active navigation based on scroll position
function updateActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('text-fire-orange');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('text-fire-orange');
        }
    });
}

// Mobile menu toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('active');
    
    // Animate menu items
    if (mobileMenu.classList.contains('active')) {
        anime({
            targets: '.mobile-menu a',
            translateX: [100, 0],
            opacity: [0, 1],
            easing: 'easeOutExpo',
            duration: 600,
            delay: anime.stagger(100)
        });
    }
}

// FAQ functionality
function initializeFAQ() {
    window.toggleFAQ = function(index) {
        const content = document.querySelectorAll('.faq-content')[index];
        const toggle = document.getElementById(`faq-toggle-${index}`);
        
        if (content.classList.contains('hidden')) {
            content.classList.remove('hidden');
            toggle.classList.add('active');
            toggle.textContent = '−';
            
            anime({
                targets: content,
                maxHeight: [0, content.scrollHeight + 'px'],
                opacity: [0, 1],
                easing: 'easeOutExpo',
                duration: 400
            });
        } else {
            anime({
                targets: content,
                maxHeight: [content.scrollHeight + 'px', 0],
                opacity: [1, 0],
                easing: 'easeOutExpo',
                duration: 400,
                complete: () => {
                    content.classList.add('hidden');
                    toggle.classList.remove('active');
                    toggle.textContent = '+';
                }
            });
        }
    };
}

// Back to top functionality
function initializeBackToTop() {
    const backToTopButton = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopButton.style.opacity = '1';
            backToTopButton.style.transform = 'translateY(0)';
        } else {
            backToTopButton.style.opacity = '0';
            backToTopButton.style.transform = 'translateY(20px)';
        }
    });
    
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Ticket selection functionality
function initializeTicketSelection() {
    const ticketCards = document.querySelectorAll('.ticket-card');
    
    ticketCards.forEach((card, index) => {
        card.addEventListener('click', () => {
            // Remove active state from all cards
            ticketCards.forEach(c => c.classList.remove('border-fire-orange'));
            
            // Add active state to clicked card
            card.classList.add('border-fire-orange');
            
            // Animate selection
            anime({
                targets: card,
                scale: [1, 1.05, 1],
                duration: 300,
                easing: 'easeOutElastic(1, .8)'
            });
            
            // Show selection feedback
            showNotification('Ticket selected! Proceed to checkout.', 'success');
        });
    });
}

// Contact form functionality
function initializeContactForm() {
    const form = document.querySelector('#contact form');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Animate form submission
        anime({
            targets: form,
            scale: [1, 0.98, 1],
            duration: 200,
            easing: 'easeOutQuad'
        });
        
        // Show success message
        showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
        
        // Reset form
        form.reset();
    });
}

// Lightbox functionality
function openLightbox(index) {
    currentLightboxIndex = index;
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    
    lightboxImage.src = galleryImages[index];
    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');
    
    // Animate lightbox appearance
    anime({
        targets: lightbox,
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutQuad'
    });
    
    anime({
        targets: lightboxImage,
        scale: [0.8, 1],
        opacity: [0, 1],
        duration: 400,
        delay: 100,
        easing: 'easeOutElastic(1, .8)'
    });
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    
    anime({
        targets: lightbox,
        opacity: [1, 0],
        duration: 200,
        easing: 'easeOutQuad',
        complete: () => {
            lightbox.classList.add('hidden');
            lightbox.classList.remove('flex');
            document.body.style.overflow = 'auto';
        }
    });
}

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox.classList.contains('hidden')) {
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            navigateLightbox(-1);
        } else if (e.key === 'ArrowRight') {
            navigateLightbox(1);
        }
    }
});

function navigateLightbox(direction) {
    currentLightboxIndex += direction;
    
    if (currentLightboxIndex < 0) {
        currentLightboxIndex = galleryImages.length - 1;
    } else if (currentLightboxIndex >= galleryImages.length) {
        currentLightboxIndex = 0;
    }
    
    const lightboxImage = document.getElementById('lightboxImage');
    
    anime({
        targets: lightboxImage,
        opacity: [1, 0],
        duration: 150,
        easing: 'easeOutQuad',
        complete: () => {
            lightboxImage.src = galleryImages[currentLightboxIndex];
            anime({
                targets: lightboxImage,
                opacity: [0, 1],
                duration: 150,
                easing: 'easeOutQuad'
            });
        }
    });
}

// Notification system
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-24 right-6 z-50 px-6 py-4 rounded-lg font-montserrat font-bold text-white max-w-sm`;
    
    // Set background color based on type
    if (type === 'success') {
        notification.classList.add('bg-fire-orange');
    } else if (type === 'error') {
        notification.classList.add('bg-neon-red');
    } else {
        notification.classList.add('bg-warm-gray');
    }
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Animate notification
    anime({
        targets: notification,
        translateX: [300, 0],
        opacity: [0, 1],
        duration: 400,
        easing: 'easeOutExpo'
    });
    
    // Auto remove notification
    setTimeout(() => {
        anime({
            targets: notification,
            translateX: [0, 300],
            opacity: [1, 0],
            duration: 400,
            easing: 'easeOutExpo',
            complete: () => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }
        });
    }, 3000);
}

// Add click handlers for CTA buttons
document.addEventListener('DOMContentLoaded', () => {
    // Buy ticket buttons
    document.querySelectorAll('button').forEach(button => {
        if (button.textContent.includes('BUY') || button.textContent.includes('TICKET')) {
            button.addEventListener('click', () => {
                showNotification('Redirecting to secure checkout...', 'success');
                // In a real implementation, this would redirect to payment
                setTimeout(() => {
                    showNotification('This is a demo - payment system would be integrated here!', 'info');
                }, 1500);
            });
        }
        
        if (button.textContent.includes('JOIN') || button.textContent.includes('SUBSCRIBE')) {
            button.addEventListener('click', () => {
                showNotification('Welcome to the Party Fever family! 🔥', 'success');
            });
        }
        
        if (button.textContent.includes('AMBASSADOR')) {
            button.addEventListener('click', () => {
                showNotification('Ambassador application form would open here!', 'info');
            });
        }
    });
});

// Add hover effects for interactive elements
document.addEventListener('DOMContentLoaded', () => {
    // Social icons hover
    document.querySelectorAll('.social-icon').forEach(icon => {
        icon.addEventListener('mouseenter', () => {
            anime({
                targets: icon,
                scale: 1.1,
                rotate: '5deg',
                duration: 200,
                easing: 'easeOutQuad'
            });
        });
        
        icon.addEventListener('mouseleave', () => {
            anime({
                targets: icon,
                scale: 1,
                rotate: '0deg',
                duration: 200,
                easing: 'easeOutQuad'
            });
        });
    });
    
    // Gallery items hover
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('mouseenter', () => {
            anime({
                targets: item.querySelector('img'),
                scale: 1.1,
                duration: 400,
                easing: 'easeOutQuad'
            });
        });
        
        item.addEventListener('mouseleave', () => {
            anime({
                targets: item.querySelector('img'),
                scale: 1,
                duration: 400,
                easing: 'easeOutQuad'
            });
        });
    });
});

// Performance optimization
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

// Optimized scroll handler
const optimizedScrollHandler = debounce(() => {
    updateActiveNavigation();
    
    const backToTopButton = document.getElementById('backToTop');
    if (window.pageYOffset > 300) {
        backToTopButton.style.opacity = '1';
        backToTopButton.style.transform = 'translateY(0)';
    } else {
        backToTopButton.style.opacity = '0';
        backToTopButton.style.transform = 'translateY(20px)';
    }
}, 100);

window.addEventListener('scroll', optimizedScrollHandler);

// Initialize temperature gauge animation
function initializeTemperatureGauge() {
    const gauges = document.querySelectorAll('.temperature-gauge');
    
    gauges.forEach(gauge => {
        gauge.addEventListener('mouseenter', () => {
            anime({
                targets: gauge,
                scale: 1.05,
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
        
        gauge.addEventListener('mouseleave', () => {
            anime({
                targets: gauge,
                scale: 1,
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
    });
}

// Initialize all temperature gauges
document.addEventListener('DOMContentLoaded', initializeTemperatureGauge);

// Console easter egg
console.log('%c🔥 PARTY FEVER 38° 🔥', 'color: #FF6600; font-size: 24px; font-weight: bold;');
console.log('%cWelcome to the hottest student parties in Madrid!', 'color: #FFFFFF; font-size: 14px;');
console.log('%cReady to turn up the heat? Visit us at partyfevermadrid.com', 'color: #FF3300; font-size: 12px;');