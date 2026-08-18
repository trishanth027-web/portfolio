// ================================
// Typing Animation
// ================================

const words = [
    "Programming",
    "App Development",
    "Artificial Intelligence",
    "Web Development"
];

const typing = document.getElementById("typing");

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const word = words[wordIndex];

    if (deleting) {
        typing.textContent = word.substring(0, charIndex--);
    } else {
        typing.textContent = word.substring(0, charIndex++);
    }

    let speed = deleting ? 55 : 90;

    // When the complete word is displayed
    if (!deleting && charIndex > word.length) {
        deleting = true;
        speed = 1300;
    }

    // When the word is completely deleted
    else if (deleting && charIndex < 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        charIndex = 0;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}


// ================================
// Current Year in Footer
// ================================

document.getElementById("year").textContent = new Date().getFullYear();


// ================================
// Mobile Navigation Menu
// ================================

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("open");
});


// ================================
// Close Mobile Menu After Clicking
// a Navigation Link
// ================================

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
    });
});


// ================================
// Start Typing Animation
// ================================

typeEffect();