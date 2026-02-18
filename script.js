document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    // Optional: Parallax effect for thread backgrounds on scroll
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const threads = document.querySelectorAll('.thread-bg');
        
        threads.forEach((thread, index) => {
            const speed = (index + 1) * 0.2;
            thread.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
});
