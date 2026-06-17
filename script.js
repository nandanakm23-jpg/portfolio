document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Initialize Theme Selector
    initTheme();

    // Initialize Navigation Logic
    initNavigation();

    // Initialize Interactive Filters
    initFilters();

    // Initialize Scroll Animations
    initScrollAnimations();

    // Initialize Contact Form
    initContactForm();

    // Initialize Miscellaneous Features
    initMisc();
});

/* ==========================================================================
   THEME TOGGLER (DARK / LIGHT MODE)
   ========================================================================== */
function initTheme() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'light') {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
    } else if (savedTheme === 'dark') {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
    } else {
        // Default to dark theme if not saved, otherwise follow system preference
        if (!systemPrefersDark) {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
        }
    }

    // Listen for theme toggle click
    themeToggleBtn.addEventListener('click', () => {
        if (body.classList.contains('dark-theme')) {
            body.classList.replace('dark-theme', 'light-theme');
            localStorage.setItem('theme', 'light');
        } else {
            body.classList.replace('light-theme', 'dark-theme');
            localStorage.setItem('theme', 'dark');
        }
        
        // Re-create icons to adjust color if SVGs need re-render
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    });
}

/* ==========================================================================
   NAVIGATION & MOBILE DRAWER MENU
   ========================================================================== */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinksContainer = document.getElementById('nav-links');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id], main > section[id]');

    // Scroll effect on Navbar (shrink height)
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    mobileToggle.addEventListener('click', () => {
        const isOpen = navLinksContainer.classList.toggle('active');
        mobileToggle.classList.toggle('active');
        mobileToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close mobile menu when nav link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinksContainer.classList.remove('active');
            mobileToggle.classList.remove('active');
            mobileToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navbar.contains(e.target) && navLinksContainer.classList.contains('active')) {
            navLinksContainer.classList.remove('active');
            mobileToggle.classList.remove('active');
            mobileToggle.setAttribute('aria-expanded', 'false');
        }
    });

    // High performance Scroll Spy using IntersectionObserver
    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px', // Trigger when section occupies the active middle portion
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    const href = link.getAttribute('href').substring(1);
                    if (href === activeId) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => sectionObserver.observe(section));
}

/* ==========================================================================
   INTERACTIVE FILTERS (SKILLS & PROJECTS)
   ========================================================================== */
function initFilters() {
    // 1. Skill Categories Filter
    const skillTabs = document.querySelectorAll('.skills-tab');
    const skillCards = document.querySelectorAll('.skill-card');

    skillTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            skillTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filter = tab.dataset.filter;

            skillCards.forEach(card => {
                const categories = card.dataset.category.split(' ');
                if (filter === 'all' || categories.includes(filter)) {
                    card.style.display = 'flex';
                    // Trigger reflow for transition
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300); // match transition duration
                }
            });
        });
    });

    // 2. Project Categories Filter
    const projectTabs = document.querySelectorAll('.projects-tab');
    const projectCards = document.querySelectorAll('.project-card');

    projectTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            projectTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filter = tab.dataset.filter;

            projectCards.forEach(card => {
                const category = card.dataset.category;
                if (filter === 'all' || category === filter) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

/* ==========================================================================
   SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
   ========================================================================== */
function initScrollAnimations() {
    // Dynamically apply animation classes to sections and cards on load
    const animateTargets = document.querySelectorAll('.timeline-item, .skill-card, .project-card, .cert-card, .achievement-card, .about-text, .stats-glass, .contact-info, .contact-form-container');
    
    animateTargets.forEach(el => {
        el.classList.add('reveal-item');
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target); // Animates once
            }
        });
    }, {
        root: null,
        rootMargin: '0px 0px -10% 0px', // Animates slightly before element is fully visible
        threshold: 0.05
    });

    animateTargets.forEach(target => revealObserver.observe(target));
}

/* ==========================================================================
   CONTACT FORM SUBMISSION HANDLER
   ========================================================================== */
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');
    const closeFeedbackBtn = document.getElementById('feedback-close-btn');
    const submitBtn = document.getElementById('form-submit-btn');

    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // UI Feedback - Submit state
        const originalBtnHTML = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending... <i data-lucide="loader" class="spin-animation"></i>';
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }

        // Simulate network API submission
        setTimeout(() => {
            // Success response
            formFeedback.classList.add('active');
            contactForm.reset();

            // Revert submit button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHTML;
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        }, 1200); // simulate delay
    });

    // Close success overlay
    closeFeedbackBtn.addEventListener('click', () => {
        formFeedback.classList.remove('active');
    });
}

/* ==========================================================================
   MISCELLANEOUS (PRINT RESUME, BACK TO TOP)
   ========================================================================== */
function initMisc() {
    // 1. Back to top button visibility toggle
    const backToTopBtn = document.getElementById('back-to-top-btn');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 600) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 2. Print Resume Event Trigger
    const printBtn = document.getElementById('print-resume-btn');
    if (printBtn) {
        printBtn.addEventListener('click', () => {
            window.print();
        });
    }
}
