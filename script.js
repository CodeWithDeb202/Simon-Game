let body = document.querySelector("body");
let playBtn = document.querySelector(".playBtn");

let highestScr = body.children[1];
let messegeOrLevel = body.children[2];

let started = false;
//Play Button
playBtn.addEventListener("click", function(){
    if(started == false){
        started = true;

        levelUp();
    }
})

let gameSeq = [];
let userSeq = [];
let colors = ["red", "green", "yellow", "blue"];
let level = 0;

// Highest score
let highestScore = 0;
highestScr.innerHTML = `Highest Score : <b>${highestScore}<b>`;


//Flash Button
function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    }, 200);
}

//Level up function
function levelUp(){
    userSeq = [];
    level++;
    messegeOrLevel.innerHTML = `Level ${level}`;
    
    let randIdx = Math.floor(Math.random() * 4);
    let randColor = colors[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);

    gameSeq.push(randColor);
    console.log(gameSeq);
    
    btnFlash(randBtn);
}

// Color Button press
let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click", btnPress);
}

function btnPress() {
    let btn = this;
    btnFlash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1);
    
}


// Check Ans
function checkAns(idx){

    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp, 1000);
        }
    } else{
        messegeOrLevel.innerHTML = `GAME OVER! Your score was ${level} <br> Press start Button to play the game`;
        body.style.backgroundColor = "red";
        setTimeout(function(){
            body.style.backgroundColor = "white";
        }, 150)
        reset();
    }
    
}


//Reset game
function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    //Highest score print
    if(highestScore < level){
        highestScore = level;
        highestScr.innerHTML = `Highest Score : <b>${highestScore}<b>`;
    }
    level = 0;
}


