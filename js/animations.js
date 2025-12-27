/**
 * BLU ON THE HUDSON - GSAP Animations Module
 * Scroll-triggered animations, parallax, and timeline sequences
 */

class Animations {
    constructor() {
        gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
        
        this.init();
    }
    
    init() {
        this.setupSmoothScroll();
        this.initHeroAnimations();
        this.initScrollAnimations();
        this.initParallax();
        this.initFloatingElements();
        this.initCounters();
        this.initMenuTabs();
        this.initNavigation();
    }
    
    setupSmoothScroll() {
        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    gsap.to(window, {
                        scrollTo: {
                            y: target,
                            offsetY: 80
                        },
                        duration: 1.5,
                        ease: 'power3.inOut'
                    });
                    
                    // Close mobile menu if open
                    const mobileMenu = document.getElementById('mobile-menu');
                    if (mobileMenu && mobileMenu.classList.contains('active')) {
                        mobileMenu.classList.remove('active');
                        document.getElementById('nav-toggle').classList.remove('active');
                        document.body.style.overflow = '';
                    }
                }
            });
        });
    }
    
    initHeroAnimations() {
        const heroTl = gsap.timeline({
            delay: 2.5 // After preloader
        });
        
        // Reveal text animations
        const revealTexts = document.querySelectorAll('.reveal-text');
        
        revealTexts.forEach((text, index) => {
            const delay = parseFloat(text.dataset.delay) || index * 0.1;
            
            heroTl.to(text, {
                y: 0,
                opacity: 1,
                duration: 1.2,
                ease: 'power3.out'
            }, delay);
        });
        
        // Hero CTAs
        heroTl.to('.hero-ctas', {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power2.out'
        }, 0.8);
        
        // Scroll indicator
        heroTl.from('.scroll-indicator', {
            opacity: 0,
            y: 20,
            duration: 1,
            ease: 'power2.out'
        }, 1);
        
        // Floating elements
        heroTl.from('.hero-floating', {
            opacity: 0,
            scale: 0.8,
            duration: 1,
            stagger: 0.2,
            ease: 'power2.out'
        }, 1.2);
    }
    
    initScrollAnimations() {
        // About section
        gsap.from('.about-label', {
            scrollTrigger: {
                trigger: '.about',
                start: 'top 70%',
                toggleActions: 'play none none reverse'
            },
            x: -50,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
        
        gsap.from('.about-title', {
            scrollTrigger: {
                trigger: '.about-title',
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            y: 60,
            opacity: 0,
            duration: 1.2,
            ease: 'power3.out'
        });
        
        gsap.from('.about-stat', {
            scrollTrigger: {
                trigger: '.about-details',
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            y: 40,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out'
        });
        
        gsap.from('.about-description', {
            scrollTrigger: {
                trigger: '.about-description',
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            y: 30,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
        
        gsap.from('.about-image', {
            scrollTrigger: {
                trigger: '.about-image-container',
                start: 'top 70%',
                toggleActions: 'play none none reverse'
            },
            scale: 1.1,
            opacity: 0,
            duration: 1.5,
            ease: 'power3.out'
        });
        
        // Menu section
        gsap.from('.menu-header', {
            scrollTrigger: {
                trigger: '.menu-header',
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
        
        gsap.from('.menu-categories', {
            scrollTrigger: {
                trigger: '.menu-categories',
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        });
        
        // Menu items
        gsap.from('.menu-item', {
            scrollTrigger: {
                trigger: '.menu-showcase.active',
                start: 'top 75%',
                toggleActions: 'play none none reverse'
            },
            y: 60,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out'
        });
        
        // Experience section
        gsap.from('.experience-header', {
            scrollTrigger: {
                trigger: '.experience-header',
                start: 'top 70%',
                toggleActions: 'play none none reverse'
            },
            y: 60,
            opacity: 0,
            duration: 1.2,
            ease: 'power3.out'
        });
        
        gsap.from('.feature-item', {
            scrollTrigger: {
                trigger: '.experience-features',
                start: 'top 70%',
                toggleActions: 'play none none reverse'
            },
            y: 60,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out'
        });
        
        // Reservations
        gsap.from('.reservations-left', {
            scrollTrigger: {
                trigger: '.reservations-content',
                start: 'top 70%',
                toggleActions: 'play none none reverse'
            },
            x: -60,
            opacity: 0,
            duration: 1.2,
            ease: 'power3.out'
        });
        
        gsap.from('.reservations-right', {
            scrollTrigger: {
                trigger: '.reservations-content',
                start: 'top 70%',
                toggleActions: 'play none none reverse'
            },
            x: 60,
            opacity: 0,
            duration: 1.2,
            ease: 'power3.out'
        });
        
        // Takeout
        gsap.from('.takeout-content', {
            scrollTrigger: {
                trigger: '.takeout',
                start: 'top 75%',
                toggleActions: 'play none none reverse'
            },
            y: 40,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
        
        // Calendar
        gsap.from('.event-card', {
            scrollTrigger: {
                trigger: '.events-grid',
                start: 'top 75%',
                toggleActions: 'play none none reverse'
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out'
        });
        
        // Press
        gsap.from('.press-item', {
            scrollTrigger: {
                trigger: '.press-logos',
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out'
        });
        
        gsap.from('.press-quote-large', {
            scrollTrigger: {
                trigger: '.press-quote-large',
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            y: 40,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
        
        // Gift Cards
        gsap.from('.giftcards-left', {
            scrollTrigger: {
                trigger: '.giftcards-content',
                start: 'top 70%',
                toggleActions: 'play none none reverse'
            },
            x: -50,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
        
        gsap.from('.giftcard-visual', {
            scrollTrigger: {
                trigger: '.giftcards-content',
                start: 'top 70%',
                toggleActions: 'play none none reverse'
            },
            x: 50,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
        
        // Parking
        gsap.from('.parking-card', {
            scrollTrigger: {
                trigger: '.parking-options',
                start: 'top 75%',
                toggleActions: 'play none none reverse'
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out'
        });
        
        // Contact
        gsap.from('.contact-left', {
            scrollTrigger: {
                trigger: '.contact-content',
                start: 'top 70%',
                toggleActions: 'play none none reverse'
            },
            x: -50,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
        
        gsap.from('.contact-map', {
            scrollTrigger: {
                trigger: '.contact-content',
                start: 'top 70%',
                toggleActions: 'play none none reverse'
            },
            x: 50,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
        
        // Footer
        gsap.from('.footer-content', {
            scrollTrigger: {
                trigger: '.footer',
                start: 'top 90%',
                toggleActions: 'play none none reverse'
            },
            y: 40,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
    }
    
    initParallax() {
        const parallaxBgs = document.querySelectorAll('.parallax-bg');
        
        parallaxBgs.forEach(bg => {
            const speed = parseFloat(bg.dataset.speed) || 0.1;
            
            gsap.to(bg, {
                scrollTrigger: {
                    trigger: bg.parentElement,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1
                },
                y: () => window.innerHeight * speed,
                ease: 'none'
            });
        });
        
        const parallaxElements = document.querySelectorAll('.parallax-element');
        
        parallaxElements.forEach(el => {
            const speed = parseFloat(el.dataset.speed) || 0.15;
            
            gsap.to(el, {
                scrollTrigger: {
                    trigger: el.parentElement,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1
                },
                y: () => window.innerHeight * speed * -1,
                ease: 'none'
            });
        });
    }
    
    initFloatingElements() {
        const floatingElements = document.querySelectorAll('.floating-element');
        
        floatingElements.forEach(el => {
            const speed = parseFloat(el.dataset.speed) || 0.05;
            
            // Mouse-driven parallax
            document.addEventListener('mousemove', (e) => {
                const x = (e.clientX / window.innerWidth - 0.5) * 2;
                const y = (e.clientY / window.innerHeight - 0.5) * 2;
                
                gsap.to(el, {
                    x: x * 50 * speed,
                    y: y * 50 * speed,
                    duration: 1,
                    ease: 'power2.out'
                });
            });
            
            // Subtle floating animation
            gsap.to(el, {
                y: '+=10',
                duration: 2.5 + Math.random(),
                ease: 'sine.inOut',
                yoyo: true,
                repeat: -1
            });
        });
    }
    
    initCounters() {
        const counters = document.querySelectorAll('[data-count]');
        
        counters.forEach(counter => {
            const target = parseInt(counter.dataset.count);
            
            ScrollTrigger.create({
                trigger: counter,
                start: 'top 80%',
                onEnter: () => {
                    gsap.to(counter, {
                        innerText: target,
                        duration: 2,
                        snap: { innerText: 1 },
                        ease: 'power2.out'
                    });
                },
                once: true
            });
        });
    }
    
    initMenuTabs() {
        const tabButtons = document.querySelectorAll('.menu-cat-btn');
        const menuCategories = document.querySelectorAll('.menu-category');
        
        tabButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.dataset.category;
                
                // Update active button
                tabButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Update active category with animation
                menuCategories.forEach(cat => {
                    if (cat.dataset.category === category) {
                        cat.classList.add('active');
                        
                        // Animate items in
                        const items = cat.querySelectorAll('.menu-item');
                        gsap.fromTo(items, 
                            { y: 40, opacity: 0 },
                            { 
                                y: 0, 
                                opacity: 1, 
                                duration: 0.6, 
                                stagger: 0.08,
                                ease: 'power3.out'
                            }
                        );
                    } else {
                        cat.classList.remove('active');
                    }
                });
            });
        });
    }
    
    initNavigation() {
        const nav = document.getElementById('nav');
        const navToggle = document.getElementById('nav-toggle');
        const mobileMenu = document.getElementById('mobile-menu');
        
        // Show nav after preloader
        setTimeout(() => {
            nav.classList.add('visible');
        }, 2500);
        
        // Hide/show nav on scroll
        let lastScroll = 0;
        
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > lastScroll && currentScroll > 100) {
                gsap.to(nav, {
                    y: -100,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            } else {
                gsap.to(nav, {
                    y: 0,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            }
            
            lastScroll = currentScroll;
        });
        
        // Mobile menu toggle
        navToggle?.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            
            if (mobileMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
    }
}

// Export
window.Animations = Animations;
