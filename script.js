const DayBox = document.querySelector("#day");
const Clock = document.querySelector("#clock");
const Dates = document.querySelector("#date");
const Greet = document.querySelector("#greet");
const session = document.querySelector("#session");

const Toggle = document.querySelector("#toggle");

let is24hour = false;

setInterval (() => {
    const now = new Date();
    
    let hour = now.getHours();
    let minutes = now.getMinutes();
    let secound = now.getSeconds();
    let date = now.getDate();
    let month = now.getMonth() + 1;
    let year = now.getFullYear();

    let dayIndex = now.getDay();
    const days = ["sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    DayBox.innerText = days[dayIndex];

    if(hour < 12) Greet.innerText = "Good Morning ☀️";
    else if(hour < 17) Greet.innerText = "Good Afternoon 🌤️";
    else if(hour < 19) Greet.innerText = "Good Evening 🌆";
    else if(hour > 4) Greet.innerText = "Good Night 🌙";

    
    if(hour >= 12) session.innerText = "PM";
    
    let displayhours = hour;
    if(is24hour){
        displayhours = hour % 12;
        displayhours = displayhours ? displayhours : 12; 
    }

    displayhours = displayhours.toString().padStart(2, "0");
    minutes = minutes.toString().padStart(2, "0");
    secound = secound.toString().padStart(2, "0");
    date =  date.toString().padStart(2, "0");
    month = month.toString().padStart(2, "0");

    Clock.innerText = is24hour 
    ?`${displayhours}:${minutes}:${secound}`
    :`${displayhours}:${minutes}:${secound}`;

    Dates.innerText = `${date} / ${month} / ${year}`;

    Toggle.addEventListener("click", () => {
        is24hour = !is24hour;
    });

},1000);
    