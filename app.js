// Theme Toggle
const themeToggle = document.querySelector('.theme-toggle');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

// Initialize theme
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    } else if (prefersDarkScheme.matches) {
        document.documentElement.setAttribute('data-theme', 'dark');
        updateThemeIcon('dark');
    }
}

// Update theme icon
function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.className = 'fas fa-moon';
    } else {
        icon.className = 'fas fa-sun';
    }
}

// Toggle theme
themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    
    // Add animation class
    themeToggle.classList.add('theme-toggle-spin');
    setTimeout(() => {
        themeToggle.classList.remove('theme-toggle-spin');
    }, 500);
});

// Initialize theme on page load
document.addEventListener('DOMContentLoaded', initializeTheme);

// Listen for system theme changes
prefersDarkScheme.addEventListener('change', (e) => {
    const newTheme = e.matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

// Mobile Menu Toggle
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const links = document.querySelectorAll('.nav-links a');
const body = document.body;

// Handle mobile menu toggle
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
    body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu when clicking on a link
links.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
        body.style.overflow = '';
    });
});

// Handle navbar scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add/remove scrolled class for background change
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('active') && 
        !navLinks.contains(e.target) && 
        !hamburger.contains(e.target)) {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
        body.style.overflow = '';
    }
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const headerOffset = 100;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Form Submission and Success Animation
const contactForm = document.getElementById('contactForm');
const formSuccessMessage = document.querySelector('.form-success-message');
const closeSuccessBtn = document.querySelector('.close-success');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const formDataObj = {};
        formData.forEach((value, key) => {
            formDataObj[key] = value;
        });
        
        // Show loading state on button
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
        submitBtn.disabled = true;
        
        try {
            // Send data to API
            const response = await fetch('/api/contact.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formDataObj)
            });

            const result = await response.json();

            if (response.ok) {
                // Show success message
                formSuccessMessage.classList.add('active');
                // Reset form
                contactForm.reset();
            } else {
                // Show error message
                alert(result.message || 'Une erreur est survenue. Veuillez réessayer.');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Une erreur est survenue. Veuillez réessayer.');
        } finally {
            // Reset button
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
        }
    });
}

if (closeSuccessBtn) {
    closeSuccessBtn.addEventListener('click', () => {
        formSuccessMessage.classList.remove('active');
    });
}

// Add loading spinner styles
const spinnerStyle = document.createElement('style');
spinnerStyle.textContent = `
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    .fa-spin {
        animation: spin 1s linear infinite;
    }
`;
document.head.appendChild(spinnerStyle);

// Particle Effect for Hero Section
function createParticles() {
    const particlesContainer = document.querySelector('.particles');
    if (!particlesContainer) return;

    const numberOfParticles = 50;

    for (let i = 0; i < numberOfParticles; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random positioning
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Random size
        const size = Math.random() * 3 + 1;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Random animation duration
        particle.style.animationDuration = Math.random() * 20 + 10 + 's';
        
        // Random delay
        particle.style.animationDelay = Math.random() * 5 + 's';
        
        particlesContainer.appendChild(particle);
    }
}

// Initialize particles
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    
    // Smooth reveal of hero content
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.opacity = '0';
        
        setTimeout(() => {
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 100);
    }
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    
    if (hero && heroContent && scrolled < window.innerHeight) {
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
        heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Scroll Reveal Animation
function revealOnScroll() {
    const reveals = document.querySelectorAll('.founder-info, .designer-info, .offer-card');
    
    reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('active');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);

// Add animation classes to CSS
const style = document.createElement('style');
style.textContent = `
    .founder-info, .designer-info, .offer-card {
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.6s ease;
    }
    
    .founder-info.active, .designer-info.active, .offer-card.active {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// Portfolio Filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');
let visibleItems = 6; // Number of items to show initially

// Hide items beyond the initial visible count
portfolioItems.forEach((item, index) => {
    if (index >= visibleItems) {
        item.style.display = 'none';
    }
});

// Filter functionality
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        portfolioItems.forEach((item, index) => {
            const itemCategory = item.getAttribute('data-category');
            
            // Reset display style
            item.style.display = 'none';
            
            // Show items based on filter and visibility limit
            if (filterValue === 'all' || filterValue === itemCategory) {
                if (index < visibleItems) {
                    item.style.display = 'block';
                    // Add animation
                    item.style.animation = 'none';
                    item.offsetHeight; // Trigger reflow
                    item.style.animation = 'fadeInUp 0.6s ease forwards';
                }
            }
        });
    });
});

// Load More functionality
const loadMoreBtn = document.querySelector('.load-more-btn');
if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
        const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
        let itemsToShow = 0;
        
        portfolioItems.forEach((item, index) => {
            const itemCategory = item.getAttribute('data-category');
            
            if (activeFilter === 'all' || activeFilter === itemCategory) {
                if (index >= visibleItems && itemsToShow < 3) { // Show 3 more items
                    item.style.display = 'block';
                    item.style.animation = 'fadeInUp 0.6s ease forwards';
                    itemsToShow++;
                }
            }
        });
        
        visibleItems += 3;
        
        // Hide load more button if all items are visible
        const totalItems = activeFilter === 'all' ? 
            portfolioItems.length : 
            document.querySelectorAll(`.portfolio-item[data-category="${activeFilter}"]`).length;
            
        if (visibleItems >= totalItems) {
            loadMoreBtn.style.display = 'none';
        }
    });
}

// Portfolio Item Hover Effect
portfolioItems.forEach(item => {
    const overlay = item.querySelector('.portfolio-overlay');
    
    item.addEventListener('mouseenter', () => {
        overlay.style.transform = 'translateY(0)';
    });
    
    item.addEventListener('mouseleave', () => {
        overlay.style.transform = 'translateY(100%)';
    });
});

// Designer Portfolio Filtering
const designerFilterButtons = document.querySelectorAll('.designer-portfolio .filter-btn');
const designerPortfolioItems = document.querySelectorAll('.designer-portfolio .portfolio-item');

designerFilterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        designerFilterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        designerPortfolioItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, 100);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Add animation to designer portfolio items on scroll
const designerPortfolioObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

designerPortfolioItems.forEach(item => {
    designerPortfolioObserver.observe(item);
});

// Scroll Button Functionality
document.addEventListener('DOMContentLoaded', function() {
    const scrollBtn = document.querySelector('.scroll-btn');
    let isScrollingDown = false;

    // Show/hide scroll button and update direction
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;

        // Show/hide button based on scroll position
        if (currentScroll > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }

        // Update button direction based on scroll position
        if (currentScroll + windowHeight >= documentHeight - 100) {
            scrollBtn.classList.add('scroll-down');
            isScrollingDown = false;
        } else {
            scrollBtn.classList.remove('scroll-down');
            isScrollingDown = true;
        }
    });

    // Handle button click
    scrollBtn.addEventListener('click', function() {
        if (isScrollingDown) {
            // Scroll to bottom
            window.scrollTo({
                top: document.documentElement.scrollHeight,
                behavior: 'smooth'
            });
        } else {
            // Scroll to top
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    });
});

// Music Player Functionality
document.addEventListener('DOMContentLoaded', function() {
    const audio = document.getElementById('background-music');
    const playPauseBtn = document.querySelector('.play-pause');
    const volumeSlider = document.querySelector('.volume-slider');
    const volumeIcon = document.querySelector('.volume-control i');
    const songTitle = document.querySelector('.song-title');
    let lastVolume = 0.5;

    // Set default song title
    songTitle.textContent = "Another Love - Tom Odell";

    // Initialize volume
    audio.volume = lastVolume;

    // Play/Pause with animation
    playPauseBtn.addEventListener('click', () => {
        const icon = playPauseBtn.querySelector('i');
        if (audio.paused) {
            audio.play().then(() => {
                icon.className = 'fas fa-pause';
                playPauseBtn.classList.add('playing');
                // Add pulse animation to music icon
                document.querySelector('.music-info i').classList.add('pulse');
            }).catch(error => {
                console.log("Audio playback failed:", error);
            });
        } else {
            audio.pause();
            icon.className = 'fas fa-play';
            playPauseBtn.classList.remove('playing');
            // Remove pulse animation
            document.querySelector('.music-info i').classList.remove('pulse');
        }
    });

    // Volume control with smooth transition
    volumeSlider.addEventListener('input', (e) => {
        const value = e.target.value / 100;
        audio.volume = value;
        lastVolume = value;
        updateVolumeIcon(value);
    });

    // Mute/Unmute with animation
    volumeIcon.addEventListener('click', () => {
        if (audio.volume > 0) {
            audio.volume = 0;
            volumeSlider.value = 0;
            volumeIcon.className = 'fas fa-volume-mute';
            volumeIcon.style.transform = 'scale(1.2)';
        } else {
            audio.volume = lastVolume;
            volumeSlider.value = lastVolume * 100;
            updateVolumeIcon(lastVolume);
            volumeIcon.style.transform = 'scale(1)';
        }
        setTimeout(() => {
            volumeIcon.style.transform = 'scale(1)';
        }, 200);
    });

    // Update volume icon based on volume level
    function updateVolumeIcon(value) {
        if (value === 0) {
            volumeIcon.className = 'fas fa-volume-mute';
        } else if (value < 0.5) {
            volumeIcon.className = 'fas fa-volume-down';
        } else {
            volumeIcon.className = 'fas fa-volume-up';
        }
    }

    // Handle visibility change
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            audio.pause();
            playPauseBtn.querySelector('i').className = 'fas fa-play';
            playPauseBtn.classList.remove('playing');
            document.querySelector('.music-info i').classList.remove('pulse');
        }
    });

    // Add smooth fade in/out for volume changes
    audio.addEventListener('volumechange', () => {
        audio.style.transition = 'opacity 0.3s ease';
    });

    // Add pulse animation to music icon when playing
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.2); }
            100% { transform: scale(1); }
        }
        .music-info i.pulse {
            animation: pulse 2s infinite;
            color: var(--primary-color);
        }
    `;
    document.head.appendChild(style);
});

// Robot Assistant Messages
document.addEventListener('DOMContentLoaded', function() {
    const robotMessages = {
        'home': document.querySelector('.home-message'),
        'services': document.querySelector('.services-message'),
        'portfolio': document.querySelector('.portfolio-message'),
        'about': document.querySelector('.about-message'),
        'designer': document.querySelector('.designer-message'),
        'contact': document.querySelector('.contact-message')
    };

    const welcomeMessage = document.querySelector('.welcome-message');
    let currentMessage = welcomeMessage;

    // Show welcome message initially
    welcomeMessage.classList.add('active');

    // Function to show message with animation
    function showMessage(message) {
        if (currentMessage) {
            currentMessage.classList.remove('active');
            currentMessage.style.display = 'none';
        }
        message.style.display = 'block';
        message.classList.add('active');
        currentMessage = message;
    }

    // Intersection Observer for sections
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                if (robotMessages[sectionId]) {
                    showMessage(robotMessages[sectionId]);
                }
            }
        });
    }, {
        threshold: 0.5
    });

    // Observe all sections
    Object.keys(robotMessages).forEach(sectionId => {
        const section = document.getElementById(sectionId);
        if (section) {
            observer.observe(section);
        }
    });

    // Robot click interaction
    const robotBody = document.querySelector('.robot-body');
    robotBody.addEventListener('click', () => {
        showMessage(welcomeMessage);
    });
});

// Robot Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    const robotAssistant = document.querySelector('.robot-assistant');
    const robotToggle = document.getElementById('robotToggle');
    const robotBody = document.querySelector('.robot-body');
    const robotSpeechBubble = document.querySelector('.robot-speech-bubble');
    let isRobotEnabled = localStorage.getItem('robotEnabled') !== 'false';

    // Initialize robot state
    function initializeRobotState() {
        if (!isRobotEnabled) {
            robotAssistant.classList.add('disabled');
            robotToggle.classList.add('active');
            robotSpeechBubble.style.display = 'none';
        } else {
            robotAssistant.classList.remove('disabled');
            robotToggle.classList.remove('active');
            robotSpeechBubble.style.display = 'block';
        }
    }

    // Toggle robot state
    function toggleRobot() {
        isRobotEnabled = !isRobotEnabled;
        localStorage.setItem('robotEnabled', isRobotEnabled);
        
        if (isRobotEnabled) {
            robotAssistant.classList.remove('disabled');
            robotToggle.classList.remove('active');
            robotSpeechBubble.style.display = 'block';
        } else {
            robotAssistant.classList.add('disabled');
            robotToggle.classList.add('active');
            robotSpeechBubble.style.display = 'none';
        }
    }

    // Add click event listener to toggle button
    if (robotToggle) {
        robotToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleRobot();
        });
    }

    // Initialize robot state on page load
    initializeRobotState();
}); 