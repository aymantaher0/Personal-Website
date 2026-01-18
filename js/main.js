// ============================================
// Menu Toggle Functionality
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const menuClose = document.getElementById('menuClose');
    const menuOverlay = document.getElementById('menuOverlay');
    const overlayLinks = document.querySelectorAll('.overlay-link');

    // Open menu
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            menuOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    // Close menu
    if (menuClose) {
        menuClose.addEventListener('click', function() {
            menuOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // Close menu when clicking on a link
    overlayLinks.forEach(link => {
        link.addEventListener('click', function() {
            menuOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close menu on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && menuOverlay.classList.contains('active')) {
            menuOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});

// ============================================
// Testimonials Slider
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    const dotsContainer = document.getElementById('sliderDots');

    if (testimonialCards.length === 0) return;

    let currentSlide = 0;

    // Create dots
    testimonialCards.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.classList.add('slider-dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.slider-dot');

    function updateSlider() {
        testimonialCards.forEach((card, index) => {
            card.classList.remove('active');
            if (index === currentSlide) {
                card.classList.add('active');
            }
        });

        dots.forEach((dot, index) => {
            dot.classList.remove('active');
            if (index === currentSlide) {
                dot.classList.add('active');
            }
        });
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % testimonialCards.length;
        updateSlider();
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + testimonialCards.length) % testimonialCards.length;
        updateSlider();
    }

    function goToSlide(index) {
        currentSlide = index;
        updateSlider();
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', prevSlide);
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', nextSlide);
    }

    // Auto-play
    setInterval(nextSlide, 5000);
});

// ============================================
// Smooth Scroll for Anchor Links
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// ============================================
// Blog Tabs Functionality
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');

            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
});

// ============================================
// Contact Form Validation
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Clear previous errors
            const errorMessages = document.querySelectorAll('.error-message');
            const errorFields = document.querySelectorAll('.form-control.error');
            errorMessages.forEach(msg => msg.style.display = 'none');
            errorFields.forEach(field => field.classList.remove('error'));

            let isValid = true;

            // Name validation
            const nameInput = document.getElementById('name');
            if (nameInput && nameInput.value.trim() === '') {
                showError(nameInput, 'Name is required');
                isValid = false;
            }

            // Phone validation
            const phoneInput = document.getElementById('phone');
            if (phoneInput && phoneInput.value.trim() === '') {
                showError(phoneInput, 'Phone number is required');
                isValid = false;
            }

            // Email validation
            const emailInput = document.getElementById('email');
            if (emailInput) {
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (emailInput.value.trim() === '') {
                    showError(emailInput, 'Email is required');
                    isValid = false;
                } else if (!emailPattern.test(emailInput.value)) {
                    showError(emailInput, 'Please enter a valid email address');
                    isValid = false;
                }
            }

            // Service validation
            const serviceSelect = document.getElementById('service');
            if (serviceSelect && serviceSelect.value === '') {
                showError(serviceSelect, 'Please select a service');
                isValid = false;
            }

            // Message validation
            const messageInput = document.getElementById('message');
            if (messageInput && messageInput.value.trim() === '') {
                showError(messageInput, 'Message is required');
                isValid = false;
            }

            if (isValid) {
                // Form is valid, you can submit it here
                alert('Form submitted successfully! (This is a demo - no actual submission)');
                contactForm.reset();
            }
        });
    }

    function showError(input, message) {
        input.classList.add('error');
        const errorDiv = input.nextElementSibling;
        if (errorDiv && errorDiv.classList.contains('error-message')) {
            errorDiv.textContent = message;
            errorDiv.style.display = 'block';
        }
    }
});

// ============================================
// Podcast Player Functionality
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const playBtn = document.getElementById('playBtn');
    const progressBar = document.querySelector('.progress-fill');
    const currentTimeEl = document.getElementById('currentTime');
    const durationEl = document.getElementById('duration');
    const progressContainer = document.querySelector('.progress-bar');

    if (playBtn) {
        let isPlaying = false;
        let currentTime = 0;
        let duration = 180; // 3 minutes in seconds (demo)
        let interval;

        // Format time helper
        function formatTime(seconds) {
            const mins = Math.floor(seconds / 60);
            const secs = Math.floor(seconds % 60);
            return `${mins}:${secs.toString().padStart(2, '0')}`;
        }

        // Update display
        function updateDisplay() {
            if (currentTimeEl) currentTimeEl.textContent = formatTime(currentTime);
            if (durationEl) durationEl.textContent = formatTime(duration);
            if (progressBar) {
                const percentage = (currentTime / duration) * 100;
                progressBar.style.width = percentage + '%';
            }
        }

        // Initial display
        updateDisplay();

        // Play/Pause toggle
        playBtn.addEventListener('click', function() {
            isPlaying = !isPlaying;

            if (isPlaying) {
                playBtn.innerHTML = '<i class="bi bi-pause-fill"></i>';
                interval = setInterval(() => {
                    currentTime++;
                    if (currentTime >= duration) {
                        currentTime = 0;
                        isPlaying = false;
                        playBtn.innerHTML = '<i class="bi bi-play-fill"></i>';
                        clearInterval(interval);
                    }
                    updateDisplay();
                }, 1000);
            } else {
                playBtn.innerHTML = '<i class="bi bi-play-fill"></i>';
                clearInterval(interval);
            }
        });

        // Progress bar click
        if (progressContainer) {
            progressContainer.addEventListener('click', function(e) {
                const rect = progressContainer.getBoundingClientRect();
                const clickX = e.clientX - rect.left;
                const percentage = clickX / rect.width;
                currentTime = percentage * duration;
                updateDisplay();
            });
        }
    }
});

// ============================================
// Header Scroll Effect
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('.site-header');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
        } else {
            header.style.boxShadow = 'none';
        }

        lastScroll = currentScroll;
    });
});

// ============================================
// Animate on Scroll (Simple Implementation)
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements
    const animateElements = document.querySelectorAll('.metric-card, .case-study-card, .service-card, .blog-card, .course-card, .achievement-card');

    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});
