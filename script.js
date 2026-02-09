// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const menuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.replace('fa-bars', 'fa-times');
        } else {
            icon.classList.replace('fa-times', 'fa-bars');
        }
    });
}

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = menuBtn.querySelector('i');
        icon.classList.replace('fa-times', 'fa-bars');
    });
});

// Simple reveal animations on scroll
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-up');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});

// Contact form handling
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.textContent;

        btn.textContent = 'Sending...';
        btn.disabled = true;

        setTimeout(() => {
            alert('Thank you for your message! Lindberg Auto Imports will get back to you soon.');
            contactForm.reset();
            btn.textContent = originalText;
            btn.disabled = false;
        }, 1500);
    });
}

// Brand hover effect logging (demo)
document.querySelectorAll('.brand-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
        console.log(`Interested in ${item.textContent}?`);
    });
});

// View More Vehicles Toggle
const viewMoreBtn = document.getElementById('view-more-btn');
const extraInventory = document.getElementById('extra-inventory');

if (viewMoreBtn && extraInventory) {
    viewMoreBtn.addEventListener('click', () => {
        const isHidden = extraInventory.classList.contains('extra-hidden');

        if (isHidden) {
            extraInventory.classList.remove('extra-hidden');
            viewMoreBtn.innerHTML = 'View Less Vehicles <i class="fas fa-chevron-up"></i>';
            viewMoreBtn.classList.add('active');

            // Re-trigger scroll animations for newly shown items
            document.querySelectorAll('#extra-inventory .animate-on-scroll').forEach(el => {
                observer.observe(el);
            });
        } else {
            extraInventory.classList.add('extra-hidden');
            viewMoreBtn.innerHTML = 'View More Vehicles <i class="fas fa-chevron-down"></i>';
            viewMoreBtn.classList.remove('active');

            // Scroll back up to the top of the inventory section if needed
            document.getElementById('inventory').scrollIntoView({ behavior: 'smooth' });
        }
    });
}
