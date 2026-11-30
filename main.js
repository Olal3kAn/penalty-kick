const shootBtn = document.getElementsByClassName("shootBtn");
const ball = document.getElementById("ball");
const message = document.getElementById("message");
const continued = document.getElementById("continued");
const gk = document.getElementById("gk");
const scoreDisplay = document.getElementById("scoreDisplay");
const savesDisplay = document.getElementById("savesDisplay");
const shooTaken = document.getElementById("shooTaken");
const settle = document.getElementById("wld");
let saves = 0;
let score = 0;
let shots = 0;
//shootBtn

for (let button of shootBtn) {
    button.addEventListener("click", function () {
        if (shots >= 5) {
            return;
        }
        let shootDirection = button.dataset.direction;

        // Player shoots
        if (shootDirection === "left") {
            ball.style.transform = "translate(-200px, -200px)";
        } else if (shootDirection === "middle") {
            ball.style.transform = "translateY(-200px)";
        } else {
            ball.style.transform = "translate(200px, -200px)";
        }

        // Goalkeeper chooses randomly
        let gkMove = Math.random();
        let gkDirection = "";

        if (gkMove < 1 / 3) {
            gkDirection = "left";
            gk.style.transform = "translateX(-200px)";
        } else if (gkMove < 2 / 3) {
            gkDirection = "middle";
            gk.style.transform = "translateX(0)";
        } else {
            gkDirection = "right";
            gk.style.transform = "translateX(200px)";
        }

        // Check the result
        if (shootDirection === gkDirection) {
            message.textContent = "SAVED! 🧤";
        } else {
            message.textContent = "GOAL! ⚽";
        }

        if (shootDirection === gkDirection) {
            saves++;
            savesDisplay.innerHTML = saves;
        } else {
            score++;
            scoreDisplay.innerHTML = score;
        }

        shots++;
        shooTaken.innerHTML = shots;

        // Reset positions
        setTimeout(function () {
            ball.style.transform = "translate(0, 0)";
            gk.style.transform = "translateX(0)";

            if (shots === 5) {
                if (score > saves) {
                    settle.textContent = "You Won!!";
                } else if (saves > score) {
                    settle.textContent = "You Loss!!";
                } else {
                    settle.textContent = "It's a Draw!!";
                }
                continued.classList.add("show");
            }
        }, 1000);
    });
}
// continueBtn

const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");

yesBtn.addEventListener("click", function () {
    score = 0;
    saves = 0;
    shots = 0;
    scoreDisplay.innerHTML = score;
    savesDisplay.innerHTML = saves;
    shooTaken.innerHTML = shots;
    continued.classList.remove("show");
});

noBtn.addEventListener('click', ()=>{
    
})