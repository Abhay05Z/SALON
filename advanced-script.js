// Advanced JavaScript for 3D Animations and Enhanced Features

// Loading Screen Management - Fixed Version
document.addEventListener('DOMContentLoaded', function() {
    const loadingScreen = document.querySelector('.loading-screen');
    
    // Hide loading screen immediately for better UX
    setTimeout(() => {
        if (loadingScreen) {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 300);
        }
    }, 800); // Reduced from 1500ms to 800ms
    
    // Initialize features only if they exist on current page
    initializePageFeatures();
});

// Smart feature initialization based on current page
function initializePageFeatures() {
    // Check which page we're on and initialize relevant features
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Common features for all pages
    initMagneticButtons();
    initScrollAnimations();
    initPageTransitions();
    initFloatingActions();
    
    // Page-specific features
    if (currentPage === 'services.html' || document.querySelector('.service-item-3d')) {
        initServiceFilters();
        init3DCards();
    }
    
    if (currentPage === 'gallery.html' || document.querySelector('.gallery-item-3d')) {
        // Gallery features will be initialized by gallery-script.js
    }
    
    if (currentPage === 'team.html' || document.querySelector('.team-member-3d')) {
        // Team features will be initialized by team-script.js
    }
    
    if (currentPage === 'contact.html' || document.querySelector('#booking')) {
        // Contact features will be initialized by contact-script.js
    }
    
    // Common features
    if (document.querySelector('.timeline-item')) {
        initTimelineAnimations();
    }
    
    if (document.querySelector('.offer-card')) {
        initOfferAnimations();
    }
    
    if (document.querySelector('.hero-3d-bg')) {
        initParallaxEffects();
    }
}

// Service Filter System
function initServiceFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const serviceItems = document.querySelectorAll('.service-item-3d');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.dataset.filter;
            
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter services with animation
            serviceItems.forEach((item, index) => {
                const category = item.dataset.category;
                
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    item.style.animation = `fadeInUp 0.6s ease ${index * 0.1}s forwards`;
                } else {
                    item.style.animation = 'fadeOut 0.3s ease forwards';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// 3D Card Interactions
function init3DCards() {
    const serviceItems = document.querySelectorAll('.service-item-3d');
    
    serviceItems.forEach(item => {
        let isFlipped = false;
        
        // Mouse move 3D effect
        item.addEventListener('mousemove', function(e) {
            if (isFlipped) return;
            
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });
        
        item.addEventListener('mouseleave', function() {
            if (!isFlipped) {
                this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
            }
        });
        
        // Click to flip
        item.addEventListener('click', function() {
            isFlipped = !isFlipped;
            if (isFlipped) {
                this.style.transform = 'rotateY(180deg)';
            } else {
                this.style.transform = 'rotateY(0)';
            }
        });
    });
}

// Parallax Scroll Effects
function initParallaxEffects() {
    const parallaxElements = document.querySelectorAll('.floating-element');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.2);
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px) rotateX(${scrolled * 0.1}deg) rotateY(${scrolled * 0.1}deg)`;
        });
    });
}

// Magnetic Button Effect
function initMagneticButtons() {
    const buttons = document.querySelectorAll('.btn-3d, .float-btn');
    
    buttons.forEach(button => {
        button.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            this.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px) scale(1.05)`;
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translate(0, 0) scale(1)';
        });
    });
}

// Advanced Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Special animations for different elements
                if (entry.target.classList.contains('timeline-item')) {
                    animateTimelineItem(entry.target);
                }
                
                if (entry.target.classList.contains('offer-card')) {
                    animateOfferCard(entry.target);
                }
            }
        });
    }, observerOptions);
    
    // Observe elements
    document.querySelectorAll('.timeline-item, .offer-card, .service-item-3d').forEach(el => {
        el.classList.add('scroll-reveal-3d');
        observer.observe(el);
    });
}

// Timeline Item Animation
function animateTimelineItem(item) {
    const marker = item.querySelector('.timeline-marker');
    const content = item.querySelector('.timeline-content');
    
    marker.style.animation = 'pulse 1s ease';
    content.style.animation = 'slideIn 0.6s ease';
}

// Offer Card Animation
function animateOfferCard(card) {
    const badge = card.querySelector('.offer-badge');
    
    setTimeout(() => {
        badge.style.animation = 'bounce 1s ease';
    }, 500);
}

// Timeline Progress on Scroll
function initTimelineAnimations() {
    const timeline = document.querySelector('.process-timeline');
    if (!timeline) return;
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const timelineTop = timeline.offsetTop;
        const timelineHeight = timeline.offsetHeight;
        const windowHeight = window.innerHeight;
        
        const progress = Math.min(1, Math.max(0, (scrolled - timelineTop + windowHeight) / timelineHeight));
        
        // Update timeline progress indicator
        const progressLine = document.createElement('div');
        progressLine.className = 'timeline-progress';
        progressLine.style.cssText = `
            position: absolute;
            left: 50%;
            top: 0;
            width: 2px;
            height: ${progress * 100}%;
            background: linear-gradient(to bottom, var(--gold), var(--soft-lavender));
            transform: translateX(-50%);
            z-index: 0;
        `;
        
        // Remove old progress line and add new one
        const oldProgress = timeline.querySelector('.timeline-progress');
        if (oldProgress) oldProgress.remove();
        timeline.appendChild(progressLine);
    });
}

// Offer Card Animations
function initOfferAnimations() {
    const offerCards = document.querySelectorAll('.offer-card');
    
    offerCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
        
        // Add hover effect with 3D transform
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) rotateX(5deg) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotateX(0) scale(1)';
        });
        
        // Click to copy offer code
        const offerCode = card.querySelector('.offer-code');
        if (offerCode) {
            offerCode.addEventListener('click', function() {
                const code = this.textContent;
                navigator.clipboard.writeText(code).then(() => {
                    showNotification(`Offer code "${code}" copied to clipboard!`);
                });
            });
        }
    });
}

// Enhanced Notification System
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'var(--gold)' : 'var(--attention)'};
        color: ${type === 'success' ? 'var(--text-dark)' : 'white'};
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        transform: translateX(400px);
        transition: all 0.3s ease;
        max-width: 350px;
        display: flex;
        align-items: center;
        justify-content: space-between;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        closeNotification(notification);
    });
    
    // Auto close after 5 seconds
    setTimeout(() => {
        closeNotification(notification);
    }, 5000);
}

function closeNotification(notification) {
    notification.style.transform = 'translateX(400px)';
    setTimeout(() => {
        if (notification.parentNode) {
            document.body.removeChild(notification);
        }
    }, 300);
}

// Page Transition Effects
function initPageTransitions() {
    const links = document.querySelectorAll('a[href$=".html"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            
            // Show loading screen
            const loadingScreen = document.querySelector('.loading-screen');
            loadingScreen.classList.remove('hidden');
            
            // Navigate after animation
            setTimeout(() => {
                window.location.href = href;
            }, 500);
        });
    });
}

// Floating Actions Animation
function initFloatingActions() {
    const floatBtns = document.querySelectorAll('.float-btn');
    
    floatBtns.forEach((btn, index) => {
        btn.style.animationDelay = `${index * 0.1}s`;
        btn.style.animation = 'slideInRight 0.6s ease forwards';
        
        // Add ripple effect on click
        btn.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.3);
                left: ${x}px;
                top: ${y}px;
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Service Booking Integration
function initServiceBooking() {
    const bookBtns = document.querySelectorAll('[href*="booking"]');
    
    bookBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get service information
            const serviceCard = this.closest('.service-item-3d');
            const serviceName = serviceCard ? serviceCard.querySelector('h3').textContent : 'Service';
            
            // Create booking modal
            createBookingModal(serviceName);
        });
    });
}

function createBookingModal(serviceName) {
    const modal = document.createElement('div');
    modal.className = 'booking-modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h3>Book ${serviceName}</h3>
                <button class="modal-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <form id="quick-booking-form">
                    <div class="form-group">
                        <label>Name</label>
                        <input type="text" required>
                    </div>
                    <div class="form-group">
                        <label>Phone</label>
                        <input type="tel" required>
                    </div>
                    <div class="form-group">
                        <label>Date</label>
                        <input type="date" required>
                    </div>
                    <div class="form-group">
                        <label>Time</label>
                        <select required>
                            <option value="">Select Time</option>
                            <option value="9:00 AM">9:00 AM</option>
                            <option value="10:00 AM">10:00 AM</option>
                            <option value="11:00 AM">11:00 AM</option>
                            <option value="2:00 PM">2:00 PM</option>
                            <option value="3:00 PM">3:00 PM</option>
                            <option value="4:00 PM">4:00 PM</option>
                            <option value="5:00 PM">5:00 PM</option>
                        </select>
                    </div>
                    <div class="booking-actions">
                        <button type="submit" class="btn-3d">Book via WhatsApp</button>
                        <button type="button" class="btn-3d secondary" onclick="callDirectly()">Call Now</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    // Style the modal
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');
    
    [closeBtn, overlay].forEach(el => {
        el.addEventListener('click', () => {
            modal.remove();
        });
    });
    
    // Form submission
    const form = modal.querySelector('#quick-booking-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const message = `Hi! I'd like to book ${serviceName}:\n\nName: ${formData.get('name')}\nPhone: ${formData.get('phone')}\nDate: ${formData.get('date')}\nTime: ${formData.get('time')}`;
        
        window.open(`https://wa.me/1234567890?text=${encodeURIComponent(message)}`, '_blank');
        modal.remove();
        showNotification('Booking request sent! We\'ll contact you soon.');
    });
}

function callDirectly() {
    window.open('tel:+1234567890', '_self');
}

// Initialize all features
document.addEventListener('DOMContentLoaded', function() {
    initPageTransitions();
    initFloatingActions();
    initServiceBooking();
    
    // Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const modal = document.querySelector('.booking-modal');
            if (modal) modal.remove();
        }
    });
});

// Performance optimization - Debounce scroll events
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

// Apply debounce to scroll events
window.addEventListener('scroll', debounce(() => {
    // Scroll-based animations here
}, 10));

// Add CSS animation keyframes dynamically
const additionalKeyframes = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(-50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes bounce {
        0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
        }
        40% {
            transform: translateY(-10px);
        }
        60% {
            transform: translateY(-5px);
        }
    }
    
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes fadeOut {
        to {
            opacity: 0;
            transform: scale(0.8);
        }
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
    }
    
    .booking-modal .modal-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        backdrop-filter: blur(5px);
    }
    
    .booking-modal .modal-content {
        background: var(--text-light);
        border-radius: 20px;
        padding: 2rem;
        max-width: 500px;
        width: 90%;
        max-height: 90vh;
        overflow-y: auto;
        position: relative;
        animation: slideIn 0.3s ease;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
    }
    
    .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1.5rem;
        border-bottom: 2px solid var(--gold);
        padding-bottom: 1rem;
    }
    
    .modal-header h3 {
        color: var(--primary-dark);
        margin: 0;
    }
    
    .modal-close {
        background: none;
        border: none;
        font-size: 1.5rem;
        color: var(--text-dark);
        cursor: pointer;
        transition: color 0.3s ease;
    }
    
    .modal-close:hover {
        color: var(--attention);
    }
    
    .form-group {
        margin-bottom: 1.5rem;
    }
    
    .form-group label {
        display: block;
        margin-bottom: 0.5rem;
        color: var(--primary-dark);
        font-weight: 500;
    }
    
    .form-group input,
    .form-group select {
        width: 100%;
        padding: 12px;
        border: 2px solid rgba(0, 0, 0, 0.1);
        border-radius: 8px;
        font-family: var(--font-body);
        transition: border-color 0.3s ease;
    }
    
    .form-group input:focus,
    .form-group select:focus {
        outline: none;
        border-color: var(--gold);
    }
    
    .booking-actions {
        display: flex;
        gap: 1rem;
        margin-top: 2rem;
    }
    
    .booking-actions .btn-3d {
        flex: 1;
    }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalKeyframes;
document.head.appendChild(styleSheet);

// Page Transitions
function initPageTransitions() {
    const links = document.querySelectorAll('a[href$=".html"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.hostname === window.location.hostname) {
                e.preventDefault();
                const href = this.getAttribute('href');
                
                // Show loading screen
                const loadingScreen = document.querySelector('.loading-screen');
                if (loadingScreen) {
                    loadingScreen.style.display = 'flex';
                    loadingScreen.style.opacity = '1';
                }
                
                // Navigate after animation
                setTimeout(() => {
                    window.location.href = href;
                }, 300);
            }
        });
    });
}

// Floating Actions Animation
function initFloatingActions() {
    const floatBtns = document.querySelectorAll('.float-btn');
    
    floatBtns.forEach((btn, index) => {
        btn.style.animationDelay = `${index * 0.1}s`;
        btn.style.animation = 'slideInRight 0.6s ease forwards';
        
        // Add ripple effect on click
        btn.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.3);
                left: ${x}px;
                top: ${y}px;
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

console.log('Advanced features loaded successfully!');
