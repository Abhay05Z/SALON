// Contact-specific JavaScript for Advanced Booking System and Real-time Validation

document.addEventListener('DOMContentLoaded', function() {
    initBookingSystem();
    initCalendar();
    initFormValidation();
    initFAQ();
    initContactActions();
});

// Global booking data
let bookingData = {
    service: null,
    expert: null,
    date: null,
    time: null,
    price: 0
};

// Advanced Booking System
function initBookingSystem() {
    // Service selection
    const serviceOptions = document.querySelectorAll('.service-option');
    serviceOptions.forEach(option => {
        option.addEventListener('click', function() {
            serviceOptions.forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
            bookingData.service = this.dataset.service;
            bookingData.price = parseInt(this.dataset.price);
            updateBookingSummary();
        });
    });

    // Expert selection
    const expertOptions = document.querySelectorAll('.expert-option');
    expertOptions.forEach(option => {
        option.addEventListener('click', function() {
            expertOptions.forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
            bookingData.expert = this.dataset.expert;
            updateBookingSummary();
        });
    });

    // Time slot selection
    const timeSlots = document.querySelectorAll('.time-slot');
    timeSlots.forEach(slot => {
        slot.addEventListener('click', function() {
            timeSlots.forEach(s => s.classList.remove('selected'));
            this.classList.add('selected');
            bookingData.time = this.dataset.time;
            updateBookingSummary();
        });
    });
}

// Calendar System
function initCalendar() {
    const calendarDates = document.getElementById('calendar-dates');
    const monthDisplay = document.getElementById('calendar-month');
    const prevMonthBtn = document.querySelector('.prev-month');
    const nextMonthBtn = document.querySelector('.next-month');
    
    let currentDate = new Date();
    let selectedDate = null;
    
    function renderCalendar() {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        
        // Update month display
        monthDisplay.textContent = new Date(year, month).toLocaleDateString('en-US', { 
            month: 'long', 
            year: 'numeric' 
        });
        
        // Clear existing dates
        calendarDates.innerHTML = '';
        
        // Get first day of month and number of days
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        
        // Add empty cells for days before month starts
        for (let i = 0; i < firstDay; i++) {
            const emptyDay = document.createElement('div');
            emptyDay.className = 'calendar-day empty';
            calendarDates.appendChild(emptyDay);
        }
        
        // Add days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day';
            dayElement.textContent = day;
            
            const date = new Date(year, month, day);
            const today = new Date();
            
            // Disable past dates
            if (date < today.setHours(0, 0, 0, 0)) {
                dayElement.classList.add('disabled');
            } else {
                dayElement.addEventListener('click', function() {
                    // Remove previous selection
                    document.querySelectorAll('.calendar-day').forEach(d => d.classList.remove('selected'));
                    
                    // Add selection to clicked date
                    this.classList.add('selected');
                    
                    // Store selected date
                    selectedDate = new Date(year, month, day);
                    bookingData.date = selectedDate.toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                    });
                    updateBookingSummary();
                });
            }
            
            // Highlight today
            if (date.toDateString() === today.toDateString()) {
                dayElement.classList.add('today');
            }
            
            calendarDates.appendChild(dayElement);
        }
    }
    
    // Navigation buttons
    prevMonthBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar();
    });
    
    nextMonthBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar();
    });
    
    // Initialize calendar
    renderCalendar();
}

// Booking Step Navigation
function nextBookingStep() {
    const currentStep = document.querySelector('.booking-step.active');
    const currentStepNum = parseInt(currentStep.id.split('-')[1]);
    
    // Validate current step
    if (!validateBookingStep(currentStepNum)) {
        return;
    }
    
    // Hide current step
    currentStep.classList.remove('active');
    
    // Show next step
    const nextStep = document.getElementById(`step-${currentStepNum + 1}`);
    if (nextStep) {
        nextStep.classList.add('active');
        
        // Update step indicators
        updateStepIndicators(currentStepNum + 1);
        
        // Scroll to top of booking form
        document.querySelector('.advanced-booking').scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
        });
    }
}

function prevBookingStep() {
    const currentStep = document.querySelector('.booking-step.active');
    const currentStepNum = parseInt(currentStep.id.split('-')[1]);
    
    // Hide current step
    currentStep.classList.remove('active');
    
    // Show previous step
    const prevStep = document.getElementById(`step-${currentStepNum - 1}`);
    if (prevStep) {
        prevStep.classList.add('active');
        
        // Update step indicators
        updateStepIndicators(currentStepNum - 1);
    }
}

function updateStepIndicators(activeStep) {
    document.querySelectorAll('.step').forEach((step, index) => {
        if (index + 1 < activeStep) {
            step.classList.add('completed');
            step.classList.remove('active');
        } else if (index + 1 === activeStep) {
            step.classList.add('active');
            step.classList.remove('completed');
        } else {
            step.classList.remove('active', 'completed');
        }
    });
}

function validateBookingStep(stepNum) {
    switch (stepNum) {
        case 1:
            if (!bookingData.service) {
                showNotification('Please select a service', 'error');
                return false;
            }
            break;
        case 2:
            if (!bookingData.expert) {
                showNotification('Please select an expert', 'error');
                return false;
            }
            break;
        case 3:
            if (!bookingData.date || !bookingData.time) {
                showNotification('Please select date and time', 'error');
                return false;
            }
            break;
    }
    return true;
}

function updateBookingSummary() {
    const summaryService = document.getElementById('summary-service');
    const summaryExpert = document.getElementById('summary-expert');
    const summaryDate = document.getElementById('summary-date');
    const summaryTime = document.getElementById('summary-time');
    const summaryPrice = document.getElementById('summary-price');
    
    if (summaryService) summaryService.textContent = bookingData.service || '-';
    if (summaryExpert) summaryExpert.textContent = bookingData.expert || '-';
    if (summaryDate) summaryDate.textContent = bookingData.date || '-';
    if (summaryTime) summaryTime.textContent = bookingData.time || '-';
    if (summaryPrice) summaryPrice.textContent = `$${bookingData.price}`;
}

// Real-time Form Validation
function initFormValidation() {
    const personalDetailsForm = document.getElementById('personal-details-form');
    const quickContactForm = document.getElementById('quick-contact-form');
    
    // Personal details form validation
    if (personalDetailsForm) {
        const inputs = personalDetailsForm.querySelectorAll('input[required]');
        
        inputs.forEach(input => {
            // Real-time validation
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('input', () => clearFieldError(input));
        });
        
        // Form submission
        personalDetailsForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(this)) {
                processBooking();
            }
        });
    }
    
    // Quick contact form validation
    if (quickContactForm) {
        quickContactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(this)) {
                processQuickContact(this);
            }
        });
    }
}

function validateField(field) {
    const errorElement = field.parentElement.querySelector('.form-error');
    let isValid = true;
    let errorMessage = '';
    
    // Remove previous error
    clearFieldError(field);
    
    // Validation rules
    switch (field.type) {
        case 'text':
            if (field.name === 'firstName' || field.name === 'lastName') {
                if (field.value.trim().length < 2) {
                    errorMessage = 'Name must be at least 2 characters';
                    isValid = false;
                }
            }
            break;
            
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value)) {
                errorMessage = 'Please enter a valid email address';
                isValid = false;
            }
            break;
            
        case 'tel':
            const phoneRegex = /^[\d\s\-\+\(\)]+$/;
            if (!phoneRegex.test(field.value) || field.value.replace(/\D/g, '').length < 10) {
                errorMessage = 'Please enter a valid phone number';
                isValid = false;
            }
            break;
            
        case 'checkbox':
            if (field.name === 'terms' && !field.checked) {
                errorMessage = 'You must agree to the terms and conditions';
                isValid = false;
            }
            break;
    }
    
    // Show error if invalid
    if (!isValid && errorElement) {
        errorElement.textContent = errorMessage;
        field.classList.add('error');
    }
    
    return isValid;
}

function clearFieldError(field) {
    const errorElement = field.parentElement.querySelector('.form-error');
    if (errorElement) {
        errorElement.textContent = '';
    }
    field.classList.remove('error');
}

function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

// Booking Processing
function processBooking() {
    const formData = new FormData(document.getElementById('personal-details-form'));
    const bookingDetails = {
        ...bookingData,
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        notes: formData.get('notes'),
        newsletter: formData.get('newsletter') === 'on'
    };
    
    // Create WhatsApp message
    const message = `New Booking Request:\n\n` +
        `Service: ${bookingDetails.service}\n` +
        `Expert: ${bookingDetails.expert}\n` +
        `Date: ${bookingDetails.date}\n` +
        `Time: ${bookingDetails.time}\n` +
        `Price: $${bookingDetails.price}\n\n` +
        `Client Details:\n` +
        `Name: ${bookingDetails.firstName} ${bookingDetails.lastName}\n` +
        `Email: ${bookingDetails.email}\n` +
        `Phone: ${bookingDetails.phone}\n` +
        `Notes: ${bookingDetails.notes || 'None'}`;
    
    // Send via WhatsApp
    window.open(`https://wa.me/1234567890?text=${encodeURIComponent(message)}`, '_blank');
    
    // Show confirmation
    showNotification('Booking request sent! We\'ll contact you soon to confirm.', 'success');
    
    // Reset form
    document.getElementById('personal-details-form').reset();
    resetBooking();
}

function processQuickContact(form) {
    const formData = new FormData(form);
    const message = `Quick Contact Message:\n\n` +
        `Name: ${formData.get('name')}\n` +
        `Email: ${formData.get('email')}\n` +
        `Message: ${formData.get('message')}`;
    
    // Send via WhatsApp
    window.open(`https://wa.me/1234567890?text=${encodeURIComponent(message)}`, '_blank');
    
    // Show confirmation
    showNotification('Message sent! We\'ll get back to you soon.', 'success');
    
    // Reset form
    form.reset();
}

function resetBooking() {
    bookingData = {
        service: null,
        expert: null,
        date: null,
        time: null,
        price: 0
    };
    
    // Reset UI
    document.querySelectorAll('.selected').forEach(el => el.classList.remove('selected'));
    updateBookingSummary();
    
    // Go back to first step
    document.querySelectorAll('.booking-step').forEach(step => step.classList.remove('active'));
    document.getElementById('step-1').classList.add('active');
    updateStepIndicators(1);
}

// FAQ System
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all FAQs
            faqItems.forEach(faq => {
                faq.classList.remove('active');
                faq.querySelector('.fa-chevron-down').style.transform = 'rotate(0deg)';
            });
            
            // Open clicked FAQ if it wasn't active
            if (!isActive) {
                item.classList.add('active');
                item.querySelector('.fa-chevron-down').style.transform = 'rotate(180deg)';
            }
        });
    });
}

// Contact Actions
function initContactActions() {
    // These functions are called from HTML onclick handlers
    window.callNow = function() {
        window.open('tel:+1234567890', '_self');
    };
    
    window.whatsappNow = function() {
        window.open('https://wa.me/1234567890', '_blank');
    };
    
    window.openEmail = function() {
        window.open('mailto:info@luxebeauty.com?subject=Inquiry from Luxe Beauty Website', '_blank');
    };
    
    window.openMaps = function() {
        window.open('https://maps.google.com/?q=123+Beauty+Street+Luxury+District+New+York+NY+10001', '_blank');
    };
    
    window.viewSchedule = function() {
        showNotification('Full schedule view coming soon! Call us for detailed availability.');
    };
}

// Contact Form Integration
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scroll to booking section
    const bookButtons = document.querySelectorAll('a[href="#booking"]');
    bookButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            document.getElementById('booking').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });
    
    // Add contact form animations
    const contactCards = document.querySelectorAll('.contact-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideInUp 0.6s ease forwards';
            }
        });
    }, { threshold: 0.1 });
    
    contactCards.forEach(card => observer.observe(card));
});

// Add Contact-specific Styles
function addContactStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .contact-hero {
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
        
        .contact-quick-stats {
            display: flex;
            justify-content: center;
            gap: 2rem;
            margin-top: 3rem;
            flex-wrap: wrap;
        }
        
        .quick-stat {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            padding: 1rem 2rem;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 30px;
            backdrop-filter: blur(10px);
        }
        
        .quick-stat i {
            color: var(--gold);
            font-size: 1.2rem;
        }
        
        .advanced-booking {
            padding: 100px 0;
            background: var(--text-light);
        }
        
        .booking-container {
            max-width: 1000px;
            margin: 0 auto;
        }
        
        .booking-steps {
            display: flex;
            justify-content: center;
            gap: 2rem;
            margin-bottom: 3rem;
            position: relative;
        }
        
        .booking-steps::before {
            content: '';
            position: absolute;
            top: 25px;
            left: 10%;
            right: 10%;
            height: 2px;
            background: rgba(0, 0, 0, 0.1);
            z-index: 0;
        }
        
        .step {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.5rem;
            position: relative;
            z-index: 1;
        }
        
        .step-number {
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: rgba(0, 0, 0, 0.1);
            color: var(--text-dark);
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 600;
            transition: all 0.3s ease;
        }
        
        .step.active .step-number {
            background: var(--gold);
            color: var(--text-dark);
            transform: scale(1.1);
        }
        
        .step.completed .step-number {
            background: var(--soft-lavender);
            color: var(--text-dark);
        }
        
        .step-label {
            font-size: 0.9rem;
            color: var(--text-dark);
            opacity: 0.7;
        }
        
        .step.active .step-label {
            opacity: 1;
            font-weight: 500;
        }
        
        .booking-form-container {
            background: white;
            border-radius: 20px;
            padding: 3rem;
            box-shadow: var(--soft-shadow);
        }
        
        .booking-step {
            display: none;
        }
        
        .booking-step.active {
            display: block;
            animation: fadeInUp 0.6s ease;
        }
        
        .service-selection-grid,
        .expert-selection-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1.5rem;
            margin-bottom: 2rem;
        }
        
        .service-option,
        .expert-option {
            background: var(--light-pink);
            border: 2px solid transparent;
            border-radius: 15px;
            padding: 1.5rem;
            text-align: center;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .service-option:hover,
        .expert-option:hover {
            transform: translateY(-5px);
            box-shadow: var(--hover-shadow);
        }
        
        .service-option.selected,
        .expert-option.selected {
            border-color: var(--gold);
            background: linear-gradient(135deg, var(--gold), var(--soft-lavender));
            color: var(--text-dark);
        }
        
        .service-icon,
        .expert-avatar {
            width: 60px;
            height: 60px;
            margin: 0 auto 1rem;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            background: var(--primary-dark);
            color: var(--gold);
            font-size: 1.5rem;
        }
        
        .expert-avatar img {
            width: 100%;
            height: 100%;
            border-radius: 50%;
            object-fit: cover;
        }
        
        .service-price,
        .service-duration {
            font-size: 0.9rem;
            opacity: 0.8;
            margin-top: 0.5rem;
        }
        
        .expert-rating {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.3rem;
            margin-top: 0.5rem;
            color: var(--gold);
            font-size: 0.8rem;
        }
        
        .datetime-selection {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
            margin-bottom: 2rem;
        }
        
        .calendar-container {
            background: var(--light-pink);
            border-radius: 15px;
            padding: 1.5rem;
        }
        
        .calendar-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1rem;
        }
        
        .calendar-nav {
            background: var(--gold);
            border: none;
            border-radius: 50%;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .calendar-nav:hover {
            background: #B8941F;
        }
        
        .calendar-grid {
            display: grid;
            grid-template-columns: repeat(7, 1fr);
            gap: 0.5rem;
            margin-bottom: 0.5rem;
        }
        
        .calendar-day-header {
            text-align: center;
            font-weight: 600;
            font-size: 0.8rem;
            color: var(--text-dark);
            opacity: 0.7;
        }
        
        .calendar-dates {
            display: grid;
            grid-template-columns: repeat(7, 1fr);
            gap: 0.5rem;
        }
        
        .calendar-day {
            aspect-ratio: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 8px;
            cursor: pointer;
            transition: all 0.3s ease;
            font-size: 0.9rem;
        }
        
        .calendar-day:hover:not(.disabled) {
            background: var(--gold);
            color: var(--text-dark);
        }
        
        .calendar-day.selected {
            background: var(--gold);
            color: var(--text-dark);
            font-weight: 600;
        }
        
        .calendar-day.today {
            border: 2px solid var(--gold);
        }
        
        .calendar-day.disabled {
            opacity: 0.3;
            cursor: not-allowed;
        }
        
        .time-slots {
            background: var(--soft-blush);
            border-radius: 15px;
            padding: 1.5rem;
        }
        
        .time-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
            margin-top: 1rem;
        }
        
        .time-slot {
            padding: 1rem;
            border: 2px solid transparent;
            border-radius: 10px;
            background: white;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .time-slot:hover {
            border-color: var(--gold);
        }
        
        .time-slot.selected {
            background: var(--gold);
            color: var(--text-dark);
            font-weight: 500;
        }
        
        .booking-summary {
            background: var(--light-pink);
            border-radius: 15px;
            padding: 2rem;
            margin-bottom: 2rem;
        }
        
        .summary-item {
            display: flex;
            justify-content: space-between;
            padding: 0.5rem 0;
            border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        }
        
        .summary-item:last-child {
            border-bottom: none;
        }
        
        .summary-item.total {
            font-weight: 600;
            font-size: 1.2rem;
            color: var(--gold);
            margin-top: 1rem;
            padding-top: 1rem;
            border-top: 2px solid var(--gold);
        }
        
        .personal-details-form {
            max-width: 600px;
        }
        
        .form-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
        }
        
        .form-group {
            margin-bottom: 1.5rem;
            position: relative;
        }
        
        .form-group label {
            display: block;
            margin-bottom: 0.5rem;
            color: var(--primary-dark);
            font-weight: 500;
        }
        
        .form-group input,
        .form-group textarea,
        .form-group select {
            width: 100%;
            padding: 12px;
            border: 2px solid rgba(0, 0, 0, 0.1);
            border-radius: 8px;
            font-family: var(--font-body);
            transition: all 0.3s ease;
        }
        
        .form-group input:focus,
        .form-group textarea:focus,
        .form-group select:focus {
            outline: none;
            border-color: var(--gold);
        }
        
        .form-group.error input,
        .form-group.error textarea {
            border-color: var(--attention);
        }
        
        .form-error {
            color: var(--attention);
            font-size: 0.8rem;
            margin-top: 0.3rem;
            display: block;
        }
        
        .checkbox-group {
            display: flex;
            align-items: center;
        }
        
        .checkbox-label {
            display: flex;
            align-items: center;
            cursor: pointer;
            font-size: 0.9rem;
        }
        
        .checkbox-label input[type="checkbox"] {
            width: auto;
            margin-right: 0.5rem;
        }
        
        .step-navigation {
            display: flex;
            gap: 1rem;
            justify-content: space-between;
            margin-top: 2rem;
        }
        
        .contact-info-section {
            padding: 100px 0;
            background: var(--warm-neutral);
        }
        
        .contact-info-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 2rem;
        }
        
        .contact-card {
            background: var(--text-light);
            padding: 2rem;
            border-radius: 15px;
            text-align: center;
            box-shadow: var(--soft-shadow);
            transition: all 0.3s ease;
        }
        
        .contact-card:hover {
            transform: translateY(-5px);
            box-shadow: var(--hover-shadow);
        }
        
        .contact-icon {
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
        
        .contact-card h3 {
            color: var(--primary-dark);
            margin-bottom: 1rem;
        }
        
        .contact-card p {
            color: var(--text-dark);
            margin-bottom: 1.5rem;
            line-height: 1.6;
        }
        
        .contact-actions {
            display: flex;
            gap: 1rem;
            justify-content: center;
            flex-wrap: wrap;
        }
        
        .quick-contact {
            padding: 100px 0;
            background: var(--primary-dark);
            color: var(--text-light);
        }
        
        .quick-contact-container {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 4rem;
            align-items: center;
        }
        
        .quick-contact-content h2 {
            color: var(--text-light);
            margin-bottom: 1rem;
        }
        
        .quick-contact-form {
            margin-top: 2rem;
        }
        
        .quick-contact-form input,
        .quick-contact-form textarea {
            background: rgba(255, 255, 255, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.3);
            color: var(--text-light);
            backdrop-filter: blur(10px);
        }
        
        .quick-contact-form input::placeholder,
        .quick-contact-form textarea::placeholder {
            color: rgba(255, 255, 255, 0.6);
        }
        
        .quick-contact-visual {
            position: relative;
        }
        
        .contact-image {
            position: relative;
            z-index: 1;
        }
        
        .contact-image img {
            width: 100%;
            border-radius: 20px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }
        
        .floating-elements {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 0;
        }
        
        .float-elem {
            position: absolute;
            background: linear-gradient(135deg, var(--gold), var(--soft-lavender));
            border-radius: 50%;
            opacity: 0.1;
        }
        
        .float-elem.elem-1 {
            width: 100px;
            height: 100px;
            top: 20%;
            left: -10%;
            animation: float 6s infinite ease-in-out;
        }
        
        .float-elem.elem-2 {
            width: 80px;
            height: 80px;
            top: 60%;
            right: -5%;
            animation: float 8s infinite ease-in-out reverse;
        }
        
        .float-elem.elem-3 {
            width: 60px;
            height: 60px;
            bottom: 20%;
            left: 10%;
            animation: float 7s infinite ease-in-out;
        }
        
        .faq-section {
            padding: 100px 0;
            background: var(--text-light);
        }
        
        .faq-grid {
            max-width: 800px;
            margin: 0 auto;
        }
        
        .faq-item {
            background: var(--light-pink);
            border-radius: 15px;
            margin-bottom: 1rem;
            overflow: hidden;
            transition: all 0.3s ease;
        }
        
        .faq-item.active {
            background: linear-gradient(135deg, var(--light-pink), var(--soft-blush));
        }
        
        .faq-question {
            padding: 1.5rem;
            cursor: pointer;
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-weight: 500;
            color: var(--primary-dark);
        }
        
        .faq-question i {
            transition: transform 0.3s ease;
            color: var(--gold);
        }
        
        .faq-answer {
            max-height: 0;
            overflow: hidden;
            transition: max-height 0.3s ease;
        }
        
        .faq-item.active .faq-answer {
            max-height: 200px;
            padding: 0 1.5rem 1.5rem;
        }
        
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @media (max-width: 768px) {
            .booking-steps {
                gap: 1rem;
            }
            
            .booking-steps::before {
                display: none;
            }
            
            .step-label {
                font-size: 0.8rem;
            }
            
            .service-selection-grid,
            .expert-selection-grid {
                grid-template-columns: 1fr;
            }
            
            .datetime-selection {
                grid-template-columns: 1fr;
            }
            
            .time-grid {
                grid-template-columns: 1fr;
            }
            
            .form-row {
                grid-template-columns: 1fr;
            }
            
            .contact-info-grid {
                grid-template-columns: 1fr;
            }
            
            .quick-contact-container {
                grid-template-columns: 1fr;
                gap: 2rem;
            }
            
            .contact-quick-stats {
                flex-direction: column;
                align-items: center;
            }
            
            .step-navigation {
                flex-direction: column;
            }
        }
    `;
    
    document.head.appendChild(style);
}

// Initialize contact-specific features
document.addEventListener('DOMContentLoaded', function() {
    addContactStyles();
});

console.log('Contact advanced features loaded!');
