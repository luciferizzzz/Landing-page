const track = document.querySelector(".slider-track");

const next = document.querySelector(".right-btn");
const prev = document.querySelector(".left-btn");

const cards = document.querySelectorAll(".card");

let index = 0;

const cardWidth = 405; // 380 + gap 25

next.addEventListener("click", () => {

    if(index < cards.length - 1){

        index++;

        track.style.transform =
        `translateX(-${index * cardWidth}px)`;

    }

});

prev.addEventListener("click", () => {

    if(index > 0){

        index--;

        track.style.transform =
        `translateX(-${index * cardWidth}px)`;

    }

});