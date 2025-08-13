// Main JavaScript file for Erzam Bayu Portfolio

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize Application
function initializeApp() {
    setupNavigation();
    setupMobileMenu();
    setupSmoothScrolling();
    setupContactForm();
    setupSkills();
    setupPortfolio();
    setupScrollAnimations();
    setupActiveNavigation();
    setupLazyLoading();
    setupPerformanceOptimizations();
    console.log('Portfolio app initialized');
}

// Navigation Setup
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu if open
                closeMobileMenu();
            }
        });
    });
}

// Mobile Menu Setup
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            const isExpanded = navMenu.classList.contains('active');
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
            
            // Update ARIA attributes
            hamburger.setAttribute('aria-expanded', !isExpanded);
            navMenu.setAttribute('aria-hidden', isExpanded);
        });
        
        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                closeMobileMenu();
            }
        });
        
        // Close menu with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                closeMobileMenu();
                hamburger.focus();
            }
        });
    }
}

// Close Mobile Menu
function closeMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.querySelector('.hamburger');
    
    if (navMenu && hamburger) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
        
        // Update ARIA attributes
        hamburger.setAttribute('aria-expanded', 'false');
        navMenu.setAttribute('aria-hidden', 'true');
    }
}

// Smooth Scrolling Setup
function setupSmoothScrolling() {
    const ctaButton = document.querySelector('.cta-button');
    
    if (ctaButton) {
        ctaButton.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
}

// Contact Form Setup
function setupContactForm() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission(this);
        });
        
        // Add real-time validation
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
        });
    }
}

// Handle Form Submission
function handleFormSubmission(form) {
    const formData = new FormData(form);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message')
    };
    
    // Validate all fields
    if (validateForm(form)) {
        // Simulate form submission (replace with actual submission logic)
        showFormFeedback('success', 'Message sent successfully!');
        form.reset();
    } else {
        showFormFeedback('error', 'Please fill in all required fields correctly.');
    }
}

// Validate Form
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

// Validate Individual Field
function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Remove existing error styling
    field.classList.remove('error');
    const errorElement = document.getElementById(field.name + '-error');
    
    // Check if required field is empty
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = `${field.labels[0].textContent.replace('*', '').trim()} is required`;
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    }
    
    // Add error styling and message if invalid
    if (!isValid) {
        field.classList.add('error');
        field.setAttribute('aria-invalid', 'true');
        if (errorElement) {
            errorElement.textContent = errorMessage;
            errorElement.classList.add('show');
        }
    } else {
        field.setAttribute('aria-invalid', 'false');
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.classList.remove('show');
        }
    }
    
    return isValid;
}

// Show Form Feedback
function showFormFeedback(type, message) {
    // Remove existing feedback
    const existingFeedback = document.querySelector('.form-feedback');
    if (existingFeedback) {
        existingFeedback.remove();
    }
    
    // Create feedback element
    const feedback = document.createElement('div');
    feedback.className = `form-feedback ${type}`;
    feedback.textContent = message;
    
    // Insert feedback after form
    const form = document.querySelector('.contact-form');
    form.parentNode.insertBefore(feedback, form.nextSibling);
    
    // Remove feedback after 5 seconds
    setTimeout(() => {
        if (feedback.parentNode) {
            feedback.remove();
        }
    }, 5000);
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Skills Setup
function setupSkills() {
    const skillsData = [
        {
            category: 'Technical Skills',
            skills: [
                { name: 'Network Installation', level: 90 },
                { name: 'Network Troubleshooting', level: 92 },
                { name: 'Router/Switch/Firewall Config', level: 88 },
                { name: 'Network Maintenance', level: 85 },
                { name: 'Server Maintenance', level: 80 },
                { name: 'Database Backup', level: 75 }
            ]
        },
        {
            category: 'Operating Systems',
            skills: [
                { name: 'Windows', level: 95 },
                { name: 'Linux', level: 82 },
                { name: 'macOS', level: 78 },
                { name: 'Server Administration', level: 80 },
                { name: 'System Configuration', level: 85 },
                { name: 'IT Support', level: 90 }
            ]
        },
        {
            category: 'Non-Technical Skills',
            skills: [
                { name: 'Problem Solving', level: 95 },
                { name: 'Leadership', level: 88 },
                { name: 'Decision Making', level: 85 },
                { name: 'Effective Communication', level: 92 },
                { name: 'Customer Service', level: 90 },
                { name: 'Teamwork', level: 88 }
            ]
        },
        {
            category: 'Professional Skills',
            skills: [
                { name: 'Self-Learning', level: 90 },
                { name: 'Working Under Pressure', level: 85 },
                { name: 'Promotion & Marketing', level: 88 },
                { name: 'Data Analysis', level: 80 },
                { name: 'Time Management', level: 87 },
                { name: 'Rapid Adaptation', level: 85 }
            ]
        }
    ];

    const skillsGrid = document.querySelector('.skills-grid');
    if (skillsGrid) {
        skillsGrid.innerHTML = '';
        
        skillsData.forEach(category => {
            const skillCard = createSkillCard(category);
            skillsGrid.appendChild(skillCard);
        });

        // Animate skill bars when they come into view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateSkillBars(entry.target);
                }
            });
        }, { threshold: 0.5 });

        document.querySelectorAll('.skill-card').forEach(card => {
            observer.observe(card);
        });
    }
}

function createSkillCard(category) {
    const card = document.createElement('div');
    card.className = 'skill-card';
    
    const title = document.createElement('h3');
    title.textContent = category.category;
    card.appendChild(title);
    
    category.skills.forEach(skill => {
        const skillLevel = document.createElement('div');
        skillLevel.className = 'skill-level';
        
        skillLevel.innerHTML = `
            <span class="skill-name">${skill.name}</span>
            <div class="skill-bar">
                <div class="skill-progress" data-level="${skill.level}" style="width: 0%"></div>
            </div>
            <span class="skill-percentage">${skill.level}%</span>
        `;
        
        card.appendChild(skillLevel);
    });
    
    return card;
}

function animateSkillBars(card) {
    const progressBars = card.querySelectorAll('.skill-progress');
    progressBars.forEach((bar, index) => {
        setTimeout(() => {
            const level = bar.getAttribute('data-level');
            bar.style.width = level + '%';
        }, index * 200);
    });
}

// Portfolio Setup
function setupPortfolio() {
    const projectsData = [
        {
            id: 1,
            title: 'Corporate Network Infrastructure Setup',
            description: 'Comprehensive network infrastructure design and implementation for corporate clients, including router, switch, and firewall configuration with optimal performance monitoring.',
            image: './assets/images/project1.jpg',
            tech: ['Cisco Router', 'Layer 3 Switch', 'Firewall', 'Network Monitoring', 'VLAN'],
            category: 'network',
            liveUrl: 'https://github.com/Erzambayu',
            githubUrl: 'https://github.com/Erzambayu'
        },
        {
            id: 2,
            title: 'Server Administration & Maintenance',
            description: 'Complete server management solution including Windows/Linux server setup, maintenance, database backup systems, and performance optimization.',
            image: './assets/images/project2.jpg',
            tech: ['Windows Server', 'Linux', 'Database Backup', 'Performance Monitoring'],
            category: 'infrastructure',
            liveUrl: 'https://github.com/Erzambayu',
            githubUrl: 'https://github.com/Erzambayu'
        },
        {
            id: 3,
            title: 'IT Support Help Desk System',
            description: 'Implemented comprehensive IT support system for efficient troubleshooting, ticket management, and customer service delivery across multiple corporate environments.',
            image: './assets/images/project3.jpg',
            tech: ['Ticketing System', 'Remote Support', 'Hardware Diagnostics', 'Customer Service'],
            category: 'support',
            liveUrl: 'https://github.com/Erzambayu',
            githubUrl: 'https://github.com/Erzambayu'
        },
        {
            id: 4,
            title: 'Network Security Implementation',
            description: 'Advanced network security configuration including firewall rules, access control, network segmentation, and security monitoring for enterprise clients.',
            image: './assets/images/project4.jpg',
            tech: ['Firewall Configuration', 'Access Control', 'VPN Setup', 'Security Monitoring'],
            category: 'network',
            liveUrl: 'https://github.com/Erzambayu',
            githubUrl: 'https://github.com/Erzambayu'
        },
        {
            id: 5,
            title: 'Game Promotion Campaign Management',
            description: 'Strategic game promotion initiatives with team leadership, customer engagement analytics, and performance tracking for digital entertainment products.',
            image: './assets/images/project5.jpg',
            tech: ['Team Leadership', 'Customer Analytics', 'Marketing Strategy', 'Performance Tracking'],
            category: 'marketing',
            liveUrl: 'https://github.com/Erzambayu',
            githubUrl: 'https://github.com/Erzambayu'
        },
        {
            id: 6,
            title: 'Network Troubleshooting Toolkit',
            description: 'Developed systematic network troubleshooting procedures and diagnostic tools for rapid issue identification and resolution in corporate environments.',
            image: './assets/images/project6.jpg',
            tech: ['Network Diagnostics', 'Troubleshooting Tools', 'Performance Analysis', 'Documentation'],
            category: 'network',
            liveUrl: 'https://github.com/Erzambayu',
            githubUrl: 'https://github.com/Erzambayu'
        }
    ];

    const projectsGrid = document.querySelector('.projects-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');

    if (projectsGrid) {
        // Initial render
        renderProjects(projectsData);

        // Setup filter functionality
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Animate filtering
                filterProjects(filter);
            });
        });
    }

    function renderProjects(projects) {
        projectsGrid.innerHTML = '';
        
        projects.forEach((project, index) => {
            const projectCard = createProjectCard(project);
            projectCard.style.animationDelay = `${index * 0.1}s`;
            projectsGrid.appendChild(projectCard);
        });
    }

    function filterProjects(filter) {
        const allCards = document.querySelectorAll('.project-card');
        
        // Add filtering class to all cards
        allCards.forEach(card => {
            card.classList.add('filtering');
        });
        
        setTimeout(() => {
            const filteredProjects = filter === 'all' 
                ? projectsData 
                : projectsData.filter(project => project.category === filter);
            
            renderProjects(filteredProjects);
            
            // Remove filtering class and add show class
            setTimeout(() => {
                document.querySelectorAll('.project-card').forEach(card => {
                    card.classList.remove('filtering');
                    card.classList.add('show');
                });
            }, 50);
        }, 300);
    }

    function createProjectCard(project) {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.setAttribute('data-category', project.category);
        
        card.innerHTML = `
            <div class="project-image">
                <img src="${project.image}" alt="${project.title}" onerror="this.style.display='none'; this.parentElement.innerHTML='${project.title}'">
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tech">
                    ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
                <div class="project-links">
                    <button class="project-link" onclick="openProjectModal(${project.id})">View Details</button>
                    <a href="${project.liveUrl}" target="_blank" class="project-link">Live Demo</a>
                    ${project.githubUrl ? `<a href="${project.githubUrl}" target="_blank" class="project-link secondary">GitHub</a>` : ''}
                </div>
            </div>
        `;
        
        return card;
    }

    // Make projects data globally accessible for modal
    window.projectsData = projectsData;
}

// Project Modal Functions
function openProjectModal(projectId) {
    const project = window.projectsData.find(p => p.id === projectId);
    if (!project) return;

    const modal = createModal(project);
    document.body.appendChild(modal);
    
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
}

function createModal(project) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = 'project-modal';
    
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2 class="modal-title">${project.title}</h2>
                <button class="modal-close" onclick="closeProjectModal()">&times;</button>
            </div>
            <div class="modal-body">
                <img src="${project.image}" alt="${project.title}" class="modal-image" onerror="this.style.display='none'">
                <p class="project-description">${project.description}</p>
                <div class="project-tech">
                    ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
                <div class="project-links" style="margin-top: var(--spacing-lg);">
                    <a href="${project.liveUrl}" target="_blank" class="project-link">Live Demo</a>
                    ${project.githubUrl ? `<a href="${project.githubUrl}" target="_blank" class="project-link secondary">GitHub</a>` : ''}
                </div>
            </div>
        </div>
    `;
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeProjectModal();
        }
    });
    
    return modal;
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeProjectModal();
    }
});

// Scroll Animations Setup
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe sections for scroll animations
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Active Navigation Setup
function setupActiveNavigation() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    const sections = document.querySelectorAll('section');

    const observerOptions = {
        threshold: 0.3,
        rootMargin: '-80px 0px -50% 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                
                // Remove active class from all nav links
                navLinks.forEach(link => link.classList.remove('active'));
                
                // Add active class to current section's nav link
                const activeLink = document.querySelector(`.nav-menu a[href="#${sectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });
}

// Lazy Loading Setup
function setupLazyLoading() {
    // Lazy load images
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

    images.forEach(img => {
        imageObserver.observe(img);
    });

    // Lazy load sections
    const sections = document.querySelectorAll('section');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('loaded');
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });
}

// Performance Optimizations
function setupPerformanceOptimizations() {
    // Preload critical resources
    preloadCriticalResources();
    
    // Optimize scroll performance
    optimizeScrollPerformance();
    
    // Defer non-critical JavaScript
    deferNonCriticalJS();
}

function preloadCriticalResources() {
    // Preload critical CSS
    const criticalCSS = document.createElement('link');
    criticalCSS.rel = 'preload';
    criticalCSS.as = 'style';
    criticalCSS.href = './css/main.css';
    document.head.appendChild(criticalCSS);

    // Preload hero image if it exists
    const heroImage = document.querySelector('.hero img');
    if (heroImage) {
        const preloadLink = document.createElement('link');
        preloadLink.rel = 'preload';
        preloadLink.as = 'image';
        preloadLink.href = heroImage.src;
        document.head.appendChild(preloadLink);
    }
}

function optimizeScrollPerformance() {
    let ticking = false;

    function updateScrollPosition() {
        // Update scroll-dependent elements
        const scrollY = window.pageYOffset;
        
        // Parallax effect for hero background elements
        const heroElements = document.querySelectorAll('.hero::before, .hero::after');
        heroElements.forEach(element => {
            if (element) {
                element.style.transform = `translateY(${scrollY * 0.5}px)`;
            }
        });

        ticking = false;
    }

    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateScrollPosition);
            ticking = true;
        }
    }

    window.addEventListener('scroll', requestTick, { passive: true });
}

function deferNonCriticalJS() {
    // Defer analytics or other non-critical scripts
    setTimeout(() => {
        // Load analytics or other non-critical scripts here
        console.log('Non-critical scripts loaded');
    }, 2000);
}

// Image optimization utilities
function optimizeImages() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        // Add loading="lazy" for native lazy loading
        if (!img.hasAttribute('loading')) {
            img.setAttribute('loading', 'lazy');
        }
        
        // Add error handling
        img.addEventListener('error', function() {
            this.style.display = 'none';
            
            // Check if parentNode exists before creating placeholder
            if (this.parentNode) {
                // Create placeholder
                const placeholder = document.createElement('div');
                placeholder.className = 'image-placeholder';
                placeholder.textContent = 'Image not available';
                placeholder.style.cssText = `
                    width: 100%;
                    height: 200px;
                    background-color: var(--color-accent-2);
                    border: var(--border-thick) solid var(--color-primary);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: var(--font-weight-bold);
                    color: var(--color-primary);
                `;
                
                this.parentNode.insertBefore(placeholder, this);
            }
        });
    });
}

// Critical CSS inlining (would be done at build time)
function inlineCriticalCSS() {
    // This would typically be done by a build tool
    // For now, we'll just ensure critical styles are loaded first
    const criticalStyles = `
        /* Critical above-the-fold styles */
        body { margin: 0; font-family: var(--font-primary); }
        header { position: fixed; top: 0; width: 100%; z-index: 1000; }
        .hero { min-height: 100vh; display: flex; align-items: center; justify-content: center; }
    `;
    
    const style = document.createElement('style');
    style.textContent = criticalStyles;
    document.head.insertBefore(style, document.head.firstChild);
}

// Initialize performance optimizations on load
document.addEventListener('DOMContentLoaded', function() {
    optimizeImages();
    inlineCriticalCSS();
});

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        validateField,
        validateForm,
        handleFormSubmission,
        setupSkills
    };
}