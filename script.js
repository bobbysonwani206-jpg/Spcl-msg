const startPage = document.getElementById("startPage");
const proposalPage = document.getElementById("proposalPage");
const successPage = document.getElementById("successPage");

const yourName = document.getElementById("yourName");
const theirName = document.getElementById("theirName");

const fromName = document.getElementById("fromName");
const proposalText = document.getElementById("proposalText");
const loveNames = document.getElementById("loveNames");

const buttonArea = document.getElementById("buttonArea");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const hearts = document.getElementById("hearts");
const petals = document.getElementById("petals");

let noCount = 0;
let yesScale = 1;

const noMessages = [
    "Please? 🥺",
    "Think Again ❤️",
    "Pretty Please 🌹",
    "Don't Break My Heart 💔",
    "I'm Waiting 😭",
    "Still No? 🥹",
    "Last Chance 😭",
    "You're So Mean 😭",
    "Click Yes Instead ❤️"
];

// ---------- START ----------

function startProposal(){

    if(
        yourName.value.trim()==="" ||
        theirName.value.trim()===""
    ){
        alert("Please enter both names ❤️");
        return;
    }

    startPage.classList.add("hidden");
    proposalPage.classList.remove("hidden");

    fromName.innerHTML = "From " + yourName.value + " ❤️";

    loveNames.innerHTML =
        yourName.value + " ❤️ " + theirName.value;

    typeWriter(
        "Dear " +
        theirName.value +
        ",\n\nWill You Be Mine Forever? ❤️"
    );

}

// ---------- TYPEWRITER ----------

function typeWriter(text){

    proposalText.textContent="";

    let i=0;

    function type(){

        if(i<text.length){

            proposalText.textContent += text.charAt(i);

            i++;

            setTimeout(type,45);

        }else{

            setTimeout(function(){

                buttonArea.classList.remove("hidden");

            },500);

        }

    }

    type();

}

// ---------- HEARTS ----------

function createHeart(){

    const heart=document.createElement("span");

    const emojis=["❤️","💕","💖","💗"];

    heart.innerHTML=
        emojis[Math.floor(Math.random()*emojis.length)];

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=
        (18+Math.random()*18)+"px";

    heart.style.animationDuration=
        (5+Math.random()*3)+"s";

    hearts.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },8000);

}

setInterval(createHeart,400);

// ---------- PETALS ----------

function createPetal(){

    const petal=document.createElement("span");

    petal.innerHTML="🌸";

    petal.style.left=Math.random()*100+"vw";

    petal.style.fontSize=
        (18+Math.random()*15)+"px";

    petal.style.animationDuration=
        (6+Math.random()*3)+"s";

    petals.appendChild(petal);

    setTimeout(()=>{
        petal.remove();
    },8000);

}

setInterval(createPetal,900);
// ---------- NO BUTTON ----------

function moveNo(){

    noCount++;

    // First tap: don't move
    if(noCount === 1){
        return;
    }

    // Grow YES button
    yesScale += 0.15;
    yesBtn.style.transform = `scale(${yesScale})`;

    // Funny messages after 5th click
    if(noCount >= 5){
        noBtn.innerHTML =
        noMessages[(noCount - 5) % noMessages.length];
    }

    // Random position
    const maxX = window.innerWidth - noBtn.offsetWidth - 20;
    const maxY = window.innerHeight - noBtn.offsetHeight - 20;

    noBtn.style.position = "fixed";
    noBtn.style.left = Math.random() * maxX + "px";
    noBtn.style.top = Math.random() * maxY + "px";
}

noBtn.addEventListener("mouseover", moveNo);
noBtn.addEventListener("click", moveNo);

noBtn.addEventListener("touchstart", function(e){
    e.preventDefault();
    moveNo();
});

// ---------- YES BUTTON ----------

yesBtn.addEventListener("click", function(){

    proposalPage.classList.add("hidden");
    successPage.classList.remove("hidden");

    createConfetti();

});

// ---------- CONFETTI ----------

function createConfetti(){

    for(let i=0;i<180;i++){

        const confetti=document.createElement("div");

        confetti.style.position="fixed";
        confetti.style.left=Math.random()*100+"vw";
        confetti.style.top="-20px";

        confetti.style.width="8px";
        confetti.style.height="15px";

        confetti.style.background=
        `hsl(${Math.random()*360},100%,60%)`;

        confetti.style.transform=
        `rotate(${Math.random()*360}deg)`;

        confetti.style.transition="4s linear";

        document.body.appendChild(confetti);

        setTimeout(()=>{

            confetti.style.top="110vh";

            confetti.style.transform=
            `rotate(${720+Math.random()*360}deg)`;

        },20);

        setTimeout(()=>{
            confetti.remove();
        },4200);

    }

}

// ---------- REPLAY ----------

function restart(){

    location.reload();

}