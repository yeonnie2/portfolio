// GSAP Animations and Interactions
gsap.registerPlugin(ScrollTrigger);

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initAnimations();
    initPortfolioFilter();
    initTestimonialSlider();
    initMobileMenu();
    initSmoothScrolling();
    initVideoPopup();
    initContactForm();
});

// GSAP Animations
function initAnimations() {
    // Hero section animations
    gsap.timeline()
        .from('.hero-image img', {
            duration: 1.2,
            scale: 0.8,
            opacity: 0,
            ease: 'power3.out'
        })
        .from('.zigzag-pattern', {
            duration: 0.8,
            x: -50,
            opacity: 0,
            ease: 'power2.out'
        }, '-=0.8')
        .from('.hero-subtitle', {
            duration: 0.8,
            y: 30,
            opacity: 0,
            ease: 'power2.out'
        }, '-=0.6')
        .from('.hero-line', {
            duration: 0.8,
            width: 0,
            ease: 'power2.out'
        }, '-=0.4')
        .from('.hero-title', {
            duration: 1,
            y: 50,
            opacity: 0,
            ease: 'power2.out'
        }, '-=0.6')
        .from('.video-popup', {
            duration: 0.8,
            y: 30,
            opacity: 0,
            ease: 'power2.out'
        }, '-=0.4');

    // Service items animation
    gsap.from('.service-item', {
        duration: 0.8,
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.services',
            start: 'top 80%'
        }
    });

    // About section animations
    gsap.from('.about-text', {
        duration: 1,
        x: -100,
        opacity: 0,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.about',
            start: 'top 80%'
        }
    });

    gsap.from('.about-images', {
        duration: 1,
        x: 100,
        opacity: 0,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.about',
            start: 'top 80%'
        }
    });

    // Awards timeline animation
    gsap.from('.award-item', {
        duration: 0.8,
        y: 50,
        opacity: 0,
        stagger: 0.3,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.awards',
            start: 'top 80%'
        }
    });

    // Portfolio items animation
    gsap.from('.portfolio-item', {
        duration: 0.8,
        scale: 0.8,
        opacity: 0,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.portfolio',
            start: 'top 80%'
        }
    });

    // Team members animation
    gsap.from('.team-member', {
        duration: 0.8,
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.team',
            start: 'top 80%'
        }
    });

    // Contact form animation
    gsap.from('.contact-form', {
        duration: 1,
        y: 50,
        opacity: 0,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.contact',
            start: 'top 80%'
        }
    });

    // Header scroll effect
    ScrollTrigger.create({
        trigger: 'body',
        start: 'top -100',
        onToggle: self => {
            const header = document.querySelector('.header');
            if (self.isActive) {
                gsap.to(header, {
                    duration: 0.3,
                    background: 'rgba(255, 255, 255, 0.98)',
                    backdropFilter: 'blur(20px)',
                    boxShadow: '0 2px 20px rgba(0,0,0,0.1)'
                });
            } else {
                gsap.to(header, {
                    duration: 0.3,
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)',
                    boxShadow: 'none'
                });
            }
        }
    });
}

// Portfolio Filter Functionality
function initPortfolioFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    gsap.to(item, {
                        duration: 0.5,
                        scale: 1,
                        opacity: 1,
                        display: 'block',
                        ease: 'power2.out'
                    });
                } else {
                    gsap.to(item, {
                        duration: 0.3,
                        scale: 0.8,
                        opacity: 0,
                        ease: 'power2.out',
                        onComplete: () => {
                            item.style.display = 'none';
                        }
                    });
                }
            });
        });
    });
}

// Testimonial Slider
function initTestimonialSlider() {
    const testimonials = [
        {
            text: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod incididunt labore et dolore magna aliqua.",
            name: "Thomas Rovert",
            location: "Australia, Melborn",
            image: "https://demothemesflat.co/bioxinkit/wp-content/uploads/elementor/thumbs/img_testimonial_Home-5BQJG4H-q3jlqknwoy2oqohe4g5mo58lnikut1xrkfq5uhthk0.jpg"
        },
        {
            text: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium totam rem aperiam.",
            name: "Sarah Johnson",
            location: "USA, New York",
            image: "https://demothemesflat.co/bioxinkit/wp-content/uploads/elementor/thumbs/img_testimonial_Home-5BQJG4H-q3jlqknwoy2oqohe4g5mo58lnikut1xrkfq5uhthk0.jpg"
        },
        {
            text: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque.",
            name: "Michael Chen",
            location: "Canada, Toronto",
            image: "https://demothemesflat.co/bioxinkit/wp-content/uploads/elementor/thumbs/img_testimonial_Home-5BQJG4H-q3jlqknwoy2oqohe4g5mo58lnikut1xrkfq5uhthk0.jpg"
        }
    ];

    let currentTestimonial = 0;
    const testimonialContent = document.querySelector('.testimonial-content h3');
    const authorName = document.querySelector('.author-info h4');
    const authorLocation = document.querySelector('.author-info p');
    const authorImage = document.querySelector('.testimonial-author img');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    function updateTestimonial() {
        const testimonial = testimonials[currentTestimonial];
        
        gsap.timeline()
            .to([testimonialContent, authorName, authorLocation], {
                duration: 0.3,
                opacity: 0,
                y: 20,
                ease: 'power2.out'
            })
            .call(() => {
                testimonialContent.textContent = testimonial.text;
                authorName.textContent = testimonial.name;
                authorLocation.textContent = testimonial.location;
                authorImage.src = testimonial.image;
            })
            .to([testimonialContent, authorName, authorLocation], {
                duration: 0.3,
                opacity: 1,
                y: 0,
                ease: 'power2.out'
            });
    }

    nextBtn.addEventListener('click', () => {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        updateTestimonial();
    });

    prevBtn.addEventListener('click', () => {
        currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
        updateTestimonial();
    });

    // Auto-play testimonials
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        updateTestimonial();
    }, 5000);
}

// Mobile Menu Toggle
function initMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
        
        // Animate hamburger lines
        const spans = navToggle.querySelectorAll('span');
        if (navToggle.classList.contains('active')) {
            gsap.to(spans[0], { rotation: 45, y: 6, duration: 0.3 });
            gsap.to(spans[1], { opacity: 0, duration: 0.3 });
            gsap.to(spans[2], { rotation: -45, y: -6, duration: 0.3 });
        } else {
            gsap.to(spans[0], { rotation: 0, y: 0, duration: 0.3 });
            gsap.to(spans[1], { opacity: 1, duration: 0.3 });
            gsap.to(spans[2], { rotation: 0, y: 0, duration: 0.3 });
        }
    });

    // Close menu when clicking on links
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            
            const spans = navToggle.querySelectorAll('span');
            gsap.to(spans[0], { rotation: 0, y: 0, duration: 0.3 });
            gsap.to(spans[1], { opacity: 1, duration: 0.3 });
            gsap.to(spans[2], { rotation: 0, y: 0, duration: 0.3 });
        });
    });
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                gsap.to(window, {
                    duration: 1,
                    scrollTo: {
                        y: targetSection,
                        offsetY: 80
                    },
                    ease: 'power2.inOut'
                });
            }
        });
    });
}

// Video Popup Functionality
function initVideoPopup() {
    const playBtn = document.querySelector('.play-btn');
    
    playBtn.addEventListener('click', () => {
        // Create video modal
        const modal = document.createElement('div');
        modal.className = 'video-modal';
        modal.innerHTML = `
            <div class="video-modal-content">
                <span class="close-modal">&times;</span>
                <iframe src="https://www.youtube.com/embed/1MTkZPys7mU?autoplay=1" frameborder="0" allowfullscreen></iframe>
            </div>
        `;
        
        // Add modal styles
        const style = document.createElement('style');
        style.textContent = `
            .video-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 2000;
            }
            .video-modal-content {
                position: relative;
                width: 90%;
                max-width: 800px;
                aspect-ratio: 16/9;
            }
            .video-modal iframe {
                width: 100%;
                height: 100%;
            }
            .close-modal {
                position: absolute;
                top: -40px;
                right: 0;
                color: white;
                font-size: 30px;
                cursor: pointer;
                z-index: 2001;
            }
        `;
        
        document.head.appendChild(style);
        document.body.appendChild(modal);
        
        // Animate modal in
        gsap.from(modal, {
            duration: 0.3,
            opacity: 0,
            ease: 'power2.out'
        });
        
        gsap.from('.video-modal-content', {
            duration: 0.5,
            scale: 0.8,
            ease: 'back.out(1.7)'
        });
        
        // Close modal functionality
        const closeModal = () => {
            gsap.to(modal, {
                duration: 0.3,
                opacity: 0,
                ease: 'power2.out',
                onComplete: () => {
                    document.body.removeChild(modal);
                    document.head.removeChild(style);
                }
            });
        };
        
        modal.querySelector('.close-modal').addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        
        // Close on escape key
        document.addEventListener('keydown', function escapeHandler(e) {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', escapeHandler);
            }
        });
    });
}

// Contact Form Handling
function initContactForm() {
    const form = document.querySelector('.contact-form');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Animate submit button
        const submitBtn = form.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        
        gsap.to(submitBtn, {
            duration: 0.3,
            scale: 0.95,
            ease: 'power2.out',
            onComplete: () => {
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                
                // Simulate form submission
                setTimeout(() => {
                    submitBtn.textContent = 'Message Sent!';
                    submitBtn.style.background = '#28a745';
                    
                    // Reset form
                    setTimeout(() => {
                        form.reset();
                        submitBtn.textContent = originalText;
                        submitBtn.style.background = '';
                        submitBtn.disabled = false;
                        gsap.to(submitBtn, {
                            duration: 0.3,
                            scale: 1,
                            ease: 'power2.out'
                        });
                    }, 2000);
                }, 1500);
            }
        });
    });
}

// Parallax effect for hero section
gsap.to('.hero-image img', {
    yPercent: 0,
    ease: 'none',
    scrollTrigger: {
        trigger: '.hero',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
    }
});

// Text reveal animations for section headers
gsap.utils.toArray('.section-header h2').forEach(heading => {
    gsap.from(heading, {
        duration: 1,
        y: 100,
        opacity: 0,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: heading,
            start: 'top 80%'
        }
    });
});

// Floating animation for social links
gsap.to('.social-links a', {
    y: -10,
    duration: 2,
    ease: 'power2.inOut',
    stagger: 0.1,
    repeat: -1,
    yoyo: true
});

// Loading animation
window.addEventListener('load', () => {
    gsap.from('body', {
        duration: 0.8,
        opacity: 0,
        ease: 'power2.out'
    });
});