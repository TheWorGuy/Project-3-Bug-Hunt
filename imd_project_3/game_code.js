// Variable Initalizing
let gamebox = document.querySelector(".gamebox");

let bugs = [];
let bugCount = 1;
let bugTypesActivate = 1;
let bugImageTypes = [
    "images/weevil.gif",
    "images/fly.gif",
    "images/moth.gif",
];
let bugWidth = 110;
let bugHeight = 110;
let weevilVelocityX = 5;
let weevilVelocityY = 5;
let flyVelocityX = 9;
let flyVelocityY = 1;
let mothVelocitySpeed = 2;
let mothVelocityX = randomVelocity();
let mothVelocityY = randomVelocity();
let sign = document.getElementById("sign");
let goodWheat = document.getElementById("goodWheat");
let badWheat = document.getElementById("badWheat");

let gameWidth = canvas.width;
let gameHeight = canvas.height;
let spawnZone = 110;
let minSpawnY = gameHeight - spawnZone;
let bgOpacity = document.getElementById("bgBlue");
let bgBlueBrightness = document.getElementById("bgBlue");
let bgRedBrightness = document.getElementById("bgRed");
let currentOpacity = 1;

let score = 0
let bullets = 3
let bugsShot = 0
let bugsLeft = 10
let round = 1
let minBugs = 4
let minBugsHidden = 4

let resetTimer;
const cursor = document.getElementById('crosshair');

window.onload = function() {
    addBugs();
    setInterval(moveBugs, 1000/60);
    // const gameTheme = new Audio('./sounds/game_theme.mp3');
    // gameTheme.play();
    // gameTheme.volume = 0.40;
    // gameTheme.loop = true;
}

function addBugs() {
    for (let i = 0; i < bugCount; i++) {
    setTimeout(function() {
        canvas.style.pointerEvents = "auto";
        let bugImageType = bugImageTypes[Math.floor(Math.random()*bugTypesActivate)];
        let bugImage = document.createElement("img");
        bugImage.src = bugImageType;
        bugImage.width = bugWidth;
        bugImage.height = bugHeight;
        bugImage.draggable = false;
        bugImage.style.position = "absolute";
        bugImage.style.zIndex = "2";
        // Bug Shooting
        bugImage.onpointerdown = function() {
            const gunShotAudio = new Audio('./sounds/gun_shot.mp3');
            gunShotAudio.play();
            gunShotAudio.volume = 0.40;
            const splatAudio = new Audio('./sounds/splat.mp3');
            splatAudio.play();
            splatAudio.volume = 0.30;
            bugSplatter(bug.x, bug.y);
            canvas.style.pointerEvents = "none";
            if (bug.image.src.includes(bugImageTypes[0])) {
            score += 100;
            document.getElementById("bugValue").textContent = "100";
            bugValuePosition(bug.x, bug.y);
            setTimeout(function() {
                document.getElementById("bugValue").textContent = "";
            }, 1000)
            } 
            if (bug.image.src.includes(bugImageTypes[1])) {
            score += 200;
            document.getElementById("bugValue").textContent = "200";
            bugValuePosition(bug.x, bug.y);
            setTimeout(function() {
                document.getElementById("bugValue").textContent = "";
            }, 1000)
            } 
            if (bug.image.src.includes(bugImageTypes[2])) {
            score += 300;
            document.getElementById("bugValue").textContent = "300";
            bugValuePosition(bug.x, bug.y);
            setTimeout(function() {
                document.getElementById("bugValue").textContent = "";
            }, 1000)
            }
            bullets = 3;
            bugsShot += 1;
            bugsLeft -= 1;
            
            document.getElementById("score").innerHTML = score;
            document.getElementById("bugsShot").innerHTML = bugsShot;
            document.getElementById("bugsLeft").innerHTML = bugsLeft;
            document.getElementById("bullets").innerHTML = bullets;
            gamebox.removeChild(this);
            let remainingBugs = [];
            for (let i = 0; i < bugs.length; i++) {
                if (bugs[i].image != this) {
                    remainingBugs.push(bugs[i]);
                }
            }
            bugs = remainingBugs;

        // Respawn Bug Time
        if (bugsLeft >=1) {
            clearTimeout(resetTimer);
            addBugs();
        }
        if (bugsLeft <=0) {
            roundCheck();
            clearTimeout(resetTimer);
        }
        gunFlash();
        } 
        gamebox.appendChild(bugImage);
        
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
    }, 1000)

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

function signPull() {
    sign.style.top = "0px";
    signTimer = setTimeout(function() {
        sign.style.top = "-170px";
    }, 2000);
}

function signOverPull() {
    sign.style.top = "0px";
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
         if (!bug.escaping && (bug.y < 0 || bug.y + bugHeight > gameHeight)) {
            bug.y -= bug.velocityY;
            bug.velocityY *= -1;
            mothVelocityY = randomVelocity();
        }
    }
    
}

function bugValuePosition(x, y) {
    let bugScorePosition = document.getElementById("bugValue");
    bugScorePosition.style.position = "absolute";
    bugScorePosition.style.left = x + "px";
    bugScorePosition.style.top = y + "px";
}

function bugEscape() {
    for (let i = 0; i < bugs.length; i++) {
        bugs[i].escaping = true;
        bugs[i].velocityX = 0;
        bugs[i].velocityY = 15;
        bugs[i].image.style.pointerEvents = "none";
    }
}

// Bug Splatter
function bugSplatter(x, y) {
    let bugSplat = document.createElement("img");
    bugSplat.src = "images/splat.gif";
    bugSplat.width = 110;
    bugSplat.height = 110;
    bugSplat.style.position = "absolute";
    bugSplat.style.left = x + "px";
    bugSplat.style.top = y + "px";
    bugSplat.style.pointerEvents = "none";
    gamebox.appendChild(bugSplat);
    setTimeout(function() {
        gamebox.removeChild(bugSplat);
    }, 1000);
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
    return Math.floor(Math.random() * 5) + mothVelocitySpeed;
}

// Time Limit
function bugTimer() {
    clearTimeout(resetTimer);
    resetTimer = setTimeout(function() {
        bugEscape();
        bugsLeft -= 1;
        document.getElementById("bugsLeft").innerHTML = bugsLeft;
        if (bugsLeft >=2) {
            resetTimer = setTimeout(function() {
            addBugs();
            bullets = 3;
            document.getElementById("bullets").innerHTML = bullets;
        }, 2000);
        }
        roundCheck();
        canvas.style.pointerEvents = "none";
    }, 5000);
}

// Shooting
canvas.onpointerdown = function() {
    const gunShotAudio = new Audio('./sounds/gun_shot.mp3');
    gunShotAudio.play();
    gunShotAudio.volume = 0.40;
    bullets -= 1;
    if (bullets <= 0 && bugsLeft >=2) {
        clearTimeout(resetTimer);
        bugEscape();
        canvas.style.pointerEvents = "none";
        setTimeout(function() {
            clearTimeout(resetTimer);
            bugsLeft -= 1;
            document.getElementById("bugsLeft").innerHTML = bugsLeft;
            addBugs();
            bullets = 3;
            document.getElementById("bullets").innerHTML = bullets;
            roundCheck();
        }, 1000);
    }
    if (bullets <= 0 && bugsLeft <=1) {
        clearTimeout(resetTimer);
        bugEscape();
        canvas.style.pointerEvents = "none";
        setTimeout(function() {
            clearTimeout(resetTimer);
            bugsLeft -= 1;
            document.getElementById("bugsLeft").innerHTML = bugsLeft;
            roundCheck();
        }, 1000);
    }
    document.getElementById("bullets").innerHTML = bullets;
    gunFlash();
}

function clearBugs() {
    for (let i = 0; i < bugs.length; i++) {
        gamebox.removeChild(bugs[i].image);
    }
    bugs = [];
}

function gunFlash() {
    bgBlueBrightness.style.filter = "brightness(125%)";
    bgRedBrightness.style.filter = "brightness(125%)";
    setTimeout(function() {
        bgBlueBrightness.style.filter = "brightness(100%)";
        bgRedBrightness.style.filter = "brightness(100%)";
    }, 50);
}

document.addEventListener('mousemove', (e) => {
  cursor.style.left = `${e.clientX}px`;
  cursor.style.top = `${e.clientY}px`;
});

// Round Mechanic
function roundCheck() {
    if (bugsLeft <= 0) {
        canvas.style.pointerEvents = "none";
        if (bugsShot >= minBugs) {
            signPull();
            document.getElementById("signText").textContent = "Wave " + round + " Complete";
            signText.style.fontSize = "50px";
            signText.style.top = "35px";
            setTimeout(function() {
                round += 1;
                bugsLeft = 10;
                bugsShot = 0;
                bullets = 3;
                currentOpacity = Math.max(0, currentOpacity - 0.1);
                bgOpacity.style.opacity = currentOpacity;
                minBugsHidden += 0.5;
                if (Number.isInteger(minBugsHidden)) {
                    minBugs += 1;
                    weevilVelocityX += 2;
                    weevilVelocityY += 2;
                    flyVelocityX += 3;
                    flyVelocityY += 1;
                    mothVelocitySpeed += 3;
                }
                document.getElementById("bugsLeft").innerHTML = bugsLeft;
                document.getElementById("bugsShot").innerHTML = bugsShot;
                document.getElementById("round").innerHTML = round;
                document.getElementById("bullets").innerHTML = bullets;
                document.getElementById("minBugs").innerHTML = minBugs;
                addBugs();
            }, 2000);
        } else {
            document.getElementById("signText").textContent = "You survived " + round + " waves, but them damn bugs from outta space ate your crops!";
            signText.style.fontSize = "30px";
            signText.style.top = "50px";
            signOverPull();
            restartActive();
        }
    }
    if (minBugsHidden >= 9) {
        setTimeout(function() {
            minBugs = 9;
            weevilVelocityX = 15;
            weevilVelocityY = 15;
            flyVelocityX = 24;
            flyVelocityY = 6;
            mothVelocitySpeed = 15;
        document.getElementById("minBugs").innerHTML = minBugs;
        }, 2000);
    }
    
}

function restartActive () {
    restartButton.style.display = "block";
}

restartButton.onpointerdown = function() {
            addBugs();
            sign.style.top = "-170px";
            goodWheat.style.display = "none";
            badWheat.style.display = "block";
            restartButton.style.display = "none";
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
            currentOpacity = 1;
            bgOpacity.style.opacity = currentOpacity;
            goodWheat.style.display = "block";
            badWheat.style.display = "none";
            document.getElementById("round").innerHTML = round;
            document.getElementById("score").innerHTML = score;
            document.getElementById("bugsLeft").innerHTML = bugsLeft;
            document.getElementById("bugsShot").innerHTML = bugsShot;
            document.getElementById("minBugs").innerHTML = minBugs;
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