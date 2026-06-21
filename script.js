/* =========================
   SALEEM FATHER'S DAY TRIBUTE
   By Saif, Sameer & Yasmin
========================= */

/* -------------------------
   LOADER
------------------------- */

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.pointerEvents = "none";
    }, 1500);
});

/* -------------------------
   LIVE CLOCK
------------------------- */

function updateClock() {

    const now = new Date();

    const time = now.toLocaleTimeString();

    document.getElementById("liveClock").textContent = time;
}

setInterval(updateClock, 1000);
updateClock();

/* -------------------------
   FATHER'S DAY COUNTDOWN
------------------------- */

function updateCountdown() {

    const nextFatherDay = new Date("June 20, 2027 00:00:00");

    const now = new Date();

    const diff = nextFatherDay - now;

    if (diff < 0) return;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (diff % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (diff % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const seconds = Math.floor(
        (diff % (1000 * 60))
        / 1000
    );

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

setInterval(updateCountdown, 1000);
updateCountdown();

/* -------------------------
   QUOTES
------------------------- */

const quotes = [

    "A father is someone you look up to no matter how tall you grow.",

    "Saleem's love and guidance are gifts that last forever.",

    "A great father doesn't tell you how to live. He shows you.",

    "Family is stronger because of the love Saleem brings.",

    "The best inheritance a father can leave is his values.",

    "Behind every successful child is a parent who believed first.",

    "Love, sacrifice and dedication define a great father."
];

let quoteIndex = 0;

function rotateQuote() {

    const box = document.getElementById("quoteBox");

    box.style.opacity = 0;

    setTimeout(() => {

        box.textContent = quotes[quoteIndex];

        box.style.opacity = 1;

        quoteIndex++;

        if (quoteIndex >= quotes.length) {
            quoteIndex = 0;
        }

    }, 300);
}

rotateQuote();

setInterval(rotateQuote, 4000);

/* -------------------------
   PHOTO SCRAPBOOK
------------------------- */

const upload = document.getElementById("photoUpload");
const gallery = document.getElementById("galleryGrid");

if (upload) {

    upload.addEventListener("change", (e) => {

        const files = e.target.files;

        Array.from(files).forEach(file => {

            const reader = new FileReader();

            reader.onload = function(event) {

                const img = document.createElement("img");

                img.src = event.target.result;

                gallery.appendChild(img);
            };

            reader.readAsDataURL(file);
        });
    });
}

/* -------------------------
   GUESTBOOK
------------------------- */

const addMessageBtn =
document.getElementById("addMessageBtn");

if(addMessageBtn){

    addMessageBtn.addEventListener("click", () => {

        const input =
        document.getElementById("guestInput");

        const value = input.value.trim();

        if(!value) return;

        const div =
        document.createElement("div");

        div.className = "guest-entry";

        div.textContent = value;

        document
        .getElementById("guestMessages")
        .prepend(div);

        input.value = "";
    });
}

/* -------------------------
   MUSIC PLAYER
------------------------- */

const musicBtn =
document.getElementById("musicBtn");

const music =
document.getElementById("bgMusic");

let playing = false;

if(musicBtn){

    musicBtn.addEventListener("click", () => {

        if(!playing){

            music.play();

            musicBtn.textContent =
            "⏸ Pause Music";

            playing = true;

        }else{

            music.pause();

            musicBtn.textContent =
            "🎵 Play Music";

            playing = false;
        }
    });
}

/* -------------------------
   CONFETTI
------------------------- */

function createConfetti() {

    for(let i=0;i<150;i++){

        const confetti =
        document.createElement("div");

        confetti.className =
        "confetti";

        confetti.style.left =
        Math.random()*100 + "vw";

        confetti.style.background =
        `hsl(${Math.random()*360},
        100%,60%)`;

        confetti.style.animationDuration =
        (Math.random()*3+2)+"s";

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        },5000);
    }
}

const confettiBtn =
document.getElementById("confettiBtn");

if(confettiBtn){

    confettiBtn.addEventListener(
        "click",
        createConfetti
    );
}

/* -------------------------
   FIREWORKS
------------------------- */

function launchFireworks(){

    const emojis = [
        "🎆",
        "✨",
        "🎇",
        "⭐",
        "💥"
    ];

    for(let i=0;i<60;i++){

        const fw =
        document.createElement("div");

        fw.className = "firework";

        fw.innerHTML =
        emojis[Math.floor(
            Math.random()*emojis.length
        )];

        fw.style.left =
        Math.random()*100+"vw";

        fw.style.top =
        Math.random()*100+"vh";

        document.body.appendChild(fw);

        setTimeout(() => {
            fw.remove();
        },2000);
    }
}

const fireworksBtn =
document.getElementById("fireworksBtn");

if(fireworksBtn){

    fireworksBtn.addEventListener(
        "click",
        launchFireworks
    );
}

/* -------------------------
   EASTER EGG
------------------------- */

const easter =
document.getElementById("easterEggBtn");

if(easter){

    easter.addEventListener("click",()=>{

        alert(
`❤️ Secret Message ❤️

Dear Saleem,

You are loved more than words
can express.

Thank you for everything.

Love,
Saif, Sameer & Yasmin`
        );

    });
}

/* -------------------------
   MINI GAME
------------------------- */

const gameArea =
document.getElementById("gameArea");

const scoreDisplay =
document.getElementById("score");

let score = 0;

function createHeart(){

    if(!gameArea) return;

    const heart =
    document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left =
    Math.random()*90 + "%";

    heart.style.top =
    Math.random()*90 + "%";

    gameArea.appendChild(heart);

    heart.addEventListener("click",()=>{

        score++;

        scoreDisplay.textContent =
        score;

        heart.remove();

        if(score === 10){

            alert(
            "🏆 Saleem earns the World's Best Dad Award!"
            );
        }
    });

    setTimeout(()=>{
        heart.remove();
    },6000);
}

setInterval(createHeart,1200);

/* -------------------------
   STARFIELD
------------------------- */

const canvas =
document.getElementById("stars");

const ctx =
canvas.getContext("2d");

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

let stars = [];

for(let i=0;i<250;i++){

    stars.push({

        x:Math.random()*canvas.width,

        y:Math.random()*canvas.height,

        radius:Math.random()*2,

        speed:Math.random()*0.5
    });
}

function drawStars(){

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.fillStyle = "white";

    stars.forEach(star=>{

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.radius,
            0,
            Math.PI*2
        );

        ctx.fill();

        star.y += star.speed;

        if(star.y > canvas.height){

            star.y = 0;
        }
    });

    requestAnimationFrame(
        drawStars
    );
}

drawStars();

window.addEventListener(
"resize",
()=>{

    canvas.width =
    window.innerWidth;

    canvas.height =
    window.innerHeight;
});

/* -------------------------
   3D GLOBE
------------------------- */

const container =
document.getElementById(
"globeContainer"
);

if(container){

    const scene =
    new THREE.Scene();

    const camera =
    new THREE.PerspectiveCamera(
        75,
        container.clientWidth /
        container.clientHeight,
        0.1,
        1000
    );

    const renderer =
    new THREE.WebGLRenderer({
        antialias:true,
        alpha:true
    });

    renderer.setSize(
        container.clientWidth,
        container.clientHeight
    );

    container.appendChild(
        renderer.domElement
    );

    const geometry =
    new THREE.SphereGeometry(
        2,
        64,
        64
    );

    const material =
    new THREE.MeshStandardMaterial({

        color:0x00d4ff,
        wireframe:true
    });

    const globe =
    new THREE.Mesh(
        geometry,
        material
    );

    scene.add(globe);

    const light =
    new THREE.PointLight(
        0xffffff,
        2
    );

    light.position.set(
        5,
        5,
        5
    );

    scene.add(light);

    camera.position.z = 5;

    function animateGlobe(){

        requestAnimationFrame(
            animateGlobe
        );

        globe.rotation.y += 0.01;

        globe.rotation.x += 0.002;

        renderer.render(
            scene,
            camera
        );
    }

    animateGlobe();

    window.addEventListener(
        "resize",
        ()=>{

            renderer.setSize(
                container.clientWidth,
                container.clientHeight
            );

            camera.aspect =
            container.clientWidth /
            container.clientHeight;

            camera.updateProjectionMatrix();
        }
    );
}

/* -------------------------
   WELCOME MESSAGE
------------------------- */

setTimeout(()=>{

console.log(
`
❤️ Welcome To Saleem's Tribute ❤️

Created with love by:
Saif
Sameer
Yasmin

Happy Father's Day!
`
);

},2000);