let gameSeq = [];
let userSeq = [];

let level = 0;

let btns = ["red", "orange", "green", "purple"];

let started = false;

let h2 = document.querySelector("h2");

document.addEventListener("keypress", function () {
    if(started == false){
        console.log("game started");
        started = true;

        levelUp();
    } 
});

function levelUp(){
    userSeq = [];
    level++;
    h2.innerText = `level ${level}`;

    let randIdx = Math.floor(Math.random() *  4);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);

    console.log(randIdx);
    console.log(randColor);
    console.log(randBtn);

    gameSeq.push(randColor);
    console.log(`game sequence ${gameSeq}`);
    flash(randBtn);

}

function flash(btn) {
    btn.classList.add("flash");
    setTimeout(() => {
        btn.classList.remove("flash");
    }, 250);
}

let allbtns = document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click", btnPress)
}

function btnPress(){
    let btn = this;
    flash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    console.log(`user sequence ${userSeq}`)

    checkAns(userSeq.length - 1);

}

function checkAns(idx) {
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp, 1000);
        }
    }else{
        h2.innerHTML = `Game Over! your score is <b>${level}</b> <br> Press any key to start.`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(() => {
        document.querySelector("body").style.backgroundColor = "white"
        }, 150);

        reset();
    }
}

function reset() {
    gameSeq = [];
    userSeq = [];
    started = false;
    level= 0;
}
