
// 🎀 Start Mission

function startMission(){

    document.body.style.animation="fadeOut 0.8s";

    setTimeout(()=>{

        window.location.href="game.html";

    },800);

}



// 😾 Funny angry button

function stillMad(){

    let button=document.querySelector(".mad");

    alert(
    "😿 Kitty says: Nooo wait! I prepared cookies 🍪 and hugs 🤗"
    );


    if(button){

        button.innerHTML="🥺 Okay maybe smile?";

    }

}



// 💗 Floating hearts (optimized phone)

function createHeart(){


    let heart=document.createElement("div");


    heart.innerHTML="💗";


    heart.style.position="fixed";


    heart.style.left=
    Math.random()*100+"vw";


    heart.style.bottom="-40px";


    heart.style.fontSize=
    (20 + Math.random()*25)+"px";


    heart.style.animation=
    "float 5s linear";


    heart.style.pointerEvents="none";


    document.body.appendChild(heart);



    setTimeout(()=>{

        heart.remove();

    },5000);


}


// Only create hearts on main pages

if(document.querySelector(".stars")){

    setInterval(createHeart,1200);

}




// Fade animation

let style=document.createElement("style");


style.innerHTML=`

@keyframes fadeOut{

from{

opacity:1;

}

to{

opacity:0;

transform:scale(.8);

}

}

`;


document.head.appendChild(style);





// ❤️ GAME


let gameScore=0;


let gameBox=document.getElementById("gameBox");



if(gameBox){


let heartMaker=setInterval(()=>{


let heart=document.createElement("div");


heart.className="gameHeart";


heart.innerHTML="❤️";


heart.style.left=
Math.random()*85+"%";



gameBox.appendChild(heart);



heart.onclick=function(){


gameScore++;


document.getElementById("score")
.innerHTML=gameScore;



heart.remove();



if(gameScore>=10){


clearInterval(heartMaker);



document.getElementById("gameMessage")
.innerHTML=
"🎉 YOU DID IT!! 🎉<br>Kitty is happy again 💗";



document.querySelector(".kitty")
.classList.add("win");



setTimeout(()=>{

window.location.href="surprise.html";

},2500);



}


}




setTimeout(()=>{

heart.remove();

},4000);



},800);



}




// Back button


function goBack(){

window.location.href="index.html";

}





// 🎁 Open Gift


function openGift(){


let letter=document.getElementById("letter");


if(letter){


letter.innerHTML=`

💌 Dear You 💌

<br><br>

I know I made a mistake 🥺

<br>

But your smile means a lot to me 💗

<br>

Thank you for being special 🌸

<br><br>

Can we start again? 🎀

`;


createConfetti();


}


}




// 🎉 Confetti


function createConfetti(){


for(let i=0;i<35;i++){


let item=document.createElement("div");


item.className="confetti";


item.innerHTML=
["💗","✨","🌸","⭐"]
[Math.floor(Math.random()*4)];



item.style.left=
Math.random()*100+"vw";



item.style.animationDelay=
Math.random()*2+"s";



document.body.appendChild(item);



setTimeout(()=>{

item.remove();

},3000);


}


}




// 💗 Forgive button


function forgive(){


let screen=document.getElementById("finalScreen");


if(screen){


screen.style.display="flex";


createHearts();


}


}




// 💕 Final hearts


function createHearts(){


for(let i=0;i<40;i++){


let heart=document.createElement("div");


heart.className="magicHeart";


heart.innerHTML=
["💗","❤️","✨","🌸"]
[Math.floor(Math.random()*4)];



heart.style.left=
Math.random()*100+"vw";



heart.style.bottom="0px";



heart.style.animationDelay=
Math.random()*2+"s";



document.body.appendChild(heart);



setTimeout(()=>{

heart.remove();

},3000);



}


}