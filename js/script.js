// ============================================
// Advanced Portfolio - JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    
    // ============================================
    // Preloader
    // ============================================
    const preloader = document.querySelector('.preloader');
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 1500);
    });
    
    // Fallback in case load event doesn't fire
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 3000);

    // ============================================
    // Custom Cursor
    // ============================================
    const cursor = document.querySelector('.cursor');
    const cursor2 = document.querySelector('.cursor2');
    
    // Only enable custom cursor on non-touch devices
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (!isTouchDevice && cursor && cursor2) {
        let mouseX = 0;
        let mouseY = 0;
        let cursorX = 0;
        let cursorY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
        
        // Smooth cursor movement
        function animateCursor() {
            cursorX += (mouseX - cursorX) * 0.2;
            cursorY += (mouseY - cursorY) * 0.2;
            
            cursor.style.left = cursorX - 5 + 'px';
            cursor.style.top = cursorY - 5 + 'px';
            
            cursor2.style.left = cursorX - 15 + 'px';
            cursor2.style.top = cursorY - 15 + 'px';
            
            requestAnimationFrame(animateCursor);
        }
        
        animateCursor();
        
        // Cursor hover effects
        const hoverElements = document.querySelectorAll('a, button, .skill-card, .project-card, input, textarea');
        
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hover');
                cursor2.classList.add('hover');
            });
            
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hover');
                cursor2.classList.remove('hover');
            });
        });
    }

    // ============================================
    // Mobile Navigation Toggle
    // ============================================
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links li a');
    
    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            navLinks.classList.toggle('active');
            
            // Update aria-expanded
            const isExpanded = mobileMenu.getAttribute('aria-expanded') === 'true';
            mobileMenu.setAttribute('aria-expanded', !isExpanded);
        });
        
        // Close menu when clicking a link
        navLinksItems.forEach(item => {
            item.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                navLinks.classList.remove('active');
                mobileMenu.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // ============================================
    // Header Scroll Effect
    // ============================================
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (header) {
            if (window.scrollY > 50) {
                header.style.background = 'rgba(10, 25, 47, 0.95)';
                header.style.boxShadow = '0 10px 30px -10px rgba(2, 12, 27, 0.8)';
            } else {
                header.style.background = 'rgba(10, 25, 47, 0.85)';
                header.style.boxShadow = '0 10px 30px -10px rgba(2, 12, 27, 0.7)';
            }
        }
    });

    // ============================================
    // Smooth Scroll with Offset
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = 80;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // Back to Top Button
    // ============================================
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (backToTop) {
            if (window.scrollY > 300) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }
    });
    
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ============================================
    // Scroll Reveal Animation
    // ============================================
    const revealElements = document.querySelectorAll('.reveal, .reveal-delay-1, .reveal-delay-2, .reveal-delay-3, .reveal-delay-4');
    
    function checkReveal() {
        const triggerBottom = window.innerHeight * 0.85;
        
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            
            if (elementTop < triggerBottom) {
                el.classList.add('active');
            }
        });
    }
    
    // Initial check
    checkReveal();
    
    // Check on scroll
    window.addEventListener('scroll', checkReveal);

    // ============================================
    // Skill Progress Bars
    // ============================================
    const skillCards = document.querySelectorAll('.skill-card');
    const progressBars = document.querySelectorAll('.progress-bar');
    let skillsAnimated = false;
    
    function animateSkillBars() {
        if (skillsAnimated) return;
        
        const skillsSection = document.getElementById('skills');
        if (!skillsSection) return;
        
        const sectionTop = skillsSection.getBoundingClientRect().top;
        const triggerBottom = window.innerHeight * 0.85;
        
        if (sectionTop < triggerBottom) {
            skillsAnimated = true;
            
            progressBars.forEach(bar => {
                const progress = bar.getAttribute('data-progress');
                bar.style.width = progress + '%';
                
                // Set CSS variable for reduced motion
                bar.style.setProperty('--progress', progress + '%');
            });
        }
    }
    
    window.addEventListener('scroll', animateSkillBars);
    // Also trigger on page load in case section is already visible
    setTimeout(animateSkillBars, 100);

    // ============================================
    // Contact Form Validation
    // ============================================
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');
            
            // Reset errors
            document.getElementById('nameError').textContent = '';
            document.getElementById('emailError').textContent = '';
            document.getElementById('messageError').textContent = '';
            
            let isValid = true;
            
            // Name validation
            if (name && name.value.trim().length < 2) {
                document.getElementById('nameError').textContent = 'Name must be at least 2 characters';
                isValid = false;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email && !emailRegex.test(email.value)) {
                document.getElementById('emailError').textContent = 'Please enter a valid email';
                isValid = false;
            }
            
            // Message validation
            if (message && message.value.trim().length < 10) {
                document.getElementById('messageError').textContent = 'Message must be at least 10 characters';
                isValid = false;
            }
            
            if (isValid) {
                // Simulate form submission
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                if (submitBtn) {
                    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                }
                
                setTimeout(() => {
                    // Show success message
                    if (formSuccess) {
                        formSuccess.classList.add('show');
                        formSuccess.setAttribute('aria-hidden', 'false');
                    }
                    
                    // Reset form
                    contactForm.reset();
                    submitBtn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
                    
                    // Hide success message after 5 seconds
                    setTimeout(() => {
                        if (formSuccess) {
                            formSuccess.classList.remove('show');
                            formSuccess.setAttribute('aria-hidden', 'true');
                        }
                    }, 5000);
                }, 1500);
            }
        });
        
        // Real-time validation feedback
        const formInputs = document.querySelectorAll('#contactForm input, #contactForm textarea');
        
        formInputs.forEach(input => {
            input.addEventListener('blur', function() {
                const errorSpan = document.getElementById(this.id + 'Error');
                
                if (this.validity.valid && this.value.trim() !== '') {
                    this.style.borderColor = '#64ffda';
                } else if (this.value.trim() === '') {
                    this.style.borderColor = 'transparent';
                }
            });
            
            input.addEventListener('input', function() {
                const errorSpan = document.getElementById(this.id + 'Error');
                if (errorSpan && errorSpan.textContent) {
                    errorSpan.textContent = '';
                }
            });
        });
    }

    // ============================================
    // Parallax Effect for Background Shapes
    // ============================================
    const bgShapes = document.querySelectorAll('.bg-shape');
    
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (!prefersReducedMotion && bgShapes.length > 0) {
        window.addEventListener('scroll', () => {
            const scrollY = window.pageYOffset;
            
            bgShapes.forEach((shape, index) => {
                const speed = 0.1 + (index * 0.05);
                shape.style.transform = `translateY(${scrollY * speed}px)`;
            });
        });
    }

    // ============================================
    // Project Card Tilt Effect (3D)
    // ============================================
    const projectCards = document.querySelectorAll('.project-card');
    
    if (!prefersReducedMotion && projectCards.length > 0) {
        projectCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(-10px)';
            });
        });
    }

    // ============================================
    // Typewriter Effect for Hero Section
    // ============================================
    if (!prefersReducedMotion) {
        const heroSubheading = document.querySelector('.sub-heading');
        
        if (heroSubheading) {
            const originalText = heroSubheading.textContent;
            heroSubheading.textContent = '';
            
            let typeIndex = 0;
            
            function typeWriter() {
                if (typeIndex < originalText.length) {
                    heroSubheading.textContent += originalText.charAt(typeIndex);
                    typeIndex++;
                    setTimeout(typeWriter, 80);
                }
            }
            
            // Start typing after the first reveal animation
            setTimeout(typeWriter, 800);
        }
    }

    // ============================================
    // Intersection Observer for Performance
    // ============================================
    // Use Intersection Observer for scroll-based animations (more performant)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    // Resume Preview Toggle
    const previewToggle = document.getElementById('previewToggle');
    const resumeViewer = document.getElementById('resumeViewer');
    const closePreview = document.getElementById('closePreview');

    if (previewToggle && resumeViewer) {
        previewToggle.addEventListener('click', () => {
            const isExpanded = previewToggle.getAttribute('aria-expanded') === 'true';
            previewToggle.setAttribute('aria-expanded', !isExpanded);
            resumeViewer.hidden = isExpanded;
            
            if (!isExpanded) {
                previewToggle.innerHTML = '<i class="fas fa-eye-slash"></i> Hide Preview';
                resumeViewer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            } else {
                previewToggle.innerHTML = '<i class="fas fa-eye"></i> Preview Resume';
            }
        });
    }

    if (closePreview) {
        closePreview.addEventListener('click', () => {
            resumeViewer.hidden = true;
            previewToggle.setAttribute('aria-expanded', 'false');
            previewToggle.innerHTML = '<i class="fas fa-eye"></i> Preview Resume';
        });
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);
    
    revealElements.forEach(el => {
        observer.observe(el);
    });

    console.log('Portfolio loaded successfully! 🚀');
});

