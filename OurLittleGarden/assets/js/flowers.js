
document.addEventListener("DOMContentLoaded", () => {
    const garden = document.getElementById("flowerGarden");

    if (!garden) {
        console.error("Tulip garden element was not found.");
        return;
    }

    const section = garden.closest(".flower-garden-section");

    function startBlooming() {
        garden.classList.add("is-visible");

        if (section) {
            section.classList.add("is-visible");
        }
    }

    // Start the animation when the garden enters the screen.
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    startBlooming();
                    observer.unobserve(garden);
                }
            });
        }, {
            threshold: 0.1
        });

        observer.observe(garden);
    } else {
        // Fallback for browsers without IntersectionObserver.
        startBlooming();
    }
});
