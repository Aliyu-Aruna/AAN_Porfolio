// Hamburger Menu Toggle
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });

        // Close menu when a link is clicked
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
            });
        });
    }
});

// Network Particle Animation
class Particle {
    constructor(canvas) {
        this.canvas = canvas;
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 2;
        this.vy = (Math.random() - 0.5) * 2;
        this.radius = Math.random() * 3 + 2;
        this.opacity = Math.random() * 0.5 + 0.3;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off edges
        if (this.x - this.radius < 0 || this.x + this.radius > this.canvas.width) {
            this.vx = -this.vx;
            this.x = Math.max(this.radius, Math.min(this.canvas.width - this.radius, this.x));
        }
        if (this.y - this.radius < 0 || this.y + this.radius > this.canvas.height) {
            this.vy = -this.vy;
            this.y = Math.max(this.radius, Math.min(this.canvas.height - this.radius, this.y));
        }
    }

    draw(ctx) {
        ctx.fillStyle = `rgba(0, 212, 255, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
    }
}

class NetworkParticles {
    constructor() {
        this.canvas = document.getElementById('particleCanvas');
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 80;
        this.connectionDistance = 150;

        this.resizeCanvas();
        this.createParticles();
        this.animate();

        window.addEventListener('resize', () => this.resizeCanvas());
    }

    resizeCanvas() {
        const hero = document.querySelector('.hero');
        if (hero) {
            this.canvas.width = hero.clientWidth;
            this.canvas.height = hero.clientHeight;
        }
    }

    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push(new Particle(this.canvas));
        }
    }

    drawLine(p1, p2, distance) {
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < this.connectionDistance) {
            const opacity = (1 - dist / this.connectionDistance) * 0.3;
            this.ctx.strokeStyle = `rgba(0, 212, 255, ${opacity})`;
            this.ctx.lineWidth = 1;
            this.ctx.beginPath();
            this.ctx.moveTo(p1.x, p1.y);
            this.ctx.lineTo(p2.x, p2.y);
            this.ctx.stroke();
        }
    }

    animate = () => {
        // Clear canvas with semi-transparent background for trail effect
        this.ctx.fillStyle = 'rgba(11, 61, 145, 0.1)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Update and draw particles
        for (let i = 0; i < this.particles.length; i++) {
            this.particles[i].update();
            this.particles[i].draw(this.ctx);
        }

        // Draw connections between nearby particles
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                this.drawLine(this.particles[i], this.particles[j]);
            }
        }

        requestAnimationFrame(this.animate);
    };
}

// Initialize network particles when DOM is ready
let networkParticles;

// Typing Animation
const typingText = document.querySelector('.typing-text');
const cursor = document.querySelector('.cursor');
const textArray = [
    'Network & Telecom Engineer',
    'Web Developer',
    'Graphics Designer',
    'Tech Enthusiast'
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriter() {
    const currentText = textArray[textIndex];
    
    if (isDeleting) {
        typingText.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }
    
    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        setTimeout(typeWriter, 2000);
        return;
    }
    
    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % textArray.length;
        setTimeout(typeWriter, 500);
        return;
    }
    
    const speed = isDeleting ? 50 : 100;
    setTimeout(typeWriter, speed);
}

// Start typing animation after page loads
document.addEventListener('DOMContentLoaded', () => {
    // Initialize network particles
    networkParticles = new NetworkParticles();
    
    typeWriter();

    // Progressive reveal & animated progress bars using IntersectionObserver
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                el.classList.add('reveal-active');

                // Stagger any children marked as reveal-child
                const children = el.querySelectorAll('.reveal-child');
                children.forEach((child, i) => {
                    const delay = i * 120; // ms
                    child.style.setProperty('--reveal-delay', `${delay}ms`);
                    setTimeout(() => child.classList.add('reveal-active'), delay);
                });

                // Animate progress bars inside this revealed section (only if using data-progress)
                const progresses = el.querySelectorAll('.progress');
                progresses.forEach((p, i) => {
                    const dataTarget = p.getAttribute('data-progress') || p.dataset.progress;
                    if (dataTarget) {
                        p.classList.add('animate');
                        setTimeout(() => { p.style.width = dataTarget; }, 60 + i * 140);
                    }
                });

                observer.unobserve(el);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(el => revealObserver.observe(el));

// Initialize EmailJS
emailjs.init("YOUR_PUBLIC_KEY_HERE");

// Contact form submission with EmailJS
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        try {
            const templateParams = {
                from_name: document.getElementById('from_name').value,
                from_email: document.getElementById('from_email').value,
                message: document.getElementById('message').value,
                to_email: 'aliyuarunanjaire@gmail.com'
            };
            
            const response = await emailjs.send(
                'YOUR_SERVICE_ID_HERE',
                'YOUR_TEMPLATE_ID_HERE',
                templateParams
            );
            
            if (response.status === 200) {
                formMessage.textContent = '✓ Message sent successfully! I\'ll get back to you soon.';
                formMessage.style.display = 'block';
                formMessage.style.color = '#28a745';
                contactForm.reset();
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 5000);
            }
        } catch (error) {
            console.error('EmailJS error:', error);
            formMessage.textContent = '✗ Error sending message. Please try again or email me directly.';
            formMessage.style.display = 'block';
            formMessage.style.color = '#dc3545';
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
}
});

// Toggle Certificate Visibility
function toggleCertificate() {
    const certImage = document.getElementById('camtelCert');
    const certBtn = document.querySelector('.cert-toggle-btn');
    
    if (certImage.style.display === 'none') {
        certImage.style.display = 'block';
        certBtn.textContent = 'Click to hide certificate';
    } else {
        certImage.style.display = 'none';
        certBtn.textContent = 'Click to view certificate';
    }
}