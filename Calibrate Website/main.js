// Calibrate Network - Main JavaScript File
// Handles all interactive functionality across the website

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeTypewriter();
    initializeScrollAnimations();
    initializeCarousels();
    initializeServiceCalculator();
    initializeParticleBackground();
    initializeCounters();
    initializeFormValidation();
    
    console.log('Calibrate Network website initialized');
});

// Typewriter Effect for Hero Headline
function initializeTypewriter() {
    const typewriterElement = document.getElementById('typed-headline');
    if (typewriterElement) {
        const typed = new Typed('#typed-headline', {
            strings: [
                'Big enough to scale.',
                'Small enough to care.',
                'Disciplined enough to perform.'
            ],
            typeSpeed: 60,
            backSpeed: 40,
            backDelay: 2000,
            startDelay: 500,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }
}

// Scroll-triggered animations
function initializeScrollAnimations() {
    const revealElements = document.querySelectorAll('.reveal-element');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}

// Initialize Carousels/Sliders
function initializeCarousels() {
    // Integrations slider on homepage
    const integrationsSlider = document.getElementById('integrations-slider');
    if (integrationsSlider) {
        new Splide('#integrations-slider', {
            type: 'loop',
            perPage: 4,
            perMove: 1,
            gap: '1rem',
            autoplay: true,
            interval: 3000,
            pauseOnHover: true,
            breakpoints: {
                768: {
                    perPage: 2,
                },
                480: {
                    perPage: 1,
                }
            }
        }).mount();
    }
}

// Service Calculator (Services page)
function initializeServiceCalculator() {
    const orderVolumeSlider = document.getElementById('order-volume');
    const packageWeightSlider = document.getElementById('package-weight');
    const storageSlider = document.getElementById('storage-needs');
    
    if (orderVolumeSlider) {
        // Update display values when sliders change
        orderVolumeSlider.addEventListener('input', updateCalculator);
        packageWeightSlider.addEventListener('input', updateCalculator);
        storageSlider.addEventListener('input', updateCalculator);
        
        // Update when checkboxes change
        const checkboxes = document.querySelectorAll('#kitting-service, #returns-service, #temperature-service');
        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', updateCalculator);
        });
        
        // Initial calculation
        updateCalculator();
    }
}

function updateCalculator() {
    const orderVolume = parseInt(document.getElementById('order-volume').value);
    const packageWeight = parseFloat(document.getElementById('package-weight').value);
    const storage = parseInt(document.getElementById('storage-needs').value);
    
    // Update display values
    document.getElementById('order-volume-value').textContent = orderVolume.toLocaleString();
    document.getElementById('package-weight-value').textContent = packageWeight;
    document.getElementById('storage-value').textContent = storage;
    
    // Calculate costs
    const baseFulfillmentCost = orderVolume * 2.5; // $2.50 per order
    const weightSurcharge = packageWeight > 2 ? (packageWeight - 2) * 0.5 * orderVolume : 0;
    const storageCost = storage * 15; // $15 per pallet
    
    let additionalCost = 0;
    if (document.getElementById('kitting-service').checked) {
        additionalCost += orderVolume * 0.5;
    }
    if (document.getElementById('returns-service').checked) {
        additionalCost += orderVolume * 0.2 * 2; // 20% return rate, $2 per return
    }
    if (document.getElementById('temperature-service').checked) {
        additionalCost += storage * 5; // $5 per pallet for temperature control
    }
    
    const totalCost = baseFulfillmentCost + weightSurcharge + storageCost + additionalCost;
    const savings = Math.round(totalCost * 0.3); // Estimated 30% savings vs self-fulfillment
    
    // Update display
    document.getElementById('fulfillment-cost').textContent = `$${(baseFulfillmentCost + weightSurcharge).toLocaleString()}`;
    document.getElementById('storage-cost').textContent = `$${storageCost.toLocaleString()}`;
    document.getElementById('additional-cost').textContent = `$${additionalCost.toLocaleString()}`;
    document.getElementById('total-cost').textContent = `$${totalCost.toLocaleString()}`;
    document.getElementById('savings-amount').textContent = `$${savings.toLocaleString()}/month`;
}

// Particle Background for Hero Section
function initializeParticleBackground() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    
    let particles = [];
    let mouse = { x: 0, y: 0 };
    
    // p5.js sketch for particle background
    const sketch = (p) => {
        p.setup = () => {
            const canvas = p.createCanvas(window.innerWidth, window.innerHeight);
            canvas.parent('particles-canvas');
            
            // Create particles
            for (let i = 0; i < 50; i++) {
                particles.push({
                    x: p.random(p.width),
                    y: p.random(p.height),
                    vx: p.random(-0.5, 0.5),
                    vy: p.random(-0.5, 0.5),
                    size: p.random(2, 6),
                    opacity: p.random(0.1, 0.3)
                });
            }
        };
        
        p.draw = () => {
            p.clear();
            
            // Update and draw particles
            particles.forEach(particle => {
                // Update position
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // Wrap around edges
                if (particle.x < 0) particle.x = p.width;
                if (particle.x > p.width) particle.x = 0;
                if (particle.y < 0) particle.y = p.height;
                if (particle.y > p.height) particle.y = 0;
                
                // Draw particle
                p.fill(255, 255, 255, particle.opacity * 255);
                p.noStroke();
                p.ellipse(particle.x, particle.y, particle.size);
            });
            
            // Draw connections
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dist = p.dist(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                    if (dist < 100) {
                        const alpha = p.map(dist, 0, 100, 0.1, 0);
                        p.stroke(255, 255, 255, alpha * 255);
                        p.strokeWeight(1);
                        p.line(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                    }
                }
            }
        };
        
        p.windowResized = () => {
            p.resizeCanvas(window.innerWidth, window.innerHeight);
        };
        
        p.mouseMoved = () => {
            mouse.x = p.mouseX;
            mouse.y = p.mouseY;
        };
    };
    
    new p5(sketch);
}

// Animated Counters
function initializeCounters() {
    const counters = document.querySelectorAll('.metric-counter');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                
                animateCounter(counter, target);
                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const duration = 2000; // 2 seconds
    const stepTime = duration / 100;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        // Format number with appropriate suffix
        let displayValue;
        if (target >= 1000000) {
            displayValue = (current / 1000000).toFixed(1) + 'M';
        } else if (target >= 1000) {
            displayValue = (current / 1000).toFixed(0) + 'K';
        } else {
            displayValue = Math.floor(current).toString();
        }
        
        element.textContent = displayValue;
    }, stepTime);
}

// Form Validation and Enhancement
function initializeFormValidation() {
    // Add smooth scrolling to anchor links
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
    
    // Phone number formatting
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 6) {
                value = value.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
            } else if (value.length >= 3) {
                value = value.replace(/(\d{3})(\d{3})/, '($1) $2');
            }
            e.target.value = value;
        });
    });
    
    // Email validation
    const emailInputs = document.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        input.addEventListener('blur', function(e) {
            const email = e.target.value;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (email && !emailRegex.test(email)) {
                e.target.classList.add('error');
                showFieldError(e.target, 'Please enter a valid email address');
            } else {
                e.target.classList.remove('error');
                hideFieldError(e.target);
            }
        });
    });
}

function showFieldError(field, message) {
    // Remove existing error message
    hideFieldError(field);
    
    // Create error message element
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error text-red-500 text-sm mt-1';
    errorElement.textContent = message;
    
    // Insert after field
    field.parentNode.insertBefore(errorElement, field.nextSibling);
}

function hideFieldError(field) {
    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
        errorElement.remove();
    }
}

// Utility Functions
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

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Mobile Menu Toggle (if needed)
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) {
        mobileMenu.classList.toggle('hidden');
    }
}

// Smooth scroll for navigation links
function smoothScrollTo(targetId) {
    const target = document.getElementById(targetId);
    if (target) {
        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Analytics and Tracking (placeholder)
function trackEvent(eventName, properties = {}) {
    console.log('Event tracked:', eventName, properties);
    // Implement your analytics tracking here
}

// Performance monitoring
function measurePageLoad() {
    window.addEventListener('load', function() {
        const loadTime = performance.now();
        console.log(`Page loaded in ${loadTime.toFixed(2)}ms`);
        trackEvent('page_load_time', { loadTime: loadTime });
    });
}

// Initialize performance monitoring
measurePageLoad();

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    trackEvent('javascript_error', {
        message: e.message,
        filename: e.filename,
        lineno: e.lineno
    });
});

// Resize handler
window.addEventListener('resize', debounce(function() {
    // Handle responsive adjustments
    const width = window.innerWidth;
    
    if (width < 768) {
        // Mobile adjustments
        document.body.classList.add('mobile');
        document.body.classList.remove('desktop');
    } else {
        // Desktop adjustments
        document.body.classList.add('desktop');
        document.body.classList.remove('mobile');
    }
}, 250));

// Lazy loading for images
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
initializeLazyLoading();

// Export functions for use in other scripts
window.CalibrateNetwork = {
    smoothScrollTo,
    toggleMobileMenu,
    trackEvent,
    debounce,
    throttle
};