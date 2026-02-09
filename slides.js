document.addEventListener("DOMContentLoaded", () => {
    const track = document.querySelector(".why-fs-track");
    const slides = document.querySelectorAll(".why-fs-slide");
    const prev = document.querySelector(".fs-btn.prev");
    const next = document.querySelector(".fs-btn.next");

    if (!track || slides.length === 0) return; // Safety check

    let index = 0;

    function updateSlide() {
        track.style.transform = `translateX(-${index * 100}%)`;
    }

    next.addEventListener("click", () => {
        index = (index + 1) % slides.length;
        updateSlide();
    });

    prev.addEventListener("click", () => {
        index = (index - 1 + slides.length) % slides.length;
        updateSlide();
    });

    // Auto slide every 5 seconds
    setInterval(() => {
        index = (index + 1) % slides.length;
        updateSlide();
    }, 5000);
});
document.addEventListener("DOMContentLoaded", () => {
    const track = document.querySelector(".why-fs-track");
    const slides = document.querySelectorAll(".why-fs-slide");
    const dots = document.querySelectorAll(".fs-dots .dot");

    if (!track || slides.length === 0 || dots.length === 0) return;

    let index = 0;

    function updateSlide() {
        track.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach((dot, i) => dot.classList.toggle("active", i === index));
    }

    // Click on dots
    dots.forEach((dot, i) => {
        dot.addEventListener("click", () => {
            index = i;
            updateSlide();
        });
    });

    // Auto slide every 5 seconds
    setInterval(() => {
        index = (index + 1) % slides.length;
        updateSlide();
    }, 5000);
});


