// Intersection Observer for scroll animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Add a slight delay for staggered animations if elements are in a row
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, 100);
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    // Select all elements to animate
    const elementsToAnimate = [
        ...document.querySelectorAll('section h2'),
        ...document.querySelectorAll('table'),
        ...document.querySelectorAll('article'),
        ...document.querySelectorAll('#contact li')
    ];

    // Add base fade-in class and observe
    elementsToAnimate.forEach((el, index) => {
        el.classList.add('fade-in');
        // We can add inline transition delays to stagger items (like article cards)
        if (el.tagName.toLowerCase() === 'article' || el.tagName.toLowerCase() === 'li') {
            el.style.transitionDelay = `${(index % 5) * 0.1}s`;
        }
        observer.observe(el);
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Get navbar height to offset scroll position
                const nav = document.querySelector('nav');
                const navHeight = nav ? nav.offsetHeight : 0;

                // Calculate position
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;

                // Perform smooth scroll
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});