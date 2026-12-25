// Stitch's Little Garden of Love
// Interactions, games, photo setup and animation helpers.

// ===================== PERSONALIZE YOUR GARDEN HERE =====================

const PHOTOS = {
    hero: "photos/our-favorite.jpg",
    catch: "photos/surprise-photo.jpg",
    puzzle: "photos/puzzle-photo.JPEG",

    gallery: [
        {
            src: "photos/1.JPEG",
            caption: "Wedding day",
            message: "With approval of Nanay Lorie hahahaha"
        },
        {
            src: "photos/2.JPEG",
            caption: "Subic Outing",
            message: "A little boat trip with a side of jess in the gilid 😭"
        },
        {
            src: "photos/3.JPEG",
            caption: "Rob Mag",
            message: "Different months, same favorite person, same favorite spot"
        },
        {
            src: "photos/4.JPEG",
            caption: "Mollie's World Cafè",
            message: "Our kind of alii puppy love."
        },
        {
            src: "photos/5.JPEG",
            caption: "Birthday Sick Leave",
            message: "Sick leave won't stop us from celebrating my favorite alii"
        },
        {
            src: "photos/6.JPEG",
            caption: "Forever favorite",
            message: "Taiwan was beautiful, but the company made it unforgettable"
        }
    ]
};

const QUIZ = [
    {
        q: "Where did we meet?",
        choices: ["Work", "Jungle", "Cave"],
        correct: 0
    },
    {
        q: "Who fell in love first?",
        choices: ["Me", "You", "Them"],
        correct: 1
    },
    {
        q: "What do you call me?",
        choices: ["Chipmunks", "Panda", "Ali"],
        correct: 2
    },
    {
        q: "What did I like about you",
        choices: ["For just being you", "For being kind to me", "For teasing me"],
        correct: 0
    }
];

const REASONS = [
    ["Your smile", "Your smile has this way of making even my worst days better. I could look at it a thousand times and still fall in love with it every single time."],

    ["Your kindness", "I love how thoughtful and caring you are, not just to me but to the people around you. Your heart is one of the many reasons I feel lucky to have you."],

    ["Your laugh", "Your laugh is one of my favorite sounds in the world. I love knowing I can make you laugh, and I hope I get to hear it for the rest of my life."],

    ["The little things", "I love your stories, your rants, your silly expressions, your little habits, and all those tiny things you probably don't even notice. They're the things that make you, you."],

    ["You understand me", "Thank you for understanding me even when I struggle to explain what I'm feeling or when I have nothing to say. With you, I can be myself without pretending to be someone else."],

    ["Our adventures", "From our usual dates at Robinsons Magnolia to our first Taiwan trip, every adventure becomes special because I'm sharing it with you. I can't wait to make more memories together."],

    ["Your warm hugs and others hehe", "Your hugs make everything feel a little less heavy. Whenever I hold you, I feel like I'm exactly where I'm supposed to be."],

    ["Simply you", "I never needed you to be perfect, because I love you just the way you are. Your beautiful, funny, stubborn, cranky and your silly self is more than enough for me. I wouldn't trade you for anything ali."]
];

const LOVE_LETTER = `

    Looking back at everything we've shared, I'm just really happy that I have you to make these memories with. From our usual dates at Robinsons Magnolia, celebrating our monthsaries, our first trip to Taiwan, and even the simplest and most random moments together, I honestly wouldn't trade any of them for anything. It's not always about where we go or what we do, but having you with me is what makes every moment worth remembering.

I want you to know how much I appreciate you and everything you bring into my life. I love how you make ordinary days more fun, how you make me laugh even when I'm not in the mood, and how you can make me happy just by being around. I know I don't always say it, but I'm really grateful for you and for everything that you do.

Thank you for being patient with me, for understanding me, and for accepting me even with all my flaws and imperfections.  I know we're not perfect, and there are times when we don't always agree or understand each other, but I hope we never get tired of working things out. I hope we continue learning from each other, growing together, and choosing to stay even when things aren't always easy.

I'm also trying to improve myself, not just for my own sake but because I want to be better for us. I'm learning how to drive, how to cook, and even how to fix things around the house. These might seem like simple things, but I want to learn them because I want to become someone you can rely on. I want to be capable of taking care of things, making life a little easier for you, and being someone you can count on whenever you need me. I know I still have a lot to learn, but I'm willing to put in the effort because I want to become a better person and a better partner for you. I want you to feel that you don't have to figure everything out on your own because you have me, too.

I love all the little things about you, even the ones you probably don't notice. Your smile, your laugh, your random silliness, your little habits, and even your stubborn moments. Haha! I wouldn't want you to change who you are just to be someone else. I hope you always feel comfortable being yourself with me because I love you just the way you are.

I'm looking forward to more dates, more monthsary celebrations, more travels, more food trips, more pictures, and more random adventures with you. I want us to experience more things together, visit places we've always wanted to see, achieve our goals, and support each other along the way. I still have so many plans and dreams that I want to share with you, and I genuinely want to make those things happen with you by my side.

I want you to know that I'm serious about us and about the future I see with you. I'm certain that you're the person I want to keep choosing, no matter how many times life gives me the chance to choose again. You're someone I will always welcome into my life, again and again. I don't just want to make plans for today or tomorrow; I want to make plans that include you in the years ahead. I hope we get to build the kind of future we've always talked about and experience all the things we've yet to discover together.

I may not always be the most romantic person or know the perfect words to say, but I hope my actions show you how much you mean to me. I want to keep making you happy, making you laugh, supporting you, and reminding you that you have someone who will always be rooting for you.

Thank you for being my partner, my favorite person, and my favorite person to annoy hehehe. I'm really lucky to have you, and if there's one thing I hope for, it's that we continue making beautiful memories together for a long, long time.

Happy anniversary, Alii!

Here's to more memories, more adventures, more laughter, more plans, and many more months and years together.

I love you! ❤️`;

// ========================================================================

const $ = selector => document.querySelector(selector);


// ===================== PHOTO HELPERS =====================

function photoNode(src, label) {
    if (src) {
        const img = document.createElement("img");
        img.src = src;
        img.alt = label;
        img.loading = "lazy";
        return img;
    }

    const div = document.createElement("div");
    div.className = "photo-slot";
    div.innerHTML = label + "<br><small>Replace with your photo</small>";

    return div;
}

function applyHero() {
    const slot = document.querySelector('[data-photo="hero"]');

    if (slot && PHOTOS.hero) {
        slot.replaceWith(photoNode(PHOTOS.hero, "Our favorite photo"));
    }
}

applyHero();


// ===================== PHOTO GALLERY =====================

function renderGallery() {
    const gallery = $("#galleryGrid");

    if (!gallery) return;

    gallery.innerHTML = "";

    PHOTOS.gallery.forEach((photo, index) => {
        const card = document.createElement("button");

        card.type = "button";
        card.className = "gallery-card";

        card.setAttribute(
            "aria-label",
            "Open photo: " + (photo.caption || "Photo " + (index + 1))
        );

        const frame = document.createElement("span");
        frame.className = "gallery-card-frame";

        if (photo.src) {
            const img = photoNode(
                photo.src,
                photo.caption || "Gallery photo"
            );

            img.classList.add("gallery-card-image");
            frame.append(img);

        } else {
            const placeholder = document.createElement("span");

            placeholder.className = "gallery-card-placeholder";

            placeholder.innerHTML =
                '<span class="placeholder-emoji">📷</span>' +
                '<span>Add photo ' + (index + 1) + '</span>' +
                '<small>Replace image in PHOTOS.gallery</small>';

            frame.append(placeholder);
        }

        const caption = document.createElement("span");

        caption.className = "gallery-card-caption";
        caption.textContent = photo.caption || "A little memory ♡";

        card.append(frame, caption);

        card.addEventListener("click", () => {
            openPhoto(photo, index);
        });

        gallery.append(card);
    });
}

function openPhoto(photo, index) {
    const modal = $("#photoModal");
    const img = $("#modalPhoto");
    const frame = $(".photo-frame");

    if (!modal || !img || !frame) return;

    img.alt = photo.caption || "Gallery photo " + (index + 1);

    if (photo.src) {
        img.src = photo.src;
        img.style.display = "block";
        frame.classList.remove("is-placeholder");

    } else {
        img.removeAttribute("src");
        img.style.display = "none";

        frame.classList.add("is-placeholder");
        frame.dataset.placeholder = "📷 Add photo " + (index + 1);
    }

    $("#modalCaption").textContent =
        photo.caption || "A little memory ♡";

    $("#modalSubtitle").textContent =
        photo.message || "A little piece of our story.";

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");
}

function closePhoto() {
    const modal = $("#photoModal");

    if (!modal) return;

    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");
}

document.querySelectorAll("[data-close-photo]").forEach(element => {
    element.addEventListener("click", closePhoto);
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closePhoto();
    }
});

renderGallery();


// ===================== GAME NAVIGATION =====================

function showGame(name) {
    document.querySelectorAll(".game-panel").forEach(panel => {
        panel.classList.remove("active");
    });

    const selectedGame = $("#game-" + name);

    if (selectedGame) {
        selectedGame.classList.add("active");
    }

    document.querySelectorAll(".game-tabs button").forEach((button, index) => {
        button.classList.toggle(
            "ghost",
            ["catch", "quiz", "puzzle"][index] !== name
        );
    });
}


// ===================== GAME 1: CATCH MY LOVE =====================

// ===================== GAME 1: TAP THE HEART =====================

let heartScore = 0;
let heartTimeLeft = 30;
let heartCountdown = null;
let heartRespawn = null;
let heartGameRunning = false;

function startCatch() {

    const stage = $("#heartStage");
    const heart = $("#floatingHeart");
    const scoreDisplay = $("#heartScore");
    const timeDisplay = $("#heartTime");
    const instruction = $("#heartInstruction");
    const result = $("#heartResult");
    const startButton = $("#startHeartGame");

    if (!stage || !heart || !scoreDisplay || !timeDisplay) {
        console.error("Tap the Heart: Required HTML elements are missing.");
        return;
    }

    // Clear any previous game.
    clearInterval(heartCountdown);
    clearInterval(heartRespawn);

    heartScore = 0;
    heartTimeLeft = 30;
    heartGameRunning = true;

    scoreDisplay.textContent = "00";
    timeDisplay.textContent = "30s";

    instruction.classList.add("hidden");
    result.classList.add("hidden");
    heart.classList.remove("hidden");

    startButton.textContent = "GAME IN PROGRESS ♡";
    startButton.disabled = true;

    // Place the heart somewhere random.
    moveHeart();

    // Heart disappears and respawns every 900 milliseconds.
    heartRespawn = setInterval(() => {
        if (heartGameRunning) {
            moveHeart();
        }
    }, 900);

    // Countdown timer.
    heartCountdown = setInterval(() => {

        heartTimeLeft--;

        timeDisplay.textContent = heartTimeLeft + "s";

        if (heartTimeLeft <= 0) {
            endHeartGame();
        }

    }, 1000);
}


// Move the heart to a random position.
function moveHeart() {

    const stage = $("#heartStage");
    const heart = $("#floatingHeart");

    if (!stage || !heart) return;

    const maxX = stage.clientWidth - heart.offsetWidth;
    const maxY = stage.clientHeight - heart.offsetHeight;

    const randomX = Math.random() * Math.max(0, maxX);
    const randomY = Math.random() * Math.max(0, maxY);

    heart.style.left = randomX + "px";
    heart.style.top = randomY + "px";
}


// Add one point when the heart is tapped.
$("#floatingHeart").addEventListener("click", () => {

    if (!heartGameRunning) return;

    heartScore++;

    $("#heartScore").textContent =
        String(heartScore).padStart(2, "0");

    // Move the heart immediately after a successful tap.
    moveHeart();

});


// End the game and show the anniversary message.
function endHeartGame() {

    heartGameRunning = false;

    clearInterval(heartCountdown);
    clearInterval(heartRespawn);

    $("#floatingHeart").classList.add("hidden");

    $("#heartResult").classList.remove("hidden");

    $("#finalHeartScore").textContent = heartScore;

    $("#startHeartGame").disabled = false;
    $("#startHeartGame").textContent = "PLAY AGAIN ♡";

    let title = "";
    let message = "";

    if (heartScore <= 9) {

        title = "A Little Love ♡";

        message =
            "Even one little heart is enough to make me happy. ♡";

    } else if (heartScore <= 19) {

        title = "Sweet Catch! 💗";

        message =
            "You caught some of my love!";

    } else if (heartScore <= 29) {

        title = "Heart Thief! 💜";

        message =
            "You're stealing all my hearts!";

    } else {

        title = "My Whole Heart ❤️";

        message =
            "You already have my whole heart. You don't need to catch any more. ❤️";

    }

    $("#heartResultTitle").textContent = title;
    $("#heartResultMessage").textContent = message;

    confetti();
}


// ===================== GAME 2: LOVE QUIZ =====================

let qi = 0;
let score = 0;
let locked = false;

function renderQ() {
    locked = false;

    const question = QUIZ[qi];

    $("#quizProgress").textContent =
        `Question ${qi + 1} / ${QUIZ.length}`;

    $("#quizScore").textContent = score;

    $("#question").textContent = question.q;

    $("#quizFeedback").textContent = "";

    $("#nextQuestion").classList.add("hidden");

    $("#answers").innerHTML = "";

    question.choices.forEach((choice, index) => {
        const button = document.createElement("button");

        button.className = "answer";
        button.textContent = choice;

        button.onclick = () => answer(index, button);

        $("#answers").append(button);
    });
}

function answer(index, button) {
    if (locked) return;

    const question = QUIZ[qi];

    if (index === question.correct) {
        locked = true;

        score++;

        $("#quizScore").textContent = score;

        button.classList.add("correct");

        $("#quizFeedback").textContent = [
            "That's my clever girl! 💗",
            "You know us so well! ✨",
            "Correct, sweetheart! 💙"
        ][qi % 3];

        confetti();

        $("#nextQuestion").classList.remove("hidden");

        $("#nextQuestion").textContent =
            qi === QUIZ.length - 1
                ? "See our result ♡"
                : "Next question ♡";

    } else {
        button.classList.add("wrong");

        $("#quizFeedback").textContent =
            "Oops! Try again, baby! 💜";

        setTimeout(() => {
            button.classList.remove("wrong");
        }, 450);
    }
}

function nextQ() {
    if (qi < QUIZ.length - 1) {
        qi++;

        renderQ();

    } else {
        $("#question").textContent =
            `You scored ${score} out of ${QUIZ.length}!`;

        $("#answers").innerHTML = "";

        $("#quizFeedback").textContent =
            score === QUIZ.length
                ? "Perfect score, my love! You have my whole heart. 💙"
                : "Every answer is a reason to make more memories together. I love you! 💜";

        $("#nextQuestion").classList.add("hidden");

        $("#quizProgress").textContent = "All done ♡";

        $("#nextQuestion").textContent = "Play again";

        $("#nextQuestion").classList.remove("hidden");

        $("#nextQuestion").onclick = () => {
            qi = 0;
            score = 0;

            $("#nextQuestion").onclick = nextQ;

            renderQ();
        };
    }
}

renderQ();


// ===================== GAME 3: PICTURE PUZZLE =====================

let n = 4;
let seconds = 0;
let tick = null;
let placedCount = 0;

let dragPiece = null;
let dragGhost = null;
let dragOffset = { x: 0, y: 0 };

function imageUrl() {
    return PHOTOS.puzzle || "photos/puzzle-photo.JPEG";
}

function fmt(seconds) {
    return (
        String(Math.floor(seconds / 60)).padStart(2, "0") +
        ":" +
        String(seconds % 60).padStart(2, "0")
    );
}

function newPuzzle() {
    n = +$("#difficulty").value;

    const board = $("#puzzle");
    const tray = $("#puzzleTray");

    if (!board || !tray) return;

    placedCount = 0;
    seconds = 0;

    clearInterval(tick);

    $("#placed").textContent = "0";
    $("#pieceTotal").textContent = String(n * n);

    $("#timer").textContent = "00:00";
    $("#puzzleFeedback").textContent = "";

    board.style.setProperty("--puzzle-size", n);
    tray.style.setProperty("--piece-size", n);

    board.innerHTML = "";
    tray.innerHTML = "";

    const src = imageUrl();

    const pieces = Array.from(
        { length: n * n },
        (_, index) => index
    );

    // Shuffle puzzle pieces.
    for (let i = pieces.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [pieces[i], pieces[j]] = [pieces[j], pieces[i]];
    }

    if (pieces.every((value, index) => value === index)) {
        pieces.reverse();
    }

    // Create empty puzzle slots.
    for (let i = 0; i < n * n; i++) {
        const slot = document.createElement("div");

        slot.className = "jigsaw-slot";
        slot.dataset.target = String(i);

        slot.setAttribute(
            "aria-label",
            "Drop piece " + (i + 1) + " here"
        );

        board.append(slot);
    }

    // Create shuffled puzzle pieces.
    pieces.forEach(pieceIndex => {
        const piece = document.createElement("button");

        piece.type = "button";
        piece.className = "jigsaw-piece";

        piece.dataset.piece = String(pieceIndex);

        piece.setAttribute(
            "aria-label",
            "Puzzle piece " + (pieceIndex + 1)
        );

        piece.style.backgroundImage = `url("${src}")`;

        piece.style.backgroundSize =
            `${n * 100}% ${n * 100}%`;

        const col = pieceIndex % n;
        const row = Math.floor(pieceIndex / n);

        piece.style.backgroundPosition =
            `${col / (n - 1) * 100}% ${row / (n - 1) * 100}%`;

        piece.addEventListener("pointerdown", startPieceDrag);

        tray.append(piece);
    });

    tick = setInterval(() => {
        seconds++;

        $("#timer").textContent = fmt(seconds);
    }, 1000);
}

function startPieceDrag(event) {
    if (event.button !== undefined && event.button !== 0) {
        return;
    }

    const piece = event.currentTarget;

    if (piece.classList.contains("placed")) return;

    event.preventDefault();

    dragPiece = piece;

    const rect = piece.getBoundingClientRect();

    dragOffset = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top
    };

    dragGhost = piece.cloneNode(true);

    dragGhost.classList.add("dragging-ghost");

    dragGhost.style.width = rect.width + "px";
    dragGhost.style.height = rect.height + "px";

    dragGhost.style.left =
        event.clientX - dragOffset.x + "px";

    dragGhost.style.top =
        event.clientY - dragOffset.y + "px";

    document.body.append(dragGhost);

    piece.classList.add("being-dragged");

    document.addEventListener("pointermove", movePieceDrag);

    document.addEventListener(
        "pointerup",
        endPieceDrag,
        { once: true }
    );

    document.addEventListener(
        "pointercancel",
        endPieceDrag,
        { once: true }
    );
}

function movePieceDrag(event) {
    if (!dragGhost) return;

    dragGhost.style.left =
        event.clientX - dragOffset.x + "px";

    dragGhost.style.top =
        event.clientY - dragOffset.y + "px";
}

function endPieceDrag(event) {
    document.removeEventListener("pointermove", movePieceDrag);

    if (!dragPiece) {
        if (dragGhost) dragGhost.remove();
        return;
    }

    if (dragGhost) {
        dragGhost.remove();
    }

    const target = document
        .elementFromPoint(event.clientX, event.clientY)
        ?.closest(".jigsaw-slot");

    if (target && !target.classList.contains("filled")) {
        const wanted = Number(target.dataset.target);
        const actual = Number(dragPiece.dataset.piece);

        if (wanted === actual) {
            target.classList.add("filled");

            target.append(dragPiece);

            dragPiece.classList.remove("being-dragged");
            dragPiece.classList.add("placed");

            dragPiece.style.width = "100%";
            dragPiece.style.height = "100%";

            dragPiece.removeEventListener(
                "pointerdown",
                startPieceDrag
            );

            placedCount++;

            $("#placed").textContent = String(placedCount);

            if (placedCount === n * n) {
                clearInterval(tick);

                $("#puzzleFeedback").textContent =
                    `Beautifully done! You rebuilt our picture in ${fmt(seconds)}. 💜`;

                confetti();
            }

        } else {
            $("#puzzleFeedback").textContent =
                "Not quite that spot—try matching the picture piece to its place. ♡";
        }
    }

    dragPiece.classList.remove("being-dragged");

    dragPiece = null;
    dragGhost = null;
}

newPuzzle();


// ===================== REASONS I LOVE YOU =====================

function renderReasons() {
    const grid = $("#reasonGrid");

    if (!grid) return;

    grid.innerHTML = "";

    REASONS.forEach(([title, message]) => {
        const card = document.createElement("button");

        card.className = "reason";
        card.type = "button";

        card.innerHTML =
            '<span class="big">🌷</span>' +
            '<strong></strong>' +
            '<small class="hidden"></small>';

        card.querySelector("strong").textContent = title;

        card.querySelector("small").textContent = message;

        card.setAttribute("aria-expanded", "false");

        card.onclick = () => {
            const isOpen = card.classList.toggle("open");

            card.querySelector("small").classList.toggle(
                "hidden",
                !isOpen
            );

            card.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            if (isOpen) {
                heartBurst(card);
            }
        };

        grid.append(card);
    });
}

renderReasons();


// ===================== LOVE LETTER =====================

$("#letterText").textContent = LOVE_LETTER;

function openLetter() {
    $("#envelope").classList.add("open");

    $("#loveLetter").classList.add("show");

    heartBurst($("#loveLetter"));
}


// ===================== ANIMATION HELPERS =====================

function toast(message) {
    const element = $("#toast");

    if (!element) return;

    element.textContent = message;

    element.classList.add("show");

    setTimeout(() => {
        element.classList.remove("show");
    }, 1800);
}

function heartBurst(element) {
    if (!element) return;

    for (let i = 0; i < 5; i++) {
        const heart = document.createElement("span");

        heart.textContent = ["💗", "💜", "✨"][i % 3];

        heart.style.position = "absolute";

        heart.style.left =
            (15 + Math.random() * 70) + "%";

        heart.style.top = "10%";

        heart.style.animation = "float 1.5s ease-out";

        heart.style.pointerEvents = "none";

        element.style.position = "relative";

        element.append(heart);

        setTimeout(() => {
            heart.remove();
        }, 1600);
    }
}

function confetti() {
    for (let i = 0; i < 24; i++) {
        const piece = document.createElement("i");

        piece.className = "confetti";

        piece.textContent =
            ["💜", "💙", "🌷", "✨", "♡"][i % 5];

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.animationDelay =
            Math.random() * 0.5 + "s";

        document.body.append(piece);

        setTimeout(() => {
            piece.remove();
        }, 2400);
    }
}


// ===================== AUDIO PLAYBACK =====================

// Only one audio clip plays at a time.

document.querySelectorAll(".audio-moments audio").forEach(player => {
    player.addEventListener("play", () => {
        document.querySelectorAll(".audio-moments audio").forEach(other => {
            if (other !== player) {
                other.pause();
            }
        });
    });
});
