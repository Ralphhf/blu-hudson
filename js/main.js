/**
 * BLU ON THE HUDSON - Main Entry Point
 * Initializes all modules and handles preloader
 */

class App {
    constructor() {
        this.preloader = document.getElementById('preloader');
        this.preloaderProgress = document.getElementById('preloader-progress');
        this.preloaderPercent = document.getElementById('preloader-percent');
        
        this.heroCanvas = document.getElementById('hero-canvas');
        this.experienceCanvas = document.getElementById('experience-canvas');
        
        this.progress = 0;
        
        this.init();
    }
    
    init() {
        this.simulateLoading();
    }
    
    simulateLoading() {
        const interval = setInterval(() => {
            this.progress += Math.random() * 12;
            
            if (this.progress >= 100) {
                this.progress = 100;
                clearInterval(interval);
                
                setTimeout(() => {
                    this.onLoadComplete();
                }, 500);
            }
            
            this.updateProgress(this.progress);
        }, 120);
    }
    
    updateProgress(value) {
        const progress = Math.min(100, Math.round(value));
        
        this.preloaderProgress.style.width = `${progress}%`;
        this.preloaderPercent.textContent = `${progress}%`;
    }
    
    onLoadComplete() {
        this.preloader.classList.add('loaded');
        
        setTimeout(() => {
            this.initModules();
        }, 800);
    }
    
    initModules() {
        // Initialize custom cursor
        if (window.CustomCursor) {
            this.cursor = new CustomCursor();
        }
        
        // Initialize Three.js scenes
        if (window.HeroScene && this.heroCanvas) {
            this.heroScene = new HeroScene(this.heroCanvas);
        }
        
        if (window.ExperienceScene && this.experienceCanvas) {
            this.experienceScene = new ExperienceScene(this.experienceCanvas);
        }
        
        // Initialize GSAP animations
        if (window.Animations) {
            this.animations = new Animations();
        }
        
        // Initialize hover effects
        this.initHoverEffects();
        
        // Log
        console.log('🌊 BLU ON THE HUDSON initialized');
    }
    
    initHoverEffects() {
        // Menu item hover effects
        const menuItems = document.querySelectorAll('.menu-item');
        
        menuItems.forEach(item => {
            const image = item.querySelector('.image-placeholder');
            const content = item.querySelector('.menu-item-content');
            
            item.addEventListener('mouseenter', () => {
                if (image) {
                    gsap.to(image, {
                        scale: 1.05,
                        duration: 0.6,
                        ease: 'power2.out'
                    });
                }
                if (content) {
                    gsap.to(content, {
                        y: -5,
                        duration: 0.4,
                        ease: 'power2.out'
                    });
                }
            });
            
            item.addEventListener('mouseleave', () => {
                if (image) {
                    gsap.to(image, {
                        scale: 1,
                        duration: 0.6,
                        ease: 'power2.out'
                    });
                }
                if (content) {
                    gsap.to(content, {
                        y: 0,
                        duration: 0.4,
                        ease: 'power2.out'
                    });
                }
            });
        });
        
        // Feature card hover
        const featureItems = document.querySelectorAll('.feature-item');
        
        featureItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                gsap.to(item, {
                    y: -10,
                    duration: 0.4,
                    ease: 'power2.out'
                });
            });
            
            item.addEventListener('mouseleave', () => {
                gsap.to(item, {
                    y: 0,
                    duration: 0.4,
                    ease: 'power2.out'
                });
            });
        });
        
        // Event card hover
        const eventCards = document.querySelectorAll('.event-card');
        
        eventCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                gsap.to(card, {
                    scale: 1.02,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            });
            
            card.addEventListener('mouseleave', () => {
                gsap.to(card, {
                    scale: 1,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            });
        });
        
        // Parking card hover
        const parkingCards = document.querySelectorAll('.parking-card');
        
        parkingCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                gsap.to(card, {
                    y: -5,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            });
            
            card.addEventListener('mouseleave', () => {
                gsap.to(card, {
                    y: 0,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            });
        });
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});

// Handle visibility change
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        gsap.globalTimeline.pause();
    } else {
        gsap.globalTimeline.resume();
    }
});

// Handle resize
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        ScrollTrigger.refresh();
    }, 250);
});
