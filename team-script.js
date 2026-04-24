// Team-specific JavaScript for 3D Effects and Expert Profiles

document.addEventListener('DOMContentLoaded', function() {
    initTeam3DCards();
    initExpertModal();
    initStatsCounter();
    initTeamFilters();
    initJoinTeamForm();
});

// 3D Team Cards with Flip Effects
function initTeam3DCards() {
    const teamMembers = document.querySelectorAll('.team-member-3d');
    
    teamMembers.forEach(member => {
        let isFlipped = false;
        
        // Mouse move 3D effect
        member.addEventListener('mousemove', function(e) {
            if (isFlipped) return;
            
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });
        
        member.addEventListener('mouseleave', function() {
            if (!isFlipped) {
                this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
            }
        });
        
        // Click to flip card
        member.addEventListener('click', function(e) {
            if (!e.target.closest('.member-actions')) {
                isFlipped = !isFlipped;
                if (isFlipped) {
                    this.style.transform = 'rotateY(180deg)';
                } else {
                    this.style.transform = 'rotateY(0)';
                }
            }
        });
        
        // Add hover effects to social links
        const socialLinks = member.querySelectorAll('.member-social a');
        socialLinks.forEach(link => {
            link.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-3px) scale(1.2)';
            });
            
            link.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
    });
}

// Expert Profile Modal System
function initExpertModal() {
    const modal = document.getElementById('expert-modal');
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');
    
    // Close modal functionality
    [closeBtn, overlay].forEach(el => {
        el.addEventListener('click', () => {
            closeExpertModal();
        });
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            closeExpertModal();
        }
    });
}

// Expert Profiles Data
const expertProfiles = {
    'Sarah Johnson': {
        image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
        bio: 'Sarah is our founder and head makeup artist with over 15 years of experience in the beauty industry. She specializes in bridal makeup and has worked with numerous celebrities and high-profile clients.',
        services: ['Bridal Makeup', 'HD TV Makeup', 'Special Effects', 'Airbrush Makeup', 'Color Analysis'],
        schedule: 'Monday - Saturday: 9:00 AM - 7:00 PM',
        reviews: [
            { name: 'Emily R.', rating: 5, text: 'Sarah made my wedding day absolutely perfect! Her attention to detail is incredible.' },
            { name: 'Jessica M.', rating: 5, text: 'Best makeup artist I\'ve ever worked with. Professional and talented!' }
        ]
    },
    'Emily Chen': {
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
        bio: 'Emily is our senior hair stylist with expertise in modern cutting techniques and color theory. She trained at the prestigious Vidal Sassoon Academy and brings international trends to our salon.',
        services: ['Hair Cutting', 'Balayage', 'Hair Coloring', 'Extensions', 'Keratin Treatment'],
        schedule: 'Tuesday - Sunday: 10:00 AM - 8:00 PM',
        reviews: [
            { name: 'Maria K.', rating: 5, text: 'Emily transformed my hair! The color is exactly what I wanted.' },
            { name: 'Sophie L.', rating: 5, text: 'Amazing stylist! She really understands what works for your face shape.' }
        ]
    },
    'Jessica Williams': {
        image: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
        bio: 'Jessica is our skincare specialist with advanced certifications in medical aesthetics. She specializes in advanced facial treatments and has helped countless clients achieve their skincare goals.',
        services: ['Advanced Facials', 'Chemical Peels', 'Microdermabrasion', 'LED Therapy', 'Acne Treatment'],
        schedule: 'Monday - Friday: 9:00 AM - 6:00 PM',
        reviews: [
            { name: 'Amanda T.', rating: 5, text: 'Jessica completely transformed my skin. I feel so confident now!' },
            { name: 'Rachel B.', rating: 5, text: 'Professional and knowledgeable. My skin has never looked better.' }
        ]
    },
    'Michael Brown': {
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
        bio: 'Michael is our spa director with 18 years of experience in wellness and massage therapy. He specializes in advanced massage techniques and holistic wellness approaches.',
        services: ['Deep Tissue Massage', 'Hot Stone Therapy', 'Aromatherapy', 'Reflexology', 'Couples Massage'],
        schedule: 'Daily: 8:00 AM - 9:00 PM',
        reviews: [
            { name: 'John D.', rating: 5, text: 'Michael\'s massages are incredible. I always leave feeling rejuvenated.' },
            { name: 'Lisa S.', rating: 5, text: 'Best spa experience! Michael is truly talented at what he does.' }
        ]
    },
    'Amanda Davis': {
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
        bio: 'Amanda is our master nail artist with a creative flair for unique designs. She specializes in 3D nail art and has been featured in several beauty publications.',
        services: ['3D Nail Art', 'Gel Extensions', 'Nail Jewelry', 'Custom Designs', 'Nail Art Education'],
        schedule: 'Wednesday - Monday: 11:00 AM - 7:00 PM',
        reviews: [
            { name: 'Chloe P.', rating: 5, text: 'Amanda creates the most amazing nail designs! Always get compliments.' },
            { name: 'Nicole R.', rating: 5, text: 'Incredibly talented artist. My nails have never looked better!' }
        ]
    },
    'David Wilson': {
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
        bio: 'David is our beauty consultant with 20 years of experience in image consulting and personal styling. He helps clients discover their best look through personalized consultations.',
        services: ['Beauty Analysis', 'Personal Styling', 'Image Consulting', 'Color Analysis', 'Wardrobe Consulting'],
        schedule: 'Monday - Friday: 10:00 AM - 6:00 PM',
        reviews: [
            { name: 'Michelle H.', rating: 5, text: 'David helped me find my style! His advice was life-changing.' },
            { name: 'Jennifer K.', rating: 5, text: 'Amazing consultant! Really understands individual needs.' }
        ]
    }
};

// View Expert Profile
function viewExpertProfile(expertName) {
    const profile = expertProfiles[expertName];
    if (!profile) return;
    
    const modal = document.getElementById('expert-modal');
    
    // Populate modal content
    document.getElementById('expert-modal-name').textContent = expertName;
    document.getElementById('expert-modal-image').src = profile.image;
    document.getElementById('expert-modal-bio').textContent = profile.bio;
    
    // Populate services
    const servicesContainer = document.getElementById('expert-modal-services');
    servicesContainer.innerHTML = profile.services.map(service => 
        `<span class="service-tag">${service}</span>`
    ).join('');
    
    // Populate schedule
    document.getElementById('expert-modal-schedule').innerHTML = 
        `<p><i class="fas fa-clock"></i> ${profile.schedule}</p>`;
    
    // Populate reviews
    const reviewsContainer = document.getElementById('expert-modal-reviews');
    reviewsContainer.innerHTML = profile.reviews.map(review => `
        <div class="review-item">
            <div class="review-header">
                <strong>${review.name}</strong>
                <div class="review-rating">
                    ${Array(review.rating).fill('<i class="fas fa-star"></i>').join('')}
                </div>
            </div>
            <p>${review.text}</p>
        </div>
    `).join('');
    
    // Show modal
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Add animation
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

function closeExpertModal() {
    const modal = document.getElementById('expert-modal');
    modal.classList.remove('active');
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }, 300);
}

// Book with Expert
function bookWithExpert(expertName) {
    const message = `Hi! I'd like to book an appointment with ${expertName}.`;
    window.open(`https://wa.me/1234567890?text=${encodeURIComponent(message)}`, '_blank');
    showNotification(`Booking request for ${expertName} sent!`);
}

function bookExpertFromModal() {
    const expertName = document.getElementById('expert-modal-name').textContent;
    bookWithExpert(expertName);
    closeExpertModal();
}

// Message Expert
function messageExpert() {
    const expertName = document.getElementById('expert-modal-name').textContent;
    const message = `Hi ${expertName}! I'd like to ask about your services.`;
    window.open(`https://wa.me/1234567890?text=${encodeURIComponent(message)}`, '_blank');
    showNotification(`Message sent to ${expertName}!`);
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
            stat.innerText = target + '+';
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

// Team Filter System
function initTeamFilters() {
    // Create filter buttons
    const filterContainer = document.createElement('div');
    filterContainer.className = 'team-filters';
    filterContainer.innerHTML = `
        <button class="team-filter-btn active" data-filter="all">All Team</button>
        <button class="team-filter-btn" data-filter="makeup">Makeup Artists</button>
        <button class="team-filter-btn" data-filter="hair">Hair Stylists</button>
        <button class="team-filter-btn" data-filter="skincare">Skincare</button>
        <button class="team-filter-btn" data-filter="spa">Spa</button>
        <button class="team-filter-btn" data-filter="nails">Nails</button>
    `;
    
    // Insert filters before team grid
    const teamSection = document.querySelector('.team-3d-section .container');
    const teamGrid = document.querySelector('.team-3d-grid');
    teamSection.insertBefore(filterContainer, teamGrid);
    
    // Add filter functionality
    const filterBtns = filterContainer.querySelectorAll('.team-filter-btn');
    const teamMembers = document.querySelectorAll('.team-member-3d');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.dataset.filter;
            
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter team members
            teamMembers.forEach((member, index) => {
                const memberTitle = member.querySelector('.member-title').textContent.toLowerCase();
                
                let shouldShow = filter === 'all';
                
                if (filter === 'makeup' && memberTitle.includes('makeup')) shouldShow = true;
                if (filter === 'hair' && memberTitle.includes('hair')) shouldShow = true;
                if (filter === 'skincare' && memberTitle.includes('skincare')) shouldShow = true;
                if (filter === 'spa' && memberTitle.includes('spa')) shouldShow = true;
                if (filter === 'nails' && memberTitle.includes('nail')) shouldShow = true;
                
                if (shouldShow) {
                    member.style.display = 'block';
                    member.style.animation = `teamMemberReveal 0.6s ease ${index * 0.1}s forwards`;
                } else {
                    member.style.animation = 'teamMemberHide 0.3s ease forwards';
                    setTimeout(() => {
                        member.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Join Team Form
function initJoinTeamForm() {
    // Create application modal
    const applicationModal = document.createElement('div');
    applicationModal.className = 'application-modal';
    applicationModal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h3>Join Our Team</h3>
                <button class="modal-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <form id="team-application-form">
                    <div class="form-group">
                        <label>Full Name</label>
                        <input type="text" required>
                    </div>
                    <div class="form-group">
                        <label>Email</label>
                        <input type="email" required>
                    </div>
                    <div class="form-group">
                        <label>Phone</label>
                        <input type="tel" required>
                    </div>
                    <div class="form-group">
                        <label>Position Applied For</label>
                        <select required>
                            <option value="">Select Position</option>
                            <option value="makeup">Makeup Artist</option>
                            <option value="hair">Hair Stylist</option>
                            <option value="skincare">Skincare Specialist</option>
                            <option value="spa">Spa Therapist</option>
                            <option value="nails">Nail Artist</option>
                            <option value="consultant">Beauty Consultant</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Years of Experience</label>
                        <input type="number" min="0" required>
                    </div>
                    <div class="form-group">
                        <label>Certifications</label>
                        <textarea rows="3" placeholder="List your relevant certifications..."></textarea>
                    </div>
                    <div class="form-group">
                        <label>Portfolio/Portfolio Link</label>
                        <input type="url" placeholder="https://...">
                    </div>
                    <div class="form-group">
                        <label>Cover Letter</label>
                        <textarea rows="4" placeholder="Tell us why you'd like to join our team..."></textarea>
                    </div>
                    <button type="submit" class="btn-3d">Submit Application</button>
                </form>
            </div>
        </div>
    `;
    
    document.body.appendChild(applicationModal);
    
    // Close functionality
    const closeBtn = applicationModal.querySelector('.modal-close');
    const overlay = applicationModal.querySelector('.modal-overlay');
    
    [closeBtn, overlay].forEach(el => {
        el.addEventListener('click', () => {
            applicationModal.style.display = 'none';
            document.body.style.overflow = '';
        });
    });
    
    // Form submission
    const form = applicationModal.querySelector('#team-application-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        showNotification('Application submitted successfully! We\'ll contact you soon.');
        applicationModal.style.display = 'none';
        document.body.style.overflow = '';
        this.reset();
    });
}

function applyForJob() {
    const modal = document.querySelector('.application-modal');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function viewCareers() {
    window.open('https://instagram.com/luxebeautysalon/careers', '_blank');
}

// Add Team-specific Styles
function addTeamStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .team-hero {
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
        
        .team-stats {
            display: flex;
            justify-content: center;
            gap: 3rem;
            margin-top: 3rem;
        }
        
        .team-3d-section {
            padding: 100px 0;
            background: var(--text-light);
        }
        
        .team-3d-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 3rem;
            perspective: 1000px;
        }
        
        .team-member-3d {
            height: 500px;
            transform-style: preserve-3d;
            transition: transform 0.6s;
        }
        
        .member-card-3d {
            position: relative;
            width: 100%;
            height: 100%;
            transform-style: preserve-3d;
            transition: transform 0.6s;
        }
        
        .member-front,
        .member-back {
            position: absolute;
            width: 100%;
            height: 100%;
            backface-visibility: hidden;
            border-radius: 20px;
            padding: 2rem;
            box-shadow: var(--soft-shadow);
            display: flex;
            flex-direction: column;
        }
        
        .member-front {
            background: linear-gradient(135deg, var(--light-pink), var(--soft-blush));
            border: 2px solid rgba(212, 175, 55, 0.2);
        }
        
        .member-back {
            background: var(--primary-dark);
            color: var(--text-light);
            transform: rotateY(180deg);
            border: 2px solid var(--gold);
        }
        
        .member-image-3d {
            position: relative;
            width: 150px;
            height: 150px;
            margin: 0 auto 1.5rem;
            border-radius: 50%;
            overflow: hidden;
            border: 3px solid var(--gold);
        }
        
        .member-image-3d img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        
        .member-badge {
            position: absolute;
            top: -5px;
            right: -5px;
            background: var(--gold);
            color: var(--text-dark);
            padding: 5px 10px;
            border-radius: 15px;
            font-size: 0.7rem;
            font-weight: 600;
        }
        
        .member-info {
            text-align: center;
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }
        
        .member-info h3 {
            color: var(--primary-dark);
            margin-bottom: 0.5rem;
        }
        
        .member-title {
            color: var(--text-dark);
            opacity: 0.8;
            margin-bottom: 1rem;
        }
        
        .member-rating {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            margin-bottom: 1rem;
            color: var(--gold);
            font-size: 0.9rem;
        }
        
        .member-social {
            display: flex;
            justify-content: center;
            gap: 1rem;
        }
        
        .member-social a {
            width: 35px;
            height: 35px;
            background: rgba(26, 26, 26, 0.1);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--text-dark);
            text-decoration: none;
            transition: all 0.3s ease;
        }
        
        .member-social a:hover {
            background: var(--gold);
            color: var(--text-dark);
        }
        
        .member-back h3 {
            color: var(--gold);
            margin-bottom: 1.5rem;
            text-align: center;
        }
        
        .member-expertise,
        .member-experience,
        .member-achievements {
            margin-bottom: 1.5rem;
        }
        
        .member-expertise h4,
        .member-experience h4,
        .member-achievements h4 {
            color: var(--gold);
            margin-bottom: 0.5rem;
            font-size: 1rem;
        }
        
        .expertise-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
        
        .expertise-tags span {
            background: rgba(212, 175, 55, 0.2);
            color: var(--gold);
            padding: 4px 10px;
            border-radius: 15px;
            font-size: 0.8rem;
        }
        
        .member-experience p,
        .member-achievements ul {
            font-size: 0.9rem;
            opacity: 0.9;
            line-height: 1.4;
        }
        
        .member-achievements ul {
            list-style: none;
            padding: 0;
        }
        
        .member-achievements li {
            padding: 0.3rem 0;
            position: relative;
            padding-left: 1rem;
        }
        
        .member-achievements li::before {
            content: '>';
            position: absolute;
            left: 0;
            color: var(--gold);
        }
        
        .member-actions {
            display: flex;
            gap: 1rem;
            margin-top: auto;
        }
        
        .team-values {
            padding: 100px 0;
            background: var(--warm-neutral);
        }
        
        .values-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 2rem;
        }
        
        .value-item {
            text-align: center;
            padding: 2rem;
            background: var(--text-light);
            border-radius: 15px;
            box-shadow: var(--soft-shadow);
            transition: all 0.3s ease;
        }
        
        .value-item:hover {
            transform: translateY(-5px);
            box-shadow: var(--hover-shadow);
        }
        
        .value-icon {
            width: 60px;
            height: 60px;
            background: linear-gradient(135deg, var(--gold), var(--soft-lavender));
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.5rem;
            color: var(--text-light);
            margin: 0 auto 1rem;
        }
        
        .value-item h3 {
            color: var(--primary-dark);
            margin-bottom: 0.5rem;
        }
        
        .value-item p {
            color: var(--text-dark);
            opacity: 0.8;
        }
        
        .join-team {
            padding: 100px 0;
            background: var(--primary-dark);
            color: var(--text-light);
        }
        
        .join-content {
            text-align: center;
            max-width: 800px;
            margin: 0 auto;
        }
        
        .join-content h2 {
            color: var(--text-light);
            margin-bottom: 1rem;
        }
        
        .join-requirements {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1rem;
            margin: 2rem 0;
        }
        
        .requirement-item {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            padding: 1rem;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 10px;
            backdrop-filter: blur(10px);
        }
        
        .requirement-item i {
            color: var(--gold);
        }
        
        .join-actions {
            display: flex;
            gap: 1rem;
            justify-content: center;
            flex-wrap: wrap;
        }
        
        .team-filters {
            display: flex;
            justify-content: center;
            gap: 1rem;
            margin-bottom: 3rem;
            flex-wrap: wrap;
        }
        
        .team-filter-btn {
            padding: 10px 20px;
            background: rgba(255, 255, 255, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.3);
            color: var(--text-dark);
            border-radius: 25px;
            cursor: pointer;
            transition: all 0.3s ease;
            font-family: var(--font-body);
            font-weight: 500;
        }
        
        .team-filter-btn:hover,
        .team-filter-btn.active {
            background: var(--gold);
            color: var(--text-dark);
            transform: translateY(-2px);
        }
        
        .expert-modal .modal-content {
            max-width: 900px;
            max-height: 90vh;
            overflow-y: auto;
        }
        
        .expert-profile {
            display: grid;
            grid-template-columns: 300px 1fr;
            gap: 2rem;
        }
        
        .profile-image {
            text-align: center;
        }
        
        .profile-image img {
            width: 250px;
            height: 250px;
            border-radius: 50%;
            object-fit: cover;
            border: 3px solid var(--gold);
        }
        
        .profile-bio,
        .profile-services,
        .profile-schedule,
        .profile-reviews {
            margin-bottom: 2rem;
        }
        
        .profile-bio h4,
        .profile-services h4,
        .profile-schedule h4,
        .profile-reviews h4 {
            color: var(--primary-dark);
            margin-bottom: 1rem;
        }
        
        .service-tag {
            display: inline-block;
            background: var(--light-pink);
            color: var(--primary-dark);
            padding: 5px 15px;
            border-radius: 20px;
            margin: 0.3rem;
            font-size: 0.9rem;
        }
        
        .review-item {
            background: var(--light-pink);
            padding: 1rem;
            border-radius: 10px;
            margin-bottom: 1rem;
        }
        
        .review-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 0.5rem;
        }
        
        .review-rating {
            color: var(--gold);
        }
        
        .application-modal .modal-content {
            max-width: 600px;
            max-height: 90vh;
            overflow-y: auto;
        }
        
        @keyframes teamMemberReveal {
            from {
                opacity: 0;
                transform: rotateY(90deg) translateZ(-100px) scale(0.8);
            }
            to {
                opacity: 1;
                transform: rotateY(0) translateZ(0) scale(1);
            }
        }
        
        @keyframes teamMemberHide {
            from {
                opacity: 1;
                transform: rotateY(0) translateZ(0) scale(1);
            }
            to {
                opacity: 0;
                transform: rotateY(-90deg) translateZ(-100px) scale(0.8);
            }
        }
        
        @media (max-width: 768px) {
            .team-3d-grid {
                grid-template-columns: 1fr;
            }
            
            .team-member-3d {
                height: 450px;
            }
            
            .expert-profile {
                grid-template-columns: 1fr;
                text-align: center;
            }
            
            .profile-image img {
                margin: 0 auto;
            }
            
            .team-stats {
                flex-direction: column;
                gap: 1.5rem;
            }
            
            .join-requirements {
                grid-template-columns: 1fr;
            }
        }
    `;
    
    document.head.appendChild(style);
}

// Initialize team-specific features
document.addEventListener('DOMContentLoaded', function() {
    addTeamStyles();
});

console.log('Team advanced features loaded!');
