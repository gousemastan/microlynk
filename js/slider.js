const track = document.querySelector(".slider-viewport");
const cards = document.querySelectorAll(".slider-item");
const prevBtn = document.querySelector(".slider-prev");
const nextBtn = document.querySelector(".slider-next");

let index = 0;

/* Card width */
function cardWidth() {
    return cards[0].offsetWidth;
}

/* Visible cards */
function visibleCards() {
    if (window.innerWidth <= 500) return 1;
    if (window.innerWidth <= 900) return 2;
    return 4;
}

/* Max index */
function maxIndex() {
    return cards.length - visibleCards();
}

/* Move slider */
function moveSlider() {
    track.style.transform = `translateX(-${index * cardWidth()}px)`;
}

/* Next */
nextBtn.addEventListener("click", () => {
    if (index < maxIndex()) {
        index++;
        moveSlider();
    }
});

/* Prev */
prevBtn.addEventListener("click", () => {
    if (index > 0) {
        index--;
        moveSlider();
    }
});

/* Resize fix */
window.addEventListener("resize", () => {
    index = Math.min(index, maxIndex());
    moveSlider();
});
