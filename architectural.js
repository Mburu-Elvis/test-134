

document.addEventListener("DOMContentLoaded", () => {
    const slides = document.querySelectorAll(".glass-slider img");
    let currentIndex = 0;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === index);
        });
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        showSlide(currentIndex);
    }

    // Show first slide
    showSlide(currentIndex);

    // Auto-slide every 3 seconds
    setInterval(nextSlide, 3000);
});

const slides2 = document.querySelector(".slides2");
const images = document.querySelectorAll(".slides2 img");

let index = 0;

document.querySelector(".next").addEventListener("click", () => {
    index++;
    if (index >= images.length) index = 0;
    updateSlider();
});

document.querySelector(".prev").addEventListener("click", () => {
    index--;
    if (index < 0) index = images.length - 1;
    updateSlider();
});

function updateSlider() {
    slides2.style.transform = `translateX(-${index * 100}%)`;
}

/* OPTIONAL AUTO SLIDE */
setInterval(() => {
    index++;
    if (index >= images.length) index = 0;
    updateSlider();
}, 5000);

