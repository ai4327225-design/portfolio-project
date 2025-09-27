// Script for Counter Animation 
document.addEventListener("DOMContentLoaded", function () {
    const counters = document.querySelectorAll(".counter");
    const speed = 100; // Speed of animation

    const runCounter = (counter) => {
        const target = +counter.getAttribute("data-target");
        const updateCount = () => {
            const current = +counter.innerText;
            const increment = Math.ceil(target / speed);

            if (current < target) {
                counter.innerText = current + increment;
                setTimeout(updateCount, 20);
            } else {
                counter.innerText = target; // Ensure it ends at the exact target
            }
        };
        updateCount();
    };

    // Observe when the counters enter the viewport
    const observer = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    runCounter(entry.target);
                    observer.unobserve(entry.target); // Stop observing after animation runs
                }
            });
        },
        { threshold: 0.5 }
    );

    counters.forEach((counter) => observer.observe(counter));
});



 // Floating particles background
 document.addEventListener('DOMContentLoaded', function() {
    const particlesContainer = document.getElementById('particles-about');
    const particleCount = 50;
    
    // Calculate the size of the viewport
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    // Create particles
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random size between 2px and 6px
        const size = Math.random() * 4 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Random position
        particle.style.left = `${Math.random() * width}px`;
        particle.style.top = `${Math.random() * height}px`;
        
        // Random opacity
        particle.style.opacity = Math.random() * 0.5 + 0.1;
        
        // Random animation
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 10;
        particle.style.animation = `float ${duration}s infinite ease-in-out`;
        particle.style.animationDelay = `${delay}s`;
        
        // Random blur
        particle.style.filter = `blur(${Math.random()}px)`;
        
        particlesContainer.appendChild(particle);
    }
});