let score = 0;
let currentHole = null;
let timer = 30;
let gameInterval;
let countdown;

const holes = document.querySelectorAll(".hole");

function randomHole() {
    holes.forEach(h => h.classList.remove("mole"));

    const index = Math.floor(Math.random() * holes.length);
    currentHole = holes[index];

    currentHole.classList.add("mole");
}

holes.forEach(hole => {
    hole.addEventListener("click", () => {
        if (hole === currentHole) {
            score++;
            document.getElementById("score").innerText = score;
            currentHole.classList.remove("mole");
        }
    });
});

function startGame() {

    score = 0;
    timer = 30;

    document.getElementById("score").innerText = score;
    document.getElementById("timer").innerText = timer;

    gameInterval = setInterval(randomHole, 700);

    countdown = setInterval(() => {
        timer--;
        document.getElementById("timer").innerText = timer;

        if (timer <= 0) {
            endGame();
        }
    }, 1000);
}

function endGame() {

    clearInterval(gameInterval);
    clearInterval(countdown);

    const username = document.getElementById("username").value;

    fetch(`/saveScore?username=${username}&score=${score}`, {
        method: "POST"
    })
    .then(() => location.reload());
}