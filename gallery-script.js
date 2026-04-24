// Gallery-specific JavaScript for 3D Effects and Advanced Interactions

document.addEventListener('DOMContentLoaded', function() {
    initGalleryFilters();
    initGallery3DEffects();
    initLightbox();
    initStatsCounter();
    initInstagramFeed();
    initImageLazyLoad();
});

// Gallery Filter System
function initGalleryFilters() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const galleryItems = document.querySelectorAll('.gallery-item-3d');
    
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const filter = this.dataset.filter;
            
            // Update active tab
            filterTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Filter gallery items with 3D animation
            galleryItems.forEach((item, index) => {
                const category = item.dataset.category;
                
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    item.style.animation = `galleryItemReveal 0.6s ease ${index * 0.1}s forwards`;
                } else {
                    item.style.animation = 'galleryItemHide 0.3s ease forwards';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// 3D Gallery Effects
function initGallery3DEffects() {
    const galleryCards = document.querySelectorAll('.gallery-card-3d');
    
    galleryCards.forEach(card => {
        const imageContainer = card.querySelector('.gallery-image-container');
        const overlay = card.querySelector('.gallery-overlay');
        
        // Mouse move 3D effect
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
            
            // Update overlay position
            if (overlay) {
                overlay.style.background = `linear-gradient(135deg, rgba(26, 26, 26, 0.8), rgba(212, 175, 55, 0.3))`;
            }
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
            
            if (overlay) {
                overlay.style.background = 'linear-gradient(135deg, rgba(26, 26, 26, 0.7), rgba(212, 175, 55, 0.2))';
            }
        });
        
        // Click to expand
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.overlay-actions')) {
                openLightbox(this);
            }
        });
    });
}

// Advanced Lightbox System
function initLightbox() {
    const lightboxModal = document.getElementById('lightbox-modal');
    const closeBtn = lightboxModal.querySelector('.lightbox-close');
    
    closeBtn.addEventListener('click', closeLightbox);
    
    lightboxModal.addEventListener('click', function(e) {
        if (e.target === lightboxModal) {
            closeLightbox();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (lightboxModal.style.display === 'flex') {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') navigateLightbox(-1);
            if (e.key === 'ArrowRight') navigateLightbox(1);
        }
    });
}

function openLightbox(element) {
    const modal = document.getElementById('lightbox-modal');
    const image = element.querySelector('img');
    const info = element.querySelector('.gallery-info');
    
    if (image && info) {
        const title = info.querySelector('h4').textContent;
        const description = info.querySelector('p').textContent;
        
        modal.querySelector('#lightbox-image').src = image.src;
        modal.querySelector('#lightbox-title').textContent = title;
        modal.querySelector('#lightbox-description').textContent = description;
        
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Add animation
        setTimeout(() => {
            modal.classList.add('active');
        }, 10);
    }
}

function closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    modal.classList.remove('active');
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }, 300);
}

// Stats Counter Animation
function initStatsCounter() {
    const stats = document.querySelectorAll('.stat-number');
    const speed = 200;
    
    const countUp = (stat) => {
        const target = +stat.getAttribute('data-target');
        const count = +stat.innerText;
        const increment = target / speed;
        
        if (count < target) {
            stat.innerText = Math.ceil(count + increment);
            setTimeout(() => countUp(stat), 10);
        } else {
            stat.innerText = target;
        }
    };
    
    // Use Intersection Observer to trigger counter when visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                countUp(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    stats.forEach(stat => observer.observe(stat));
}

// Instagram Feed Integration
function initInstagramFeed() {
    const instagramItems = document.querySelectorAll('.instagram-item');
    
    instagramItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) rotateY(5deg)';
            this.querySelector('.instagram-overlay').style.opacity = '1';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotateY(0)';
            this.querySelector('.instagram-overlay').style.opacity = '0';
        });
        
        item.addEventListener('click', function() {
            window.open('https://instagram.com/luxebeautysalon', '_blank');
        });
    });
}

// Image Lazy Loading
function initImageLazyLoad() {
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

// Service Booking from Gallery
function bookService(serviceName) {
    const message = `Hi! I'd like to book ${serviceName} after seeing your amazing work in the gallery!`;
    window.open(`https://wa.me/1234567890?text=${encodeURIComponent(message)}`, '_blank');
    showNotification(`Booking request for ${serviceName} sent!`);
}

function bookCurrentService() {
    const title = document.getElementById('lightbox-title').textContent;
    bookService(title);
    closeLightbox();
}

// Share Functionality
function shareImage() {
    const imageSrc = document.getElementById('lightbox-image').src;
    const title = document.getElementById('lightbox-title').textContent;
    
    if (navigator.share) {
        navigator.share({
            title: title,
            text: `Check out this amazing work from Luxe Beauty Salon & Spa!`,
            url: window.location.href
        });
    } else {
        // Fallback - copy to clipboard
        const text = `Check out this amazing work from Luxe Beauty Salon & Spa: ${title} - ${window.location.href}`;
        navigator.clipboard.writeText(text).then(() => {
            showNotification('Link copied to clipboard!');
        });
    }
}

// Gallery Navigation
let currentImageIndex = 0;
const galleryImages = [];

function navigateLightbox(direction) {
    currentImageIndex += direction;
    
    if (currentImageIndex < 0) currentImageIndex = galleryImages.length - 1;
    if (currentImageIndex >= galleryImages.length) currentImageIndex = 0;
    
    const currentImage = galleryImages[currentImageIndex];
    if (currentImage) {
        document.getElementById('lightbox-image').src = currentImage.src;
        document.getElementById('lightbox-title').textContent = currentImage.title;
        document.getElementById('lightbox-description').textContent = currentImage.description;
    }
}

// Touch/Swipe Support for Mobile
function initTouchSupport() {
    const lightboxModal = document.getElementById('lightbox-modal');
    let touchStartX = 0;
    let touchEndX = 0;
    
    lightboxModal.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    lightboxModal.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        if (touchEndX < touchStartX - 50) navigateLightbox(1); // Swipe left
        if (touchEndX > touchStartX + 50) navigateLightbox(-1); // Swipe right
    }
}

// Gallery Search Functionality
function initGallerySearch() {
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search gallery...';
    searchInput.className = 'gallery-search';
    
    const filtersSection = document.querySelector('.gallery-filters-section .container');
    filtersSection.insertBefore(searchInput, filtersSection.firstChild);
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const galleryItems = document.querySelectorAll('.gallery-item-3d');
        
        galleryItems.forEach(item => {
            const title = item.querySelector('h4').textContent.toLowerCase();
            const description = item.querySelector('p').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || description.includes(searchTerm)) {
                item.style.display = 'block';
                item.style.animation = 'fadeIn 0.3s ease';
            } else {
                item.style.display = 'none';
            }
        });
    });
}

// Gallery Download Functionality
function initDownloadFeature() {
    const downloadBtn = document.createElement('button');
    downloadBtn.innerHTML = '<i class="fas fa-download"></i> Download Gallery';
    downloadBtn.className = 'download-gallery-btn';
    downloadBtn.addEventListener('click', downloadGallery);
    
    const gallerySection = document.querySelector('.gallery-3d-section .container');
    gallerySection.appendChild(downloadBtn);
}

function downloadGallery() {
    // Create a zip file with gallery images (requires additional library)
    showNotification('Gallery download feature coming soon!');
}

// Advanced Gallery Animations
function addGalleryAnimations() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes galleryItemReveal {
            from {
                opacity: 0;
                transform: rotateY(90deg) translateZ(-100px) scale(0.8);
            }
            to {
                opacity: 1;
                transform: rotateY(0) translateZ(0) scale(1);
            }
        }
        
        @keyframes galleryItemHide {
            from {
                opacity: 1;
                transform: rotateY(0) translateZ(0) scale(1);
            }
            to {
                opacity: 0;
                transform: rotateY(-90deg) translateZ(-100px) scale(0.8);
            }
        }
        
        .gallery-search {
            width: 100%;
            max-width: 400px;
            padding: 12px 20px;
            border: 2px solid var(--gold);
            border-radius: 25px;
            background: rgba(255, 255, 255, 0.1);
            color: var(--text-light);
            font-family: var(--font-body);
            margin-bottom: 2rem;
            backdrop-filter: blur(10px);
        }
        
        .gallery-search::placeholder {
            color: rgba(255, 255, 255, 0.6);
        }
        
        .download-gallery-btn {
            position: fixed;
            bottom: 30px;
            left: 30px;
            padding: 12px 20px;
            background: var(--gold);
            color: var(--text-dark);
            border: none;
            border-radius: 25px;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.3s ease;
            z-index: 998;
        }
        
        .download-gallery-btn:hover {
            background: #B8941F;
            transform: translateY(-2px);
        }
        
        .lightbox-modal {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.95);
            z-index: 10000;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        .lightbox-modal.active {
            opacity: 1;
        }
        
        .lightbox-content {
            display: flex;
            max-width: 90%;
            max-height: 90%;
            background: var(--text-light);
            border-radius: 20px;
            overflow: hidden;
            position: relative;
            animation: slideIn 0.3s ease;
        }
        
        .lightbox-close {
            position: absolute;
            top: 20px;
            right: 20px;
            background: rgba(0, 0, 0, 0.5);
            color: white;
            border: none;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            font-size: 1.2rem;
            cursor: pointer;
            z-index: 10001;
            transition: all 0.3s ease;
        }
        
        .lightbox-close:hover {
            background: var(--attention);
            transform: rotate(90deg);
        }
        
        .lightbox-image-container {
            flex: 2;
            display: flex;
            align-items: center;
            justify-content: center;
            background: var(--primary-dark);
        }
        
        .lightbox-image-container img {
            max-width: 100%;
            max-height: 80vh;
            object-fit: contain;
        }
        
        .lightbox-info {
            flex: 1;
            padding: 2rem;
            display: flex;
            flex-direction: column;
            justify-content: center;
        }
        
        .lightbox-info h3 {
            color: var(--primary-dark);
            margin-bottom: 1rem;
        }
        
        .lightbox-info p {
            color: var(--text-dark);
            margin-bottom: 2rem;
        }
        
        .lightbox-actions {
            display: flex;
            gap: 1rem;
        }
        
        .instagram-item {
            position: relative;
            overflow: hidden;
            border-radius: 15px;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .instagram-item img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        
        .instagram-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            color: white;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        .instagram-overlay i {
            font-size: 2rem;
            margin-bottom: 0.5rem;
        }
        
        .instagram-cta {
            text-align: center;
            margin-top: 2rem;
        }
        
        .gallery-3d-section {
            padding: 100px 0;
            background: var(--text-light);
        }
        
        .gallery-3d-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 2rem;
        }
        
        .gallery-item-3d {
            transform-style: preserve-3d;
            transition: all 0.3s ease;
        }
        
        .gallery-card-3d {
            background: var(--text-light);
            border-radius: 20px;
            overflow: hidden;
            box-shadow: var(--soft-shadow);
            transition: all 0.3s ease;
            cursor: pointer;
        }
        
        .gallery-card-3d:hover {
            box-shadow: var(--hover-shadow);
        }
        
        .gallery-image-container {
            position: relative;
            height: 300px;
            overflow: hidden;
        }
        
        .gallery-image-container img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.3s ease;
        }
        
        .gallery-card-3d:hover .gallery-image-container img {
            transform: scale(1.1);
        }
        
        .gallery-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, rgba(26, 26, 26, 0.7), rgba(212, 175, 55, 0.2));
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        .gallery-card-3d:hover .gallery-overlay {
            opacity: 1;
        }
        
        .overlay-content {
            text-align: center;
            color: white;
        }
        
        .overlay-content h3 {
            margin-bottom: 0.5rem;
        }
        
        .overlay-actions {
            display: flex;
            gap: 1rem;
            justify-content: center;
            margin-top: 1rem;
        }
        
        .view-btn, .book-btn {
            padding: 8px 16px;
            border: none;
            border-radius: 20px;
            cursor: pointer;
            font-weight: 500;
            transition: all 0.3s ease;
        }
        
        .view-btn {
            background: var(--gold);
            color: var(--text-dark);
        }
        
        .book-btn {
            background: var(--attention);
            color: white;
        }
        
        .view-btn:hover, .book-btn:hover {
            transform: translateY(-2px);
        }
        
        .gallery-info {
            padding: 1.5rem;
        }
        
        .gallery-meta {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1rem;
        }
        
        .category-tag {
            padding: 4px 12px;
            border-radius: 15px;
            font-size: 0.8rem;
            font-weight: 500;
            color: white;
        }
        
        .category-tag.bridal { background: var(--attention); }
        .category-tag.hair { background: var(--gold); }
        .category-tag.makeup { background: var(--soft-lavender); }
        .category-tag.spa { background: #4CAF50; }
        .category-tag.nails { background: #FF6B6B; }
        
        .date {
            color: var(--text-dark);
            opacity: 0.6;
            font-size: 0.9rem;
        }
        
        .gallery-info h4 {
            color: var(--primary-dark);
            margin-bottom: 0.5rem;
        }
        
        .gallery-info p {
            color: var(--text-dark);
            opacity: 0.8;
        }
        
        .gallery-hero {
            min-height: 80vh;
            background: linear-gradient(135deg, var(--primary-dark), var(--secondary-dark));
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
            color: var(--text-light);
            position: relative;
            overflow: hidden;
        }
        
        .gallery-stats {
            display: flex;
            justify-content: center;
            gap: 3rem;
            margin-top: 3rem;
        }
        
        .stat-item {
            text-align: center;
        }
        
        .stat-number {
            font-size: 3rem;
            font-weight: 700;
            color: var(--gold);
            margin-bottom: 0.5rem;
        }
        
        .stat-label {
            font-size: 1rem;
            opacity: 0.9;
        }
        
        .instagram-feed {
            padding: 100px 0;
            background: var(--warm-neutral);
        }
        
        .instagram-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1rem;
            margin-bottom: 2rem;
        }
        
        @media (max-width: 768px) {
            .gallery-3d-grid {
                grid-template-columns: 1fr;
            }
            
            .lightbox-content {
                flex-direction: column;
                max-height: 95vh;
            }
            
            .lightbox-image-container {
                flex: 1;
            }
            
            .gallery-stats {
                flex-direction: column;
                gap: 1.5rem;
            }
            
            .instagram-grid {
                grid-template-columns: repeat(2, 1fr);
            }
        }
    `;
    
    document.head.appendChild(style);
}

// Initialize all gallery features
document.addEventListener('DOMContentLoaded', function() {
    addGalleryAnimations();
    initTouchSupport();
    initGallerySearch();
    initDownloadFeature();
    
    // Collect gallery images for navigation
    document.querySelectorAll('.gallery-item-3d').forEach((item, index) => {
        galleryImages.push({
            src: item.querySelector('img').src,
            title: item.querySelector('h4').textContent,
            description: item.querySelector('p').textContent
        });
    });
});

console.log('Gallery advanced features loaded!');
