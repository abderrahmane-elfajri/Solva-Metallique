/* ============================================================
   SOLVA METALLIQUE - Premium Industrial Website
   Budget: $30,000 | JavaScript Engine
   ============================================================ */

(function() {
    'use strict';

    // ============ CONFIGURATION ============
    const CONFIG = {
        scrollOffset: 100,
        particleCount: 50,
        particleColor: 'rgba(247, 148, 29, ',
        revealThreshold: 0.15,
        counterDuration: 2000,
        loaderDelay: 2200,
        smoothScrollOffset: 80
    };

    // ============ DOM ELEMENTS CACHE ============
    const DOM = {};

    function cacheDOM() {
        DOM.loader = document.getElementById('pageLoader');
        DOM.navbar = document.getElementById('navbar');
        DOM.mobileMenuBtn = document.getElementById('mobileMenuBtn');
        DOM.navLinks = document.getElementById('navLinks');
        DOM.mobileOverlay = document.getElementById('mobileOverlay');
        DOM.particlesCanvas = document.getElementById('particles-canvas');
        DOM.customCursor = document.querySelector('.custom-cursor');
        DOM.cursorDot = document.querySelector('.cursor-dot');
        DOM.revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-rotate');
        DOM.counterElements = document.querySelectorAll('[data-count]');
        DOM.testimonialDots = document.querySelectorAll('.testimonial-dot');
        DOM.testimonialCards = document.querySelectorAll('.testimonial-card');
    }

    // ============ PAGE LOADER ============
    function initLoader() {
        if (!DOM.loader) return;

        const percentageEl = DOM.loader.querySelector('.loader-percentage');
        let progress = 0;

        const interval = setInterval(() => {
            progress += Math.random() * 15 + 5;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                if (percentageEl) percentageEl.textContent = '100%';

                setTimeout(() => {
                    DOM.loader.classList.add('hidden');
                    document.body.style.overflow = '';
                    initAnimations();
                }, 400);
            } else {
                if (percentageEl) percentageEl.textContent = Math.floor(progress) + '%';
            }
        }, 150);

        document.body.style.overflow = 'hidden';
    }

    // ============ PARTICLES SYSTEM ============
    function initParticles() {
        if (!DOM.particlesCanvas) return;

        const ctx = DOM.particlesCanvas.getContext('2d');
        let particles = [];
        let animationId;
        let isActive = true;

        function resize() {
            DOM.particlesCanvas.width = window.innerWidth;
            DOM.particlesCanvas.height = window.innerHeight;
        }

        function createParticle() {
            return {
                x: Math.random() * DOM.particlesCanvas.width,
                y: Math.random() * DOM.particlesCanvas.height,
                size: Math.random() * 2 + 0.5,
                speedX: (Math.random() - 0.5) * 0.3,
                speedY: (Math.random() - 0.5) * 0.3 - 0.2,
                opacity: Math.random() * 0.5 + 0.1,
                life: Math.random() * 100 + 100
            };
        }

        function init() {
            resize();
            particles = [];
            for (let i = 0; i < CONFIG.particleCount; i++) {
                particles.push(createParticle());
            }
        }

        function animate() {
            if (!isActive) return;

            ctx.clearRect(0, 0, DOM.particlesCanvas.width, DOM.particlesCanvas.height);

            particles.forEach((p, i) => {
                p.x += p.speedX;
                p.y += p.speedY;
                p.life--;

                if (p.life <= 0 || p.y < -10 || p.x < -10 || p.x > DOM.particlesCanvas.width + 10) {
                    particles[i] = createParticle();
                    particles[i].y = DOM.particlesCanvas.height + 10;
                }

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = CONFIG.particleColor + p.opacity + ')';
                ctx.fill();
            });

            animationId = requestAnimationFrame(animate);
        }

        // Visibility check
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                isActive = false;
                cancelAnimationFrame(animationId);
            } else {
                isActive = true;
                animate();
            }
        });

        window.addEventListener('resize', resize);
        init();
        animate();
    }

    // ============ CUSTOM CURSOR ============
    function initCustomCursor() {
        if (!DOM.customCursor || !DOM.cursorDot) return;
        if (window.matchMedia('(pointer: coarse)').matches) return;

        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        let dotX = 0, dotY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animateCursor() {
            cursorX += (mouseX - cursorX) * 0.15;
            cursorY += (mouseY - cursorY) * 0.15;
            dotX += (mouseX - dotX) * 0.35;
            dotY += (mouseY - dotY) * 0.35;

            DOM.customCursor.style.left = cursorX + 'px';
            DOM.customCursor.style.top = cursorY + 'px';
            DOM.cursorDot.style.left = dotX + 'px';
            DOM.cursorDot.style.top = dotY + 'px';

            requestAnimationFrame(animateCursor);
        }

        // Hover effects
        const hoverElements = document.querySelectorAll('a, button, .service-card, .project-card, .why-card, .stat-card, .about-feature');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => DOM.customCursor.classList.add('hover'));
            el.addEventListener('mouseleave', () => DOM.customCursor.classList.remove('hover'));
        });

        document.addEventListener('mousedown', () => DOM.customCursor.classList.add('click'));
        document.addEventListener('mouseup', () => DOM.customCursor.classList.remove('click'));

        animateCursor();
    }

    // ============ NAVBAR SCROLL ============
    function initNavbar() {
        if (!DOM.navbar) return;

        let lastScroll = 0;

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 50) {
                DOM.navbar.classList.add('scrolled');
            } else {
                DOM.navbar.classList.remove('scrolled');
            }

            lastScroll = currentScroll;
        }, { passive: true });
    }

    // ============ MOBILE MENU ============
    function initMobileMenu() {
        if (!DOM.mobileMenuBtn || !DOM.navLinks) return;

        function setMenu(open) {
            DOM.mobileMenuBtn.classList.toggle('active', open);
            DOM.navLinks.classList.toggle('active', open);
            if (DOM.mobileOverlay) DOM.mobileOverlay.classList.toggle('active', open);
            document.body.classList.toggle('menu-open', open);
            DOM.mobileMenuBtn.setAttribute('aria-expanded', String(open));
            DOM.mobileMenuBtn.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
        }

        function toggleMenu() { setMenu(!DOM.navLinks.classList.contains('active')); }

        DOM.mobileMenuBtn.addEventListener('click', toggleMenu);

        if (DOM.mobileOverlay) {
            DOM.mobileOverlay.addEventListener('click', toggleMenu);
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && DOM.navLinks.classList.contains('active')) setMenu(false);
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 768 && DOM.navLinks.classList.contains('active')) setMenu(false);
        });

        // Close on link click
        DOM.navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (DOM.navLinks.classList.contains('active')) {
                    toggleMenu();
                }
            });
        });
    }

    // ============ SMOOTH SCROLL ============
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const offset = target.getBoundingClientRect().top + window.pageYOffset - CONFIG.smoothScrollOffset;
                    window.scrollTo({
                        top: offset,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // ============ SCROLL REVEAL ============
    function initScrollReveal() {
        if (!DOM.revealElements.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: CONFIG.revealThreshold,
            rootMargin: '0px 0px -50px 0px'
        });

        DOM.revealElements.forEach(el => observer.observe(el));
    }

    // ============ COUNTER ANIMATION ============
    function initCounters() {
        if (!DOM.counterElements.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.dataset.count);
                    const duration = CONFIG.counterDuration;
                    const startTime = performance.now();

                    function update(currentTime) {
                        const elapsed = currentTime - startTime;
                        const progress = Math.min(elapsed / duration, 1);

                        // Ease out expo
                        const easeProgress = 1 - Math.pow(1 - progress, 3);
                        const current = Math.floor(easeProgress * target);

                        el.textContent = current;

                        if (progress < 1) {
                            requestAnimationFrame(update);
                        } else {
                            el.textContent = target;
                        }
                    }

                    requestAnimationFrame(update);
                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.5 });

        DOM.counterElements.forEach(el => observer.observe(el));
    }

    // ============ TESTIMONIALS SLIDER ============
    function initTestimonials() {
        if (!DOM.testimonialDots.length || !DOM.testimonialCards.length) return;

        let currentIndex = 0;

        function showTestimonial(index) {
            DOM.testimonialCards.forEach((card, i) => {
                card.style.display = i === index ? 'block' : 'none';
                card.style.animation = i === index ? 'fadeInUp 0.6s var(--ease-expo-out) both' : 'none';
            });

            DOM.testimonialDots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
        }

        DOM.testimonialDots.forEach((dot, i) => {
            dot.addEventListener('click', () => {
                currentIndex = i;
                showTestimonial(currentIndex);
            });
        });

        // Auto-advance
        setInterval(() => {
            currentIndex = (currentIndex + 1) % DOM.testimonialCards.length;
            showTestimonial(currentIndex);
        }, 6000);

        showTestimonial(0);
    }

    // ============ PARALLAX EFFECT ============
    function initParallax() {
        const parallaxElements = document.querySelectorAll('.about-visual');

        window.addEventListener('scroll', () => {
            const scrollY = window.pageYOffset;

            parallaxElements.forEach((el, i) => {
                const speed = 0.1 + (i * 0.05);
                el.style.transform = `translateY(${scrollY * speed}px)`;
            });
        }, { passive: true });
    }

    // ============ FORM VALIDATION ============
    function initFormValidation() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = form.querySelector('[name="name"]');
            const email = form.querySelector('[name="email"]');
            const phone = form.querySelector('[name="phone"]');
            const message = form.querySelector('[name="message"]');

            let isValid = true;

            // Simple validation
            [name, email, phone, message].forEach(field => {
                if (!field.value.trim()) {
                    field.style.borderColor = '#ef4444';
                    isValid = false;
                } else {
                    field.style.borderColor = '';
                }
            });

            if (isValid) {
                // Show success message
                const submitBtn = form.querySelector('.form-submit');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Message Envoyé !';
                submitBtn.style.background = '#22c55e';

                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.style.background = '';
                    form.reset();
                }, 3000);
            }
        });
    }

    // ============ MAGNETIC BUTTON EFFECT ============
    function initMagneticButtons() {
        if (window.matchMedia('(pointer: coarse)').matches) return;

        const buttons = document.querySelectorAll('.btn, .nav-cta');

        buttons.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;

                btn.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
            });
        });
    }

    // ============ TILT EFFECT ON CARDS ============
    function initTiltEffect() {
        if (window.matchMedia('(pointer: coarse)').matches) return;

        const cards = document.querySelectorAll('.service-card, .project-card');

        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;

                card.style.transform = `perspective(1000px) rotateX(${y * -5}deg) rotateY(${x * 5}deg) translateY(-10px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    // ============ ACTIVE NAV LINK ============
    function initActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

        window.addEventListener('scroll', () => {
            let current = '';

            sections.forEach(section => {
                const sectionTop = section.offsetTop - 150;
                if (window.pageYOffset >= sectionTop) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) {
                    link.classList.add('active');
                }
            });
        }, { passive: true });
    }

    // ============ TEXT SCRAMBLE EFFECT ============
    function initTextScramble() {
        const elements = document.querySelectorAll('[data-scramble]');
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

        elements.forEach(el => {
            const originalText = el.textContent;
            let iteration = 0;

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const interval = setInterval(() => {
                            el.textContent = originalText
                                .split('')
                                .map((char, index) => {
                                    if (index < iteration) return originalText[index];
                                    if (char === ' ') return ' ';
                                    return chars[Math.floor(Math.random() * chars.length)];
                                })
                                .join('');

                            if (iteration >= originalText.length) {
                                clearInterval(interval);
                            }

                            iteration += 1/3;
                        }, 30);

                        observer.unobserve(el);
                    }
                });
            }, { threshold: 0.5 });

            observer.observe(el);
        });
    }

    // ============ MARQUEE SPEED ON SCROLL ============
    function initMarqueeScroll() {
        const track = document.querySelector('.marquee-track');
        if (!track) return;

        let lastScrollY = window.pageYOffset;
        let speed = 30;

        window.addEventListener('scroll', () => {
            const currentScrollY = window.pageYOffset;
            const scrollDelta = Math.abs(currentScrollY - lastScrollY);

            speed = Math.max(5, 30 - scrollDelta * 0.5);
            track.style.animationDuration = speed + 's';

            lastScrollY = currentScrollY;
        }, { passive: true });
    }

    // ============ LAZY LOADING IMAGES ============
    function initLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');

        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    // ============ PERFORMANCE MONITORING ============
    function initPerformance() {
        // Reduce animations on low-end devices
        const isLowEnd = navigator.hardwareConcurrency <= 4;

        if (isLowEnd) {
            document.documentElement.style.setProperty('--particle-count', '20');
            const canvas = document.getElementById('particles-canvas');
            if (canvas) canvas.style.display = 'none';
        }

        // Prefers reduced motion
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            document.documentElement.style.setProperty('--animation-duration', '0.01ms');
        }
    }

    // ============ MAIN INITIALIZATION ============
    function initAnimations() {
        initScrollReveal();
        initCounters();
        initTestimonials();
        initTextScramble();
    }

    function init() {
        cacheDOM();
        initLoader();
        initParticles();
        initCustomCursor();
        initNavbar();
        initMobileMenu();
        initSmoothScroll();
        // The former page-level parallax changed the same transform used by
        // reveal animations and progressively pushed the About panel down.
        initFormValidation();
        initMagneticButtons();
        initTiltEffect();
        initActiveNavLink();
        initMarqueeScroll();
        initLazyLoading();
        initPerformance();
    }

    // Start when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Re-init on dynamic content load (if needed)
    window.SolvaMetallique = {
        refresh: function() {
            cacheDOM();
            initScrollReveal();
            initCounters();
        }
    };

})();
