// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// 1. Hero Parallax Effect
gsap.to("#hero-img", { 
    scrollTrigger: { 
        trigger: "body", 
        start: "top top", 
        end: "bottom top", 
        scrub: true 
    }, 
    y: 250, 
    scale: 1.2 
});

// 2. Reveal Animations for Sections
const animSections = [
    '#about-text', 
    '#about-gallery', 
    '#villa-detail', 
    '#amenities', 
    '#reviews', 
    '#location'
];

animSections.forEach(s => { 
    gsap.from(s, { 
        opacity: 0, 
        y: 50, 
        duration: 1.2, 
        scrollTrigger: { 
            trigger: s, 
            start: "top 85%" 
        } 
    }); 
});

// 3. Mobile Menu Toggle Logic
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('menu-icon');
const mobileLinks = document.querySelectorAll('.mobile-link');

menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    if (mobileMenu.classList.contains('active')) {
        menuIcon.classList.replace('fa-bars', 'fa-times');
    } else {
        menuIcon.classList.replace('fa-times', 'fa-bars');
    }
});

// Close mobile menu when a link is clicked
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        menuIcon.classList.replace('fa-times', 'fa-bars');
    });
});

// 4. FAQ Accordion Logic
document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('click', () => {
        item.classList.toggle('active');
    });
});