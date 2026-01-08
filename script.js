// ===============================
// Portfolio JavaScript
// ===============================

document.addEventListener("DOMContentLoaded", () => {
    console.log("Portfolio Loaded Successfully!");

    const reveals = document.querySelectorAll(".reveal");

    const revealOnScroll = () => {
        reveals.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            const triggerPoint = window.innerHeight - 100;

            if (sectionTop < triggerPoint) {
                section.classList.add("active");
            }
        });
    };

    // Initial check
    revealOnScroll();

    // Scroll listener
    window.addEventListener("scroll", revealOnScroll);
});
