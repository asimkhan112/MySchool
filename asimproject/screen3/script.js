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

// ===== File Upload Functionality =====
const uploadBox = document.querySelector('.upload-box');
const cvUpload = document.getElementById('cvUpload');

if (uploadBox && cvUpload) {
    uploadBox.addEventListener('click', () => {
        cvUpload.click();
    });

    cvUpload.addEventListener('change', function() {
        if (this.files && this.files[0]) {
            const fileName = this.files[0].name;
            uploadBox.querySelector('p strong').textContent = fileName;
            uploadBox.querySelector('.upload-hint').textContent = 'File selected successfully!';
            uploadBox.style.borderColor = '#3A7DFF';
            uploadBox.style.background = '#f0f7ff';
        }
    });

    // Drag and Drop
    uploadBox.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadBox.style.borderColor = '#3A7DFF';
        uploadBox.style.background = '#f0f7ff';
    });

    uploadBox.addEventListener('dragleave', () => {
        uploadBox.style.borderColor = '#d0d0d0';
        uploadBox.style.background = 'transparent';
    });

    uploadBox.addEventListener('drop', (e) => {
        e.preventDefault();
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            cvUpload.files = files;
            const fileName = files[0].name;
            uploadBox.querySelector('p strong').textContent = fileName;
            uploadBox.querySelector('.upload-hint').textContent = 'File selected successfully!';
        }
    });
}

// ===== Contact Form Submission =====
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simple validation
        let isValid = true;
        const inputs = this.querySelectorAll('input[required]');
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#ff4444';
            } else {
                input.style.borderColor = '#e0e0e0';
            }
        });

        if (isValid) {
            alert('Thank you for your application! We will get back to you soon.');
            this.reset();
            // Reset upload area
            if (uploadBox) {
                uploadBox.querySelector('p strong').textContent = 'Upload My CV';
                uploadBox.querySelector('.upload-hint').textContent = 'Drag Any Drop File Here';
                uploadBox.style.borderColor = '#d0d0d0';
                uploadBox.style.background = 'transparent';
            }
        } else {
            alert('Please fill in all required fields.');
        }
    });
}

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
document.querySelectorAll('.service-card, .testimonial-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

