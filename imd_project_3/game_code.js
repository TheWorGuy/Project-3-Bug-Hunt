let bugs;
let bugCount = 1;
let bugImageTypes = [
    "images/weevil.gif",
    "images/fly.gif",
    "images/moth.gif",
]
let bugWidth = 90;
let bugHeight = 90;
let weevilVelocityX = 5;
let weevilVelocityY = 5;
let flyVelocityX = 7;
let flyVelocityY = 5;
let mothVelocityX = randomVelocity();
let mothVelocityY = randomVelocity();

let gameWidth = canvas.width;
let gameHeight = canvas.height;
let spawnZone = 90;
let minSpawnY = gameHeight - spawnZone;

let score = 0
let bullets = 3

window.onload = function() {
    setTimeout(addBugs, 10);
    setInterval(moveBugs, 1000/60);
}

function addBugs() {
    bugs = [];
    for (let i = 0; i < bugCount; i++) {
        let bugImageType = bugImageTypes[Math.floor(Math.random()*3)];
        let bugImage = document.createElement("img");
        bugImage.src = bugImageType;
        bugImage.width = bugWidth;
        bugImage.height = bugHeight;
        bugImage.draggable = false;
        bugImage.style.position = "absolute";
        // Bug Shooting
        bugImage.onpointerdown = function() {
            if (bug.image.src.includes(bugImageTypes[0])) {
            score += 100;
            } 
            if (bug.image.src.includes(bugImageTypes[1])) {
            score += 200;
            } 
            if (bug.image.src.includes(bugImageTypes[2])) {
            score += 300;
            }
            
            document.getElementById("score").innerHTML = score;
            document.body.removeChild(this);
            let remainingBugs = [];
            for (let i = 0; i < bugs.length; i++) {
                if (bugs[i].image != this) {
                    remainingBugs.push(bugs[i]);
                }
            }
            bugs = remainingBugs;

        // Respawn Bug Time
        setTimeout(function() {
        addBugs();
        }, 10);
        } 
        document.body.appendChild(bugImage);
        
        // Bug Spawning Position
        let bug = {
            image: bugImage,
            x: randomPosition(gameWidth - bugWidth),
            y: minSpawnY + randomPosition(spawnZone - bugHeight), 
        }

        bug.image.style.left = String(bug.x) + "px";
        bug.image.style.top = String(bug.y) + "px";

        // Bug Type Velocity Manager
        if (bug.image.src.includes(bugImageTypes[0])) {
        bug.velocityX = weevilVelocityX * randomDirection();
        bug.velocityY = weevilVelocityY;
        }

        if (bug.image.src.includes(bugImageTypes[1])) {
        bug.velocityX = flyVelocityX * randomDirection();
        bug.velocityY = flyVelocityY;
        }

        if (bug.image.src.includes(bugImageTypes[2])) {
        bug.velocityX = randomVelocity() * randomDirection();
        bug.velocityY = randomVelocity();
        }

        if (bug.velocityX < 0) {
        bug.image.style.transform = "scaleX(1)";
        } else {
        bug.image.style.transform = "scaleX(-1)";
        }
        
        bugs.push(bug);
    }
}

// Bug Movement
function moveBugs() {
    for (let i = 0; i < bugs.length; i++) {
        let bug = bugs[i];
        bug.x += bug.velocityX;
        bug.y += bug.velocityY;

        // Bug Collision Detection
        bug.image.style.left = String(bug.x) + "px";
        if (bug.x < 0 || bug.x + bugWidth > gameWidth) {
            bug.x -= bug.velocityX;
            bug.velocityX *= -1;
            if (bug.velocityX < 0) {
                bug.image.style.transform = "scaleX(1)"
            } else {
                bug.image.style.transform = "scaleX(-1)"
            }
            mothVelocityX = randomVelocity();
        }
        bug.image.style.top = String(bug.y) + "px";
        if (bug.y < 0 || bug.y + bugHeight > gameHeight) {
            bug.y -= bug.velocityY;
            bug.velocityY *= -1;
            mothVelocityY = randomVelocity();
        }
    }
    
}

// Bug Spawning Position
function randomPosition(limit) {
    return Math.floor(Math.random()*limit)
}

// Bug Spawning Direction
function randomDirection() {
    return Math.random() < 0.5 ? -1 : 1;
}

// Moth Spawning Velocity
function randomVelocity() {
    return Math.floor(Math.random() * 9) + 5;
}

// Shooting
canvas.onpointerdown = function() {
    bullets -= 1;
    document.getElementById("bullets").innerHTML = bullets;
    if (bullets <= 0) {
        
    }
}

// setupUI() {
//     document.getElementById("playBtn").onclick = () => this.startGame();
// }

// hideAllPanels() {
//     document.querySelectorAll(".ui-panel").forEach(p => p.classList.remove("active"));
// }

// startGame() {
//     this.hideAllPanels();
// }