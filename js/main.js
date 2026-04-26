// Main JavaScript file for عقارات Now

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all carousels with auto-play
    const carousels = document.querySelectorAll('.carousel');
    carousels.forEach(carousel => {
        new bootstrap.Carousel(carousel, {
            interval: 5000,
            wrap: true
        });
    });

    // Login/Register tabs functionality
    const loginTabs = document.querySelectorAll('.login-tab');
    const loginForms = document.querySelectorAll('.login-form');

    loginTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const target = this.dataset.target;
            
            // Remove active class from all tabs and forms
            loginTabs.forEach(t => t.classList.remove('active'));
            loginForms.forEach(f => f.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding form
            this.classList.add('active');
            document.getElementById(target).classList.add('active');
        });
    });

    // Form validation
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            const inputs = form.querySelectorAll('input[required], textarea[required]');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.classList.add('is-invalid');
                } else {
                    input.classList.remove('is-invalid');
                }
            });
            
            if (isValid) {
                // Show success message
                alert('تم الإرسال بنجاح!');
                form.reset();
            }
        });
    });

    // Property gallery functionality
    const galleryImages = document.querySelectorAll('.gallery-image');
    const galleryNavButtons = document.querySelectorAll('.gallery-nav button');
    
    galleryNavButtons.forEach((btn, index) => {
        btn.addEventListener('click', function() {
            galleryNavButtons.forEach(b => b.classList.remove('active'));
            galleryImages.forEach(img => img.classList.remove('active'));
            
            this.classList.add('active');
            if (galleryImages[index]) {
                galleryImages[index].classList.add('active');
            }
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Search functionality
    const searchForm = document.querySelector('.search-box');
    if (searchForm) {
        const searchBtn = searchForm.querySelector('.btn-primary');
        if (searchBtn) {
            searchBtn.addEventListener('click', function(e) {
                e.preventDefault();
                // Redirect to properties page with search params
                window.location.href = 'properties.html';
            });
        }
    }

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('shadow');
            } else {
                navbar.classList.remove('shadow');
            }
        });
    }

    // WhatsApp floating button animation
    const whatsappBtn = document.querySelector('.btn-success.rounded-circle');
    if (whatsappBtn) {
        setInterval(() => {
            whatsappBtn.classList.add('pulse');
            setTimeout(() => {
                whatsappBtn.classList.remove('pulse');
            }, 500);
        }, 3000);
    }
});

// Helper function to format numbers in Arabic
function formatArabicNumber(num) {
    return num.toLocaleString('ar-EG');
}

// Helper function to format price
function formatPrice(price) {
    return formatArabicNumber(price) + ' ج.م';
}
