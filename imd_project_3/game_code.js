
// Variable Initalizing
let bugs = [];
let bugCount = 1;
let bugTypesActivate = 1;
let bugImageTypes = [
    "images/weevil.gif",
    "images/fly.gif",
    "images/moth.gif",
];
const bugSplat = ["images/splat.png",];
let bugWidth = 110;
let bugHeight = 110;
let weevilVelocityX = 5;
let weevilVelocityY = 5;
let flyVelocityX = 7;
let flyVelocityY = 3;
let mothVelocitySpeed = 5;
let mothVelocityX = randomVelocity();
let mothVelocityY = randomVelocity();

let gameWidth = canvas.width;
let gameHeight = canvas.height;
let spawnZone = 110;
let minSpawnY = gameHeight - spawnZone;

let score = 0
let bullets = 3
let bugsShot = 0
let bugsLeft = 10
let round = 1
let minBugs = 4
let minBugsHidden = 4

let resetTimer;

window.onload = function() {
    setTimeout(addBugs, 1000);
    setInterval(moveBugs, 1000/60);
}

function addBugs() {
    for (let i = 0; i < bugCount; i++) {
        let bugImageType = bugImageTypes[Math.floor(Math.random()*bugTypesActivate)];
        let bugImage = document.createElement("img");
        bugImage.src = bugImageType;
        bugImage.width = bugWidth;
        bugImage.height = bugHeight;
        bugImage.draggable = false;
        bugImage.style.position = "absolute";
        // Bug Shooting
        bugImage.onpointerdown = function() {
            bugSplatter ();
            if (bug.image.src.includes(bugImageTypes[0])) {
            score += 100;
            } 
            if (bug.image.src.includes(bugImageTypes[1])) {
            score += 200;
            } 
            if (bug.image.src.includes(bugImageTypes[2])) {
            score += 300;
            }
            bullets = 3;
            bugsShot += 1;
            bugsLeft -= 1;
            
            document.getElementById("score").innerHTML = score;
            document.getElementById("bugsShot").innerHTML = bugsShot;
            document.getElementById("bugsLeft").innerHTML = bugsLeft;
            document.getElementById("bullets").innerHTML = bullets;
            document.body.removeChild(this);
            let remainingBugs = [];
            for (let i = 0; i < bugs.length; i++) {
                if (bugs[i].image != this) {
                    remainingBugs.push(bugs[i]);
                }
            }
            bugs = remainingBugs;

        // Respawn Bug Time
        clearTimeout(resetTimer);
        setTimeout(function() {
        addBugs();
        }, 1000);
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

    bugTimer();

    if (minBugs >= 4) {
        bugTypesActivate = 1;
    }
    if (minBugs >= 5) {
        bugTypesActivate = 2;
    }
    if (minBugs >= 6) {
        bugTypesActivate = 3;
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

// Bug Splatter
function bugSplatter() {
    bugSplat.src = "images/splat.png";
    bugSplat.width = 110;
    bugSplat.height = 110;
    let bugSplat = document.createElement("img");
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
    return Math.floor(Math.random() * 9) + mothVelocitySpeed;
}

// Time Limit
function bugTimer() {
    clearTimeout(resetTimer);
    resetTimer = setTimeout(function() {
        clearBugs();
        bugsLeft -= 1;
        document.getElementById("bugsLeft").innerHTML = bugsLeft;
        resetTimer = setTimeout(function() {
            addBugs();
            bullets = 3;
            document.getElementById("bullets").innerHTML = bullets;
        }, 1000);
        roundCheck();
    }, 5000);
}

// Shooting
canvas.onpointerdown = function() {
    bullets -= 1;
    if (bullets <= 0) {
        clearTimeout(resetTimer);
        clearBugs();
        setTimeout(function() {
            clearTimeout(resetTimer);
            bugsLeft -= 1;
            document.getElementById("bugsLeft").innerHTML = bugsLeft;
            addBugs();
            bullets = 3;
            document.getElementById("bullets").innerHTML = bullets;
        }, 1000);
    }
    document.getElementById("bullets").innerHTML = bullets;
}

function clearBugs() {
    for (let i = 0; i < bugs.length; i++) {
        document.body.removeChild(bugs[i].image);
    }
    bugs = [];
}

// Round Mechanic

document.onpointerdown = function() {
    roundCheck();
}

function roundCheck() {
    if (bugsLeft <= 0) {
        if (bugsShot >= minBugs) {
            alert("yippee");
            setTimeout(function() {
                round += 1;
                bugsLeft = 10;
                bugsShot = 0;
                minBugsHidden += 0.5;
                if (Number.isInteger(minBugsHidden)) {
                    minBugs += 1;
                    weevilVelocityX += 2;
                    weevilVelocityY += 2;
                    flyVelocityX += 2;
                    flyVelocityY += 1;
                    mothVelocitySpeed += 2;
                }
                document.getElementById("bugsLeft").innerHTML = bugsLeft;
                document.getElementById("bugsShot").innerHTML = bugsShot;
                document.getElementById("round").innerHTML = round;
                document.getElementById("minBugs").innerHTML = minBugs;
            }, 1000);
        } else {
            round = 1;
            score = 0;
            bugsLeft = 10;
            bugsShot = 0;
            minBugs = 4;
            minBugsHidden = 4;
            weevilVelocityX = 5;
            weevilVelocityY = 5;
            flyVelocityX = 7;
            flyVelocityY = 3;
            mothVelocitySpeed = 5;
            alert("you suck");
            document.getElementById("round").innerHTML = round;
            document.getElementById("score").innerHTML = score;
            document.getElementById("bugsLeft").innerHTML = bugsLeft;
            document.getElementById("bugsShot").innerHTML = bugsShot;
            document.getElementById("minBugs").innerHTML = minBugs;
        }
    }
    if (minBugsHidden >= 9) {
        setTimeout(function() {
            minBugs = 9;
            weevilVelocityX = 15;
            weevilVelocityY = 15;
            flyVelocityX = 17;
            flyVelocityY = 8;
            mothVelocitySpeed = 15;
        document.getElementById("minBugs").innerHTML = minBugs;
        }, 1000);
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