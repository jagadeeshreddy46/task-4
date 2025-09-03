// Typing Effect
const typingText = document.getElementById('typing-text');
const phrases = ['Frontend Developer', 'UI/UX Enthusiast', 'JavaScript Expert', 'React Developer'];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        typingText.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }
    
    let typeSpeed = 150;
    
    if (isDeleting) {
        typeSpeed = 75;
    }
    
    if (!isDeleting && charIndex === currentPhrase.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
    }
    
    setTimeout(typeEffect, typeSpeed);
}

// Start typing effect
typeEffect();

// Particle Animation
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const size = Math.random() * 4 + 1;
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        const duration = Math.random() * 6 + 4;
        const delay = Math.random() * 2;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;
        
        particlesContainer.appendChild(particle);
    }
}

createParticles();

// Navigation
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Active Navigation Link
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === current) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);

// Smooth Scrolling
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('data-section');
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            
            // Animate skill bars
            if (entry.target.classList.contains('skill-item')) {
                const progressBar = entry.target.querySelector('.skill-progress');
                const targetWidth = progressBar.getAttribute('data-width');
                setTimeout(() => {
                    progressBar.style.width = targetWidth;
                }, 300);
            }
            
            // Animate counters
            if (entry.target.classList.contains('stat-number')) {
                animateCounter(entry.target);
            }
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.feature-card, .skill-item, .project-card, .contact-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Animate Counter Numbers
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const increment = target / 100;
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        element.textContent = Math.floor(current);
        
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        }
    }, 20);
}

// Observe stat numbers for counter animation
document.querySelectorAll('.stat-number').forEach(stat => {
    observer.observe(stat);
});

// Project Filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        projectCards.forEach(card => {
            card.classList.add('hidden');
            
            setTimeout(() => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.classList.remove('hidden');
                }
            }, 300);
        });
    });
});

// Project Modal
const projectData = {
    project1: {
        title: 'E-commerce Platform',
        image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600',
        description: 'A fully responsive e-commerce platform built with modern frontend technologies. Features include product catalog, shopping cart, user authentication, and payment integration.',
        features: [
            'Responsive design across all devices',
            'Interactive product gallery',
            'Shopping cart functionality',
            'User authentication system',
            'Payment gateway integration',
            'Admin dashboard'
        ],
        technologies: ['HTML5', 'CSS3', 'JavaScript', 'Local Storage', 'CSS Grid', 'Flexbox'],
        demoLink: 'https://accessoriesstore.netlify.app/',
        codeLink: 'https://github.com/jagadeeshreddy46/E-Commerce/'
    },
     project2: {
        title: 'Weather App',
        image: 'weather-app.png',
        description: 'Developed a dynamic and responsive Weather App that fetches real-time weather data using OpenWeatherMap API. The app allows users to search for current weather conditions by city name or automatically detect location using the browser’s Geolocation API. Designed with Tailwind CSS for a clean, mobile-friendly UI',        features: [
            'Responsive design across all devices',
            'Interactive City Storage',
            'Search functionality',
            'Image system',
            'Remove saved Citiesintegration',
            'Admin dashboard'
        ],
        technologies: ['HTML5', 'CSS3', 'JavaScript', 'Local Storage', 'CSS Grid', 'Flexbox'],
        demoLink: 'https://jagadesh-weather-app.netlify.app/',
        codeLink: 'https://github.com/jagadeeshreddy46/Weather/'
    },
     project3: {
        title: 'Movies App',
        image: 'movies-app.png',
        description: 'Built a fully functional Movie Database App using the TMDB (The Movie Database) API. The app allows users to explore trending movies, search by title, and view detailed movie information including ratings, release dates, trailers, and descriptions. Designed with a modern, responsive UI using Tailwind CSS and seamless navigation using React Router.',
        features: [
            'Fetches and displays trending, popular, and top-rated movies',

            'Real-time movie search with debounced input',

             'Detailed movie info including synopsis, genre, rating, and cast',
             
             'Embedded YouTube trailers for each movie',
             
             'Responsive design optimized for desktop and mobile',
                'User-friendly interface with smooth transitions',
             'Clean routing structure using React Route',
        ],
        technologies: ['HTML5', 'CSS3', 'JavaScript', 'Local Storage', 'CSS Grid', 'Flexbox'],
        demoLink: 'https://my-movies-app-clone.netlify.app/',
        codeLink: 'https://github.com/jagadeeshreddy46/Movie-list'
    },
    project4: {
        title: 'Todo List App',
        image: 'Todo.png',
        description: 'Developed a user-friendly To-Do List App that allows users to manage daily tasks efficiently. Implemented task creation, deletion, and completion features with real-time UI updates. The app stores data locally using LocalStorage to ensure persistence across sessions.',
        features: [
            'Add, mark complete, and delete tasks',
            'LocalStorage for data persistence',
            'Responsive design for mobile and desktop',
            'Drag-and-drop task reordering',
            'Filter tasks by status (all, completed, pending)',
            'Dark mode toggle'
        ],
        technologies: ['React','CSS3', 'JavaScript ES6+', 'REST APIs', 'Responsive Design'],
        demoLink: 'https://my-todooo-list.netlify.app/',
        codeLink: 'https://github.com/jagadeeshreddy46/My-Todo_list'
    },
    project3: {
        title: 'Netflix-clone',
        image: 'netflix-project.png',
        description: 'Developed a Netflix-inspired movie streaming UI that fetches and displays trending movies and TV shows using the TMDB API. The app replicates the look and feel of Netflix with responsive layouts, categorized rows, and hover animations. Integrated features like user authentication and watchlist using Firebase',
        features: [
            'Mobile-first responsive design',
            'Fetches trending movies and TV shows from TMDB API',
            'Dynamic row-based layout with hover effects',
            'User authentication and watchlist management',
            'Search functionality for movies and TV shows',
            'Local storage for user preferences'
        ],
        technologies: ['HTML', 'CSS', 'JavaScript', 'Service Workers', 'Local Storage'],
        demoLink: '#',
        codeLink: 'https://github.com/jagadeeshreddy46/Netflix-clone'
    },
    project4: {
        title: 'Furniture E-commerce Website',
        image: 'furniture.png',
        description: 'Designed and developed a responsive e-commerce website for furniture products. The app showcases product collections, categories, and details with an intuitive shopping experience. Built with a clean layout, smooth navigation, and interactive UI elements.',
        features: [
           'Responsive design for all devices',
            'Product categories and collections',
            'Interactive product details', 
        ],
        technologies: ['React.js', 'CSS3', 'JavaScript', 'GSAP', 'Intersection Observer', 'CSS Animations'],
        demoLink: 'https://furnitureee-web.netlify.app/',
        codeLink: 'https://github.com/jagadeeshreddy46/Furniture-Web/'
    }
};

function openProjectModal(projectId) {
    const modal = document.getElementById('project-modal');
    const project = projectData[projectId];
    
    if (project) {
        document.getElementById('modal-title').textContent = project.title;
        document.getElementById('modal-image').src = project.image;
        document.getElementById('modal-description').textContent = project.description;
        document.getElementById('modal-demo').href = project.demoLink;
        document.getElementById('modal-code').href = project.codeLink;
        
        // Add features
        const featuresContainer = document.getElementById('modal-features');
        featuresContainer.innerHTML = '<h4>Key Features:</h4><ul>' + 
            project.features.map(feature => `<li>${feature}</li>`).join('') + 
            '</ul>';
        
        // technologies
        const techContainer = document.getElementById('modal-tech');
        techContainer.innerHTML = '<h4>Technologies Used:</h4><div class="modal-tech-tags">' +
            project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('') +
            '</div>';
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when click on  outside
window.addEventListener('click', (e) => {
    const modal = document.getElementById('project-modal');
    if (e.target === modal) {
        closeProjectModal();
    }
});

// Contact Form
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    
    // Validate form
    if (!name || !email || !subject || !message) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Simulate form submission
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
        contactForm.reset();
        
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
});

// Notification System
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-triangle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? 'var(--primary-color)' : '#ef4444'};
        color: white;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 3000;
        transform: translateX(400px);
        transition: all 0.3s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const particles = document.getElementById('particles');
    
    if (hero && particles) {
        particles.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Navbar Background on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(15, 15, 35, 0.98)';
        navbar.style.backdropFilter = 'blur(20px)';
    } else {
        navbar.style.background = 'rgba(15, 15, 35, 0.95)';
        navbar.style.backdropFilter = 'blur(20px)';
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Add initial animations to visible elements
    const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-description, .hero-buttons, .hero-image');
    heroElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease';
        
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 200 * index);
    });
    
    // Preload modal content
    Object.keys(projectData).forEach(projectId => {
        const img = new Image();
        img.src = projectData[projectId].image;
    });
});

// Add CSS for modal tech tags
const modalStyles = document.createElement('style');
modalStyles.textContent = `
    .modal-tech-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin-top: 1rem;
    }
    
    .modal-features ul {
        list-style: none;
        padding-left: 0;
    }
    
    .modal-features li {
        padding: 0.5rem 0;
        position: relative;
        padding-left: 1.5rem;
        color: var(--text-secondary);
    }
    
    .modal-features li::before {
        content: '✓';
        position: absolute;
        left: 0;
        color: var(--primary-color);
        font-weight: bold;
    }
    
    .modal-features h4,
    #modal-tech h4 {
        color: var(--primary-color);
        margin-bottom: 1rem;
        margin-top: 1.5rem;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .notification-content i {
        font-size: 1.2rem;
    }
`;

document.head.appendChild(modalStyles);