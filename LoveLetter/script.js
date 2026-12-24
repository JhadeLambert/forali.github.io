
const scene = document.getElementById("scene");
const envelope = document.getElementById("envelope");
const overlay = document.getElementById("letterOverlay");
const closeButton = document.getElementById("closeLetter");
const backgroundHearts = document.getElementById("backgroundHearts");

let isOpening = false;
let isOpen = false;

let animationTimers = [];

/* ==================================
   ANIMATION TIMERS
================================== */

function clearAnimationTimers() {

    animationTimers.forEach(clearTimeout);

    animationTimers = [];

}

function schedule(callback, delay) {

    const timer = setTimeout(callback, delay);

    animationTimers.push(timer);

}

/* ==================================
   OPEN LETTER
================================== */

function openLetter() {

    if (isOpening || isOpen) return;

    isOpening = true;

    clearAnimationTimers();

    // STEP 1: Open envelope flap.
    scene.classList.add("opening");

    // STEP 2: Paper slides out.
    // Flap: 1.3 seconds
    // Paper delay: 1.25 seconds
    // Paper movement: 2.1 seconds

    // STEP 3: Envelope disappears after extraction.

    schedule(() => {

        scene.classList.add("revealed");

    }, 3700);

    // STEP 4: Show full letter.

    schedule(() => {

        overlay.classList.add("visible");

        overlay.setAttribute("aria-hidden", "false");

        document.querySelector(".letter-paper").scrollTop = 0;

        isOpening = false;
        isOpen = true;

    }, 4500);

}

/* ==================================
   CLOSE LETTER
================================== */

function closeLetter() {

    if (!isOpen) return;

    clearAnimationTimers();

    overlay.classList.remove("visible");

    overlay.setAttribute("aria-hidden", "true");

    isOpen = false;

    // STEP 1: Hide full letter.

    schedule(() => {

        // STEP 2: Bring envelope back.

        scene.classList.remove("revealed");

        // STEP 3: Reset envelope animation.

        schedule(() => {

            scene.classList.remove("opening");

            isOpening = false;

        }, 300);

    }, 1000);

}

/* ==================================
   EVENT LISTENERS
================================== */

envelope.addEventListener("click", openLetter);

closeButton.addEventListener("click", closeLetter);

/* ESCAPE KEY */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" && isOpen) {

        closeLetter();

    }

});

/* ==================================
   FLOATING HEARTS
================================== */

function createHeart() {

    const heart = document.createElement("span");

    heart.classList.add("floating-heart");

    const hearts = ["♡", "♥", "❤", "✿"];

    heart.textContent =
        hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (12 + Math.random() * 18) + "px";

    const duration = 8 + Math.random() * 7;

    heart.style.animationDuration = duration + "s";

    backgroundHearts.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, duration * 1000);

}

/* ==================================
   HEART GENERATION
================================== */

setInterval(createHeart, 1300);

/* INITIAL HEARTS */

for (let i = 0; i < 5; i++) {

    setTimeout(createHeart, i * 700);

}
