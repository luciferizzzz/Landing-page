const track = document.querySelector(".slider-track");

const next = document.querySelector(".right-btn");
const prev = document.querySelector(".left-btn");

const cards = document.querySelectorAll(".card");

let index = 0;

function getCardWidth() {
    if (!cards.length) return 0;

    const card = cards[0];
    const style = window.getComputedStyle(track);

    const gap = parseFloat(style.columnGap || style.gap) || 0;

    return card.offsetWidth + gap;
}

function getMaxTranslate() {
    const viewport = track.parentElement;

    const maxScroll = track.scrollWidth - viewport.clientWidth;

    return Math.max(0, maxScroll);
}

function updateSlider() {
    const cardWidth = getCardWidth();
    const maxTranslate = getMaxTranslate();

    let translate = index * cardWidth;

    // Jangan pernah melewati ujung kanan
    translate = Math.min(translate, maxTranslate);

    track.style.transform = `translateX(-${translate}px)`;

    // Button state
    prev.disabled = translate <= 0;
    next.disabled = translate >= maxTranslate;
}

next.addEventListener("click", () => {
    const cardWidth = getCardWidth();
    const maxTranslate = getMaxTranslate();

    const nextTranslate = (index + 1) * cardWidth;

    if (nextTranslate <= maxTranslate) {
        index++;
        updateSlider();
    } else {
        // Kalau card terakhir tidak pas persis,
        // langsung mentok ke ujung kanan tanpa space kosong.
        index = Math.ceil(maxTranslate / cardWidth);
        updateSlider();
    }
});

prev.addEventListener("click", () => {
    if (index > 0) {
        index--;
        updateSlider();
    }
});

window.addEventListener("resize", () => {
    updateSlider();
});

updateSlider();