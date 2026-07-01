// ========================================
// DOM Elements
// ========================================
const hamburger = document.getElementById('hamburger');
const menu = document.getElementById('menu');
const darkModeToggle = document.getElementById('darkModeToggle');
const body = document.body;
const volunteerForm = document.getElementById('volunteerForm');
const formSuccessMessage = document.getElementById('formSuccessMessage');
const backToTopBtn = document.getElementById('backToTopBtn');
const faders = document.querySelectorAll('.fade-in');

// ========================================
// Mobile Menu Toggle
// ========================================
hamburger.addEventListener('click', () => {
    menu.classList.toggle('active');
});

// Close menu when a link is clicked
menu.addEventListener('click', (e) => {
    if(e.target.tagName === 'A') {
        menu.classList.remove('active');
    }
});

// ========================================
// Dark Mode Toggle
// ========================================
// Check for saved user preference in localStorage
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

darkModeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        localStorage.setItem('theme', 'light');
        darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
});

// ========================================
// Form Validation & Submission
// ========================================
volunteerForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent page reload
    
    // Basic validation is handled by HTML5 'required' attribute
    // Show success message
    formSuccessMessage.classList.remove('hidden');
    
    // Reset form fields
    volunteerForm.reset();
    
    // Hide message after 5 seconds
    setTimeout(() => {
        formSuccessMessage.classList.add('hidden');
    }, 5000);
});

// ========================================
// Back to Top Button & Sticky Navbar
// ========================================
window.addEventListener('scroll', () => {
    // Show/Hide Back to Top Button
    if (window.scrollY > 300) {
        backToTopBtn.style.display = 'block';
    } else {
        backToTopBtn.style.display = 'none';
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========================================
// Scroll Fade-In Animations
// ========================================
const appearOptions = {
    threshold: 0.1, // Trigger when 10% of element is visible
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('appear');
            observer.unobserve(entry.target);
        }
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});
