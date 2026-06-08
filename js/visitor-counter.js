// Initialize visitor counter
function initializeVisitorCounter() {
    const counterElement = document.querySelector('.counter-value');
    if (!counterElement) return;

    // Get stored count or start with a random number
    let currentCount = parseInt(localStorage.getItem('visitorCount')) || Math.floor(Math.random() * 1000) + 1000;

    // Increase count
    currentCount++;
    
    // Store and display new count
    localStorage.setItem('visitorCount', currentCount);
    counterElement.textContent = currentCount.toLocaleString();

    // Add smooth animation
    const animateNumber = (target, start = 0) => {
        const duration = 1000; // Animation duration in milliseconds
        const stepTime = 16; // Time between each step (16ms = 60fps)
        const steps = Math.round(duration / stepTime);
        const increment = (target - start) / steps;

        let current = start;
        const update = () => {
            current += increment;
            if (current < target) {
                counterElement.textContent = Math.round(current).toLocaleString();
                setTimeout(update, stepTime);
            } else {
                counterElement.textContent = target.toLocaleString();
            }
        };
        update();
    };

    // Start animation
    animateNumber(currentCount);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeVisitorCounter();
});

