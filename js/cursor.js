/**
 * BLU ON THE HUDSON - Custom Cursor Module
 * Handles custom cursor, magnetic buttons, and hover effects
 */

class CustomCursor {
    constructor() {
        this.cursor = document.getElementById('cursor');
        this.cursorDot = this.cursor.querySelector('.cursor-dot');
        this.cursorRing = this.cursor.querySelector('.cursor-ring');
        
        this.mousePos = { x: 0, y: 0 };
        this.cursorPos = { x: 0, y: 0 };
        this.ringPos = { x: 0, y: 0 };
        
        this.isHovering = false;
        this.magneticElements = [];
        
        this.init();
    }
    
    init() {
        // Check for touch device
        if ('ontouchstart' in window) {
            this.cursor.style.display = 'none';
            return;
        }
        
        this.bindEvents();
        this.initMagneticButtons();
        this.animate();
    }
    
    bindEvents() {
        // Track mouse movement
        document.addEventListener('mousemove', (e) => {
            this.mousePos.x = e.clientX;
            this.mousePos.y = e.clientY;
        });
        
        // Handle hover states
        const hoverElements = document.querySelectorAll('a, button, .menu-item, .event-card, .parking-card, .feature-item, input, select, textarea');
        
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursor.classList.add('hover');
                this.isHovering = true;
            });
            
            el.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('hover');
                this.isHovering = false;
            });
        });
        
        // Handle click state
        document.addEventListener('mousedown', () => {
            this.cursor.classList.add('click');
        });
        
        document.addEventListener('mouseup', () => {
            this.cursor.classList.remove('click');
        });
        
        // Hide cursor when leaving window
        document.addEventListener('mouseleave', () => {
            this.cursor.style.opacity = '0';
        });
        
        document.addEventListener('mouseenter', () => {
            this.cursor.style.opacity = '1';
        });
    }
    
    initMagneticButtons() {
        this.magneticElements = document.querySelectorAll('.magnetic-btn');
        
        this.magneticElements.forEach(el => {
            const strength = parseFloat(el.dataset.strength) || 0.3;
            
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                
                const deltaX = (e.clientX - centerX) * strength;
                const deltaY = (e.clientY - centerY) * strength;
                
                gsap.to(el, {
                    x: deltaX,
                    y: deltaY,
                    duration: 0.3,
                    ease: 'power2.out'
                });
            });
            
            el.addEventListener('mouseleave', () => {
                gsap.to(el, {
                    x: 0,
                    y: 0,
                    duration: 0.5,
                    ease: 'elastic.out(1, 0.3)'
                });
            });
        });
    }
    
    animate() {
        // Smooth cursor following
        const ease = 0.15;
        const ringEase = 0.08;
        
        // Dot follows immediately
        this.cursorPos.x += (this.mousePos.x - this.cursorPos.x) * ease;
        this.cursorPos.y += (this.mousePos.y - this.cursorPos.y) * ease;
        
        // Ring follows with more delay
        this.ringPos.x += (this.mousePos.x - this.ringPos.x) * ringEase;
        this.ringPos.y += (this.mousePos.y - this.ringPos.y) * ringEase;
        
        // Apply transforms
        this.cursorDot.style.transform = `translate(${this.cursorPos.x}px, ${this.cursorPos.y}px) translate(-50%, -50%)`;
        this.cursorRing.style.transform = `translate(${this.ringPos.x}px, ${this.ringPos.y}px) translate(-50%, -50%)`;
        
        requestAnimationFrame(() => this.animate());
    }
}

// Export for use in main.js
window.CustomCursor = CustomCursor;
