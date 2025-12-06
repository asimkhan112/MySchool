// ===== Mobile Navigation Toggle =====
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ===== Header Scroll Effect =====
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// ===== User Type Selection Enhancement =====
const typeOptions = document.querySelectorAll('.type-option input');

typeOptions.forEach(option => {
    option.addEventListener('change', function() {
        // Add visual feedback when option is selected
        const allBoxes = document.querySelectorAll('.option-box');
        allBoxes.forEach(box => {
            box.style.transform = 'scale(1)';
        });
        
        if (this.checked) {
            this.nextElementSibling.style.transform = 'scale(1.02)';
        }
    });
});

// ===== Form Validation =====
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Get selected user type
        const userType = document.querySelector('input[name="user-type"]:checked').value;
        
        // Validation
        let isValid = true;
        let errors = [];

        if (!firstName) {
            isValid = false;
            errors.push('First name is required');
            document.getElementById('firstName').style.borderColor = '#ff4444';
        } else {
            document.getElementById('firstName').style.borderColor = '#e0e0e0';
        }

        if (!lastName) {
            isValid = false;
            errors.push('Last name is required');
            document.getElementById('lastName').style.borderColor = '#ff4444';
        } else {
            document.getElementById('lastName').style.borderColor = '#e0e0e0';
        }

        if (!email) {
            isValid = false;
            errors.push('Email is required');
            document.getElementById('email').style.borderColor = '#ff4444';
        } else if (!isValidEmail(email)) {
            isValid = false;
            errors.push('Please enter a valid email');
            document.getElementById('email').style.borderColor = '#ff4444';
        } else {
            document.getElementById('email').style.borderColor = '#e0e0e0';
        }

        if (isValid) {
            // Show success message
            showSuccessMessage();
            this.reset();
            
            // Reset first option as selected
            document.querySelector('.type-option input').checked = true;
        } else {
            alert('Please fix the following errors:\n\n' + errors.join('\n'));
        }
    });
}

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Success message function
function showSuccessMessage() {
    // Create success overlay
    const overlay = document.createElement('div');
    overlay.className = 'success-overlay';
    overlay.innerHTML = `
        <div class="success-modal">
            <div class="success-icon">✓</div>
            <h3>Message Sent Successfully!</h3>
            <p>Thank you for contacting us. We'll get back to you within 24 hours.</p>
            <button class="btn btn-primary" onclick="this.closest('.success-overlay').remove()">Got It!</button>
        </div>
    `;
    
    // Add styles
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        animation: fadeIn 0.3s ease;
    `;
    
    const modal = overlay.querySelector('.success-modal');
    modal.style.cssText = `
        background: white;
        padding: 40px;
        border-radius: 20px;
        text-align: center;
        max-width: 400px;
        animation: slideUp 0.3s ease;
    `;
    
    const icon = overlay.querySelector('.success-icon');
    icon.style.cssText = `
        width: 80px;
        height: 80px;
        background: #28a745;
        color: white;
        font-size: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 20px;
    `;
    
    const h3 = overlay.querySelector('h3');
    h3.style.cssText = `
        font-size: 24px;
        color: #161C52;
        margin-bottom: 10px;
    `;
    
    const p = overlay.querySelector('p');
    p.style.cssText = `
        font-size: 14px;
        color: #484A61;
        margin-bottom: 25px;
    `;
    
    document.body.appendChild(overlay);
    
    // Close on backdrop click
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            overlay.remove();
        }
    });
}

// ===== Smooth Scroll for Navigation Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== Animate Elements on Scroll =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply animation to cards
document.querySelectorAll('.info-card, .contact-form-container').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// ===== Input Focus Effects =====
document.querySelectorAll('.contact-form input, .contact-form select, .contact-form textarea').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.01)';
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
});

