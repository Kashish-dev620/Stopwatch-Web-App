const hours =
document.getElementById("hours");
const minutes =
document.getElementById("minutes");
const seconds =
document.getElementById("seconds");
const milli =
document.getElementById("milli");
const laplist =
document.getElementById("laplist");

 const StartBtn =
 document.getElementById("Start");
  const PauseBtn =
 document.getElementById("Pause");
  const ResetBtn =
 document.getElementById("Reset");
  const LapBtn =
 document.getElementById("Lap");

 let hr = 0;
 let min = 0;
 let sec = 0;
 let ms= 0;
 let timer =null;

let getHr = "00";
let getMin = "00";
let getSec = "00";
let getMilli = "000";

 let lapCount= 1;

 StartBtn.addEventListener("click",function(){
    if (timer !==null){
        clearInterval(timer);
    }
    timer = setInterval(runStopwatch,10);
 });

 function runStopwatch(){
    ms++;
    if(ms == 100){
        ms = 0;
        sec++;
    }
    if(sec == 60){
        sec=0;
        min++;
    }
    if(min == 60){
        min=0;
        hr++;
    }
    getMilli= ms;
    getSec= sec;
    getMin= min;
    getHr =hr;
    if (ms < 10){
        getMilli= "0" + ms;
    }
    if(sec < 10){
        getSec= "0" + sec;
    }
     if(min < 10){
        getMin= "0" + min;
    }
 if(hr < 10){
        getHr= "0" + hr;
    }
document.getElementById("hours").innerHTML = getHr;
document.getElementById("minutes").innerHTML = getMin;
document.getElementById("seconds").innerHTML = getSec;
document.getElementById("milli").innerHTML = getMilli;
}
PauseBtn.addEventListener("click",function(){
    clearInterval(timer);
});
LapBtn.addEventListener("click",function(){
    let li =
    document.createElement("li");
    li.innerHTML=
    "Lap" + lapCount + " : "+
    getHr +" : "+
    getMin +" : "+
    getSec +" : "+
    getMilli;

    laplist.appendChild(li);
    lapCount++;

});

ResetBtn.addEventListener("click",function(){
    clearInterval(timer);
    hr = 0;
    min = 0;
    sec = 0;
    ms = 0;

    hours.innerHTML = "00";
    minutes.innerHTML ="00";
    seconds.innerHTML ="00";
    milli.innerHTML ="000";

    laplist.innerHTML = "";
lapCount = 1;
});



