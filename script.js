
let hour = document.getElementById('hour');

let seconds = document.getElementById('seconds');
let minutes = document.getElementById('minutes');
let milliseconds = document.getElementById('milliseconds');
let start = document.getElementById('start');
let clear = document.getElementById('clear');
let stop = document.getElementById('stop');

let result = document.getElementById('result');


let laps = [];
let hour1 = 0;
let minutes1 = 0; 
let seconds1 = 0;
let milliseconds1 = 0;

let times;
let pause = false;
let pausedd = false;
let Startagain = false;
let position = 1;


start.addEventListener('click', timer);
stop.addEventListener('click', buttonpause);

clear.addEventListener('click', laps1);



function timer() {
 
 
 if (!Startagain) {
    
    Startagain = true;
    start.textContent = 'Reset';
    start.style.backgroundColor = 'rgb(220, 53, 69)';
let milliseconds1 = 0;
        times = setInterval(() => {
            hour.textContent = hour1;
            seconds.textContent = seconds1;
            minutes.textContent = minutes1;
            milliseconds.textContent = milliseconds1.toString().charAt(0);

            if (!pause) {
            milliseconds1+= 100;
            console.log(milliseconds1);
            if (1000 === milliseconds1) {
                milliseconds1 = 0;
                seconds1 += 1;
            }
            if (60 === seconds1) {
            seconds1 = 0;
                minutes1 += 1;
            }
            
            if (60 === minutes1) {
                minutes1 = 0;
                hour1 += 1;
            }
            }

            }, 100);
        }

    else{
        hour1 = 0;
        minutes1 = 0; 
            
        seconds1 = 0;
        milliseconds1 = '0';
        hour.textContent = '0';
        seconds.textContent = '0';
        minutes.textContent = '0';
        milliseconds.textContent = '0';
        start.textContent = 'Start';
        
        Startagain = false;
        clearInterval(times);
        result.innerHTML = " "; 
        laps = [];
        position = 1;
        start.style.backgroundColor = 'rgb(40, 167, 69)';

    }
 }



 function laps1() {
    let timebeat = `${position}) <b>Hours: </b>${hour1}  <b>Minutes: </b>${minutes1}  <b>Seconds: </b>${seconds1}  <b>Milliseconds: </b>${milliseconds1}`;
    
    laps.push(timebeat);
    position += 1;
    result.innerHTML = " "; 
    for (let i = 0; i < laps.length; i++) {
        result.innerHTML += `<div>${laps[i]}</div>`;
        
    }
 }


function buttonpause() {

    if (!pausedd) {
        pause = true;
        pausedd = true;
        stop.textContent = 'Resume';
        stop.style.backgroundColor = 'rgb(23, 162, 184)';
    }
    else{
        pausedd = false;
        pause = false;
        stop.textContent = 'Pause';
        stop.style.backgroundColor = 'red';
    }
  

   
}
