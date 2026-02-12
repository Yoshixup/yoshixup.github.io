const game = document.getElementById("game");
const player = document.getElementById("player");
const scoreText = document.getElementById("score");

let score = 0;
let playerX = 180;

document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" && playerX > 0) {
        playerX -= 20;
    }
    if (e.key === "ArrowRight" && playerX < 360) {
        playerX += 20;
    }
    player.style.left = playerX + "px";
});

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.textContent = "❤️";
    heart.style.left = Math.random() * 360 + "px";
    heart.style.top = "0px";

    game.appendChild(heart);

    let fall = setInterval(() => {
        let top = parseInt(heart.style.top);
        heart.style.top = top + 5 + "px";

        // Colisión
        if (top > 440 &&
            Math.abs(parseInt(heart.style.left) - playerX) < 40) {
            score++;
            scoreText.textContent = score;
            heart.remove();
            clearInterval(fall);

            if (score === 15) {
                window.location.href = "final.html";
            }
        }

        if (top > 500) {
            heart.remove();
            clearInterval(fall);
        }
    }, 50);
}

setInterval(createHeart, 1000);
