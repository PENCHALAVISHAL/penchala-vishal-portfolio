// ========================================
// LOADING SCREEN
// ========================================
window.addEventListener('load', () => {
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');
        loadingScreen.style.opacity = '0';
        loadingScreen.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 1500);
});

// ========================================
// SCROLL PROGRESS INDICATOR
// ========================================
window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    document.getElementById('scroll-progress').style.width = scrolled + '%';
});

// ========================================
// INITIALIZE AOS
// ========================================
AOS.init({ 
    duration: 1000, 
    once: true, 
    offset: 100,
    easing: 'ease-out-cubic'
});

// ========================================
// MOBILE MENU
// ========================================
document.getElementById('mobile-menu-btn').addEventListener('click', () => {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
    
    // Animate menu items
    if (!menu.classList.contains('hidden')) {
        const menuItems = menu.querySelectorAll('a');
        menuItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-20px)';
            setTimeout(() => {
                item.style.transition = 'all 0.3s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateX(0)';
            }, index * 50);
        });
    }
});

// Close mobile menu on link click
document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('mobile-menu').classList.add('hidden');
    });
});

// ========================================
// TYPEWRITER EFFECT
// ========================================
const texts = [
    'AI Product Developer',
    'Tech Innovator',
    'Problem Solver',
    'Full-Stack Developer',
    'ML Engineer'
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriter() {
    const typewriterEl = document.getElementById('typewriter');
    const currentText = texts[textIndex];
    
    if (isDeleting) {
        typewriterEl.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typewriterEl.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentText.length) {
        setTimeout(() => { isDeleting = true; }, 2000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
    }

    setTimeout(typeWriter, isDeleting ? 50 : 100);
}

// Start typewriter
setTimeout(typeWriter, 1000);

// ========================================
// 3D FLUID GRADIENT BLOB ANIMATION
// ========================================
window.addEventListener('load', () => {
    const canvas = document.getElementById('fluid-canvas');
    if (!canvas) {
        console.error('Canvas element not found!');
        return;
    }
    
    console.log('Initializing fluid canvas animation...');
    
    const ctx = canvas.getContext('2d');
    let width, height;
    let simplex;
    
    // Initialize simplex noise with fallback
    try {
        if (typeof SimplexNoise !== 'undefined') {
            simplex = new SimplexNoise();
            console.log('SimplexNoise loaded successfully');
        } else {
            console.warn('SimplexNoise not available, using simple animation');
        }
    } catch (error) {
        console.warn('SimplexNoise initialization failed, using simple animation:', error);
    }
    
    // Color palette
    const colors = [
        { r: 184, g: 124, b: 76 },  // Caramel #B87C4C
        { r: 168, g: 187, b: 163 }, // Sage Green #A8BBA3
        { r: 235, g: 217, b: 209 }  // Blush #EBD9D1
    ];
    
    // Blob particles
    class Blob {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.radius = Math.random() * 200 + 150;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.colorIndex = Math.floor(Math.random() * colors.length);
            this.noiseOffsetX = Math.random() * 1000;
            this.noiseOffsetY = Math.random() * 1000;
        }
        
        update(time) {
            if (simplex) {
                try {
                    const noiseX = simplex.noise2D(this.noiseOffsetX + time * 0.0001, 0) * 2;
                    const noiseY = simplex.noise2D(0, this.noiseOffsetY + time * 0.0001) * 2;
                    
                    this.x += this.vx + noiseX;
                    this.y += this.vy + noiseY;
                } catch (error) {
                    // Fallback to simple movement
                    this.x += this.vx;
                    this.y += this.vy;
                }
            } else {
                // Simple sine wave movement as fallback
                this.x += this.vx + Math.sin(time * 0.0005 + this.noiseOffsetX) * 0.5;
                this.y += this.vy + Math.cos(time * 0.0005 + this.noiseOffsetY) * 0.5;
            }
            
            // Wrap around edges
            if (this.x < -this.radius) this.x = width + this.radius;
            if (this.x > width + this.radius) this.x = -this.radius;
            if (this.y < -this.radius) this.y = height + this.radius;
            if (this.y > height + this.radius) this.y = -this.radius;
        }
        
        draw(time) {
            const color = colors[this.colorIndex];
            const pulseRadius = this.radius + Math.sin(time * 0.001 + this.noiseOffsetX) * 20;
            
            // Create radial gradient
            const gradient = ctx.createRadialGradient(
                this.x, this.y, 0,
                this.x, this.y, pulseRadius
            );
            
            gradient.addColorStop(0, `rgba(${color.r}, ${color.g}, ${color.b}, 0.8)`);
            gradient.addColorStop(0.5, `rgba(${color.r}, ${color.g}, ${color.b}, 0.4)`);
            gradient.addColorStop(1, `rgba(${color.r}, ${color.g}, ${color.b}, 0)`);
            
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(this.x, this.y, pulseRadius, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    // Create blobs
    const blobs = [];
    const blobCount = 5;
    
    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        console.log(`Canvas resized to ${width}x${height}`);
    }
    
    function init() {
        resize();
        blobs.length = 0; // Clear existing blobs
        for (let i = 0; i < blobCount; i++) {
            blobs.push(new Blob());
        }
        console.log(`${blobCount} blobs created`);
    }
    
    let startTime = Date.now();
    let animationFrameId;
    
    function animate() {
        const time = Date.now() - startTime;
        
        // Clear with background color
        ctx.fillStyle = '#F7F4EA';
        ctx.fillRect(0, 0, width, height);
        
        // Apply blur filter
        ctx.filter = 'blur(60px)';
        
        // Update and draw blobs
        blobs.forEach(blob => {
            blob.update(time);
            blob.draw(time);
        });
        
        // Reset filter
        ctx.filter = 'none';
        
        animationFrameId = requestAnimationFrame(animate);
    }
    
    // Handle resize
    window.addEventListener('resize', () => {
        resize();
    });
    
    // Start animation
    init();
    animate();
    console.log('Fluid canvas animation started');
    
    // Cleanup on page unload
    window.addEventListener('beforeunload', () => {
        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
        }
    });
});

// ========================================
// SMOOTH SCROLL
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = document.getElementById('main-nav').offsetHeight;
            const targetPosition = target.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// ACTIVE NAV LINK ON SCROLL
// ========================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    const navHeight = document.getElementById('main-nav').offsetHeight;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - navHeight - 100;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('text-accent');
        link.classList.add('text-text-secondary');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.remove('text-text-secondary');
            link.classList.add('text-accent');
        }
    });
});

// ========================================
// NAVBAR BACKGROUND ON SCROLL
// ========================================
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const nav = document.getElementById('main-nav');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        nav.style.background = 'rgba(247, 244, 234, 0.95)';
        nav.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        nav.style.background = 'rgba(247, 244, 234, 0.8)';
        nav.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// ========================================
// SKILL BARS ANIMATION
// ========================================
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const skillBars = entry.target.querySelectorAll('.skill-bar');
            skillBars.forEach(bar => {
                const width = bar.getAttribute('data-width');
                setTimeout(() => {
                    bar.style.width = width;
                }, 100);
            });
            skillsObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

const skillsSection = document.getElementById('skills');
if (skillsSection) {
    skillsObserver.observe(skillsSection);
}

// Radar chart removed as per user request - using percentage bars instead

// GitHub Activity section removed as per user request

// ========================================
// RESUME DOWNLOAD (NO COUNTER)
// ========================================
const resumeBtn = document.getElementById('resume-download-btn');

if (resumeBtn) {
    resumeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Show notification
        showNotification('Resume download started! 📄', 'success');
        
        // Trigger download - using the actual resume file
        const link = document.createElement('a');
        link.href = 'PENCHALA VISHAL_Resume (2).pdf';
        link.download = 'PENCHALA_VISHAL_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });
}

// ========================================
// CONTACT FORM
// ========================================
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Show loading state
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="animate-spin inline-block">⏳</span> Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission (replace with your actual API endpoint)
    setTimeout(() => {
        formStatus.className = 'text-center text-sm mt-4 text-green-400';
        formStatus.textContent = '✓ Message sent successfully! I\'ll get back to you soon.';
        formStatus.classList.remove('hidden');
        
        // Reset form
        contactForm.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        showNotification('Message sent successfully! 🎉', 'success');
        
        // Hide status after 5 seconds
        setTimeout(() => {
            formStatus.classList.add('hidden');
        }, 5000);
    }, 1500);
    
    // For actual implementation, use FormSpree or EmailJS:
    /*
    try {
        const response = await fetch('YOUR_FORMSPREE_ENDPOINT', {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
        });
        
        if (response.ok) {
            // Success handling
        } else {
            // Error handling
        }
    } catch (error) {
        console.error('Error:', error);
    }
    */
});

// ========================================
// SCROLL TO TOP BUTTON
// ========================================
const scrollTopBtn = document.getElementById('scroll-to-top');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
        scrollTopBtn.classList.remove('hidden');
    } else {
        scrollTopBtn.classList.add('hidden');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========================================
// NOTIFICATION SYSTEM
// ========================================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-6 z-[70] px-6 py-4 rounded-lg shadow-2xl transform translate-x-full transition-all duration-500 ${
        type === 'success' ? 'bg-green-500' : 'bg-blue-500'
    } text-white font-medium`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(150%)';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 3000);
}

// ========================================
// MICRO-INTERACTIONS
// ========================================

// Card tilt effect
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'transform 0.3s ease';
    });
    
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
});

// Button ripple effect
document.querySelectorAll('button, a[class*="bg-"]').forEach(element => {
    element.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.className = 'ripple';
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// ========================================
// FLOATING PARTICLES ANIMATION
// ========================================
const particles = document.querySelectorAll('.particle');
particles.forEach((particle, index) => {
    const size = Math.random() * 4 + 2;
    const duration = Math.random() * 20 + 15;
    const delay = Math.random() * 5;
    const x = Math.random() * 100;
    
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.left = x + '%';
    particle.style.bottom = '-20px';
    particle.style.animationDuration = duration + 's';
    particle.style.animationDelay = delay + 's';
});

// ========================================
// PERFORMANCE MONITORING
// ========================================
if ('performance' in window) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log(`Page Load Time: ${pageLoadTime}ms`);
        }, 0);
    });
}
