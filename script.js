/**
 * Uttarakhand Landing Page - JavaScript
 * Interactive features for mountain photo backgrounds
 */

document.addEventListener('DOMContentLoaded', function() {
    initAll();
});

function initAll() {
    initScrollAnimations();
    initSmoothScroll();
    initCounterAnimation();
    initMouseFollower();
    initButtonRipples();
}

/**
 * Scroll-triggered animations using Intersection Observer
 */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(
        '.fact-card, .about-card, .feature-box, .kumbh-card, .quote-container'
    );
    
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 80);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(el => {
        el.classList.add('fade-in-up');
        observer.observe(el);
    });
}

/**
 * Smooth scroll for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                const navHeight = document.querySelector('.navbar')?.offsetHeight || 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Number counter animation
 */
function initCounterAnimation() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    if (!statNumbers.length) return;
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const text = target.textContent;
                
                if (/\d/.test(text)) {
                    animateValue(target);
                }
                
                observer.unobserve(target);
            }
        });
    }, observerOptions);
    
    statNumbers.forEach(stat => observer.observe(stat));
}

function animateValue(element) {
    const text = element.textContent;
    const hasComma = text.includes(',');
    const hasSpace = text.includes(' ');
    
    let number = parseInt(text.replace(/[^0-9]/g, ''));
    let suffix = text.replace(/[0-9,]/g, '').trim();
    
    if (isNaN(number)) return;
    
    const duration = 2000;
    const steps = 60;
    const increment = number / steps;
    let current = 0;
    let stepCount = 0;
    
    const timer = setInterval(() => {
        stepCount++;
        current = Math.min(number, increment * stepCount);
        
        let displayValue = Math.floor(current).toLocaleString();
        if (hasSpace) {
            element.textContent = `${displayValue} ${suffix}`;
        } else if (hasComma) {
            element.textContent = displayValue;
        } else {
            element.textContent = `${displayValue}${suffix}`;
        }
        
        if (stepCount >= steps) {
            clearInterval(timer);
            element.textContent = text;
        }
    }, duration / steps);
}

/**
 * Mouse follower effect for hero
 */
function initMouseFollower() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    hero.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 15;
        const y = (e.clientY / window.innerHeight - 0.5) * 15;
        
        const content = hero.querySelector('.hero-content');
        if (content) {
            content.style.transform = `translate(${x * 0.5}px, ${y * 0.3}px)`;
        }
    });
    
    hero.addEventListener('mouseleave', () => {
        const content = hero.querySelector('.hero-content');
        if (content) {
            content.style.transform = 'translate(0, 0)';
        }
    });
}

/**
 * Button ripple effect
 */
function initButtonRipples() {
    document.querySelectorAll('.cta-button').forEach(btn => {
        btn.addEventListener('click', function(e) {
            createRipple(e, this);
        });
    });
}

function createRipple(event, button) {
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.4);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
    `;
    
    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

/**
 * Add ripple animation style
 */
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

/**
 * Navbar scroll effect
 */
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    }
});

/**
 * Loading animation
 */
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    
    console.log('🌄 Uttarakhand Landing Page with Real Mountain Photos Loaded!');
    console.log('🕉️ Kumbh Mela - Experience the divine spiritual gathering');
    
    document.body.classList.add('loaded');
});

/**
 * Feature box hover effects
 */
function initFeatureBoxEffects() {
    const featureBoxes = document.querySelectorAll('.feature-box');
    
    featureBoxes.forEach(box => {
        box.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        box.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Initialize feature box effects
document.addEventListener('DOMContentLoaded', initFeatureBoxEffects);

/**
 * Intersection Observer for section headers
 */
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.section-header').forEach(header => {
    sectionObserver.observe(header);
});

