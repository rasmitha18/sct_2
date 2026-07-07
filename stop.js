let hour=document.getElementById("hour");
let minute=document.getElementById("minute");
let second=document.getElementById("second");

let startbtn=document.getElementById("start");
let stopbtn=document.getElementById("stop");
let resetbtn=document.getElementById("reset");
let lapbtn=document.getElementById("lapbtn");

let laplist=document.getElementById("laplist");

let Hour=0;
let Minute=0;
let Second=0;   
let Timer=null;
let lapcount=0;
let flag=false;

function updateDisplay(){
    hour.textContent=Hour<10?"0"+Hour:Hour;
    minute.textContent=Minute<10?"0"+Minute:Minute;
    second.textContent=Second<10?"0"+Second:Second;
}   

function updateTime(){
    Second++;
    if(Second===60){
        Second=0;
        Minute++;
        if(Minute===60){
            Minute=0;
            Hour++;
        }
    }
    updateDisplay();
}

start.addEventListener("click",function () {
    if(!flag) {
        Timer=setInterval(updateTime,1000);
        flag=true;
    }
});

pause.addEventListener("click",function () {
    clearInterval(Timer);
    flag=false;
});

reset.addEventListener("click",function () {
    clearInterval(Timer);
    Hour=0;
    Minute=0;
    Second=0;
    updateDisplay();
    laplist.innerHTML="";
    lapcount=0;
    flag=false;
});

lapbtn.addEventListener("click", () => {
    if (!flag) return;

    lapcount++;

    const li = document.createElement("li");

    li.textContent =  `Lap ${lapcount} - ${Hour.toString().padStart(2,"0")}:${Minute.toString().padStart(2,"0")}:${Second.toString().padStart(2,"0")}`;
    laplist.prepend(li);
});    
updateDisplay();