let player = document.getElementById("player");
let pregame = document.getElementById("pregame-screen");

let x = 100;
let y = 100;
let speed = 15;

document.addEventListener("keydown", function(event) {

    // Key Events
    if (event.key === "w" || event.key === "ArrowUp") {
        y -= speed;
    }

    if (event.key === "s" || event.key === "ArrowDown") {
        y += speed;
    }

    if (event.key === "a" || event.key === "ArrowLeft") {
        x -= speed;
    }

    if (event.key === "d" || event.key === "ArrowRight") {
        x += speed;
    }

    x = Math.max(0, Math.min(x, pregame.clientWidth - 100));
    y = Math.max(0, Math.min(y, pregame.clientHeight - 100));

    player.style.left = x + "px";
    player.style.top = y + "px";

    // Enter actual game
    if (x >= pregame.clientWidth - 100) {

        pregame.style.display = "none";

        document.querySelector(".gamebox").style.display = "block";

        startGame();

    }

});

