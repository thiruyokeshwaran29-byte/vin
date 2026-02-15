const music = document.getElementById("bgMusic");

document.body.addEventListener("click", function () {
    music.play();
}, { once: true });

// Relationship duration from 19 Aug 2023
const loveStartDate = new Date("Aug 19, 2023 00:00:00").getTime();

setInterval(function () {
    const now = new Date().getTime();
    const distance = now - loveStartDate;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    document.getElementById("loveDuration").innerHTML =
        "Together for ❤️ " + days + " days " + hours + " hours " + minutes + " minutes";
}, 1000);

// Countdown to next Valentine’s Day
const targetDate = new Date("Feb 14, 2026 00:00:00").getTime();

setInterval(function () {
    const now = new Date().getTime();
    const distance = targetDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    document.getElementById("countdown").innerHTML =
        "Countdown to Valentine's Day ❤️ " + days + " days " + hours + " hours";

}, 1000);

function startProposal() {
    document.getElementById("proposal").classList.remove("hidden");
}
