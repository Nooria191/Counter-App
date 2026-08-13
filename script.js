
let count = 0;

const counter = document.getElementById("count");

function updateCounter(){

counter.innerHTML = count;

counter.style.transform = "scale(1.2)";
counter.style.boxShadow = "0 0 35px rgba(56, 189, 248, 0.9), 0 0 60px rgba(167, 139, 250, 0.75)";

setTimeout(()=>{

counter.style.transform="scale(1)";
counter.style.boxShadow = "0 0 28px rgba(56, 189, 248, 0.7), 0 0 52px rgba(96, 165, 250, 0.6)";

},150);

}

function increase(){

count++;

updateCounter();

}

function decrease(){

count--;

updateCounter();

}

function reset(){

count=0;

updateCounter();

}

function resetCounter(){

reset();

}