
// =================================
// PORTFOLIO JAVASCRIPT
// =================================

// Welcome message
window.addEventListener("load", function () {
    console.log("Welcome to my portfolio!");
});

// Navigation interaction
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", function () {
        console.log("Navigating to: " + this.textContent);
    });
});

// Explore button interaction
const exploreButton = document.querySelector(
    ".home-buttons .btn"
);

if (exploreButton) {
    exploreButton.addEventListener("click", function () {
        console.log("Exploring my projects!");
    });
}

// Reveal sections while scrolling
const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }

    });

}, {
    threshold: 0.15
});

// Observe all sections
document.querySelectorAll(".section").forEach(section => {
    observer.observe(section);
});
