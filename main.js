// Navbar scroll effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle (simple version)
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('show');
    const icon = mobileMenuBtn.querySelector('i');
    if (navLinks.classList.contains('show')) {
        icon.setAttribute('data-lucide', 'x');
    } else {
        icon.setAttribute('data-lucide', 'menu');
    }
    lucide.createIcons();
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        // Close mobile menu if open
        navLinks.classList.remove('show');
        const icon = mobileMenuBtn.querySelector('i');
        if (icon) {
            icon.setAttribute('data-lucide', 'menu');
            lucide.createIcons();
        }

        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Simple Scroll Reveal Animation using Intersection Observer
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate__animated', 'animate__fadeInUp');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Elements to animate on scroll
document.querySelectorAll('.course-card, .stat-card, .feature-list li, .pricing-card').forEach(el => {
    // Hide initially
    el.style.opacity = '0';
    observer.observe(el);
});

// Form submission handler
const bookingForm = document.getElementById('booking-form');
if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(bookingForm);
        alert('Thank you! Your request for a Free Demo has been sent. Aditya Gupta will contact you shortly at ' + formData.get('phone') || 'your number' + '.');
        bookingForm.reset();
    });
}

// Carousel Functionality
const track = document.getElementById('carouselTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

if (track && prevBtn && nextBtn) {
    let currentPosition = 0;

    // Function to get the number of cards visible based on viewport
    const getCardsVisible = () => {
        if (window.innerWidth <= 768) return 1;
        if (window.innerWidth <= 1024) return 2;
        return 3;
    };

    const slide = (direction) => {
        const card = track.querySelector('.pricing-card');
        const cardWidth = card.offsetWidth;
        const gap = parseInt(window.getComputedStyle(track).gap);
        const moveAmount = cardWidth + gap;
        const totalCards = track.querySelectorAll('.pricing-card').length;
        const visibleCards = getCardsVisible();
        const maxScroll = (totalCards - visibleCards) * moveAmount;

        if (direction === 'next') {
            currentPosition -= moveAmount;
            if (Math.abs(currentPosition) > maxScroll) currentPosition = 0; // Loop back to start
        } else {
            currentPosition += moveAmount;
            if (currentPosition > 0) currentPosition = -maxScroll; // Loop to end
        }

        track.style.transform = `translateX(${currentPosition}px)`;
    };

    nextBtn.addEventListener('click', () => slide('next'));
    prevBtn.addEventListener('click', () => slide('prev'));

    // Reset position on resize to avoid broken layouts
    window.addEventListener('resize', () => {
        currentPosition = 0;
        track.style.transform = `translateX(0px)`;
    });
}
