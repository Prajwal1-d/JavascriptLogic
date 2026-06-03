const prompt = require("prompt-sync")();

let hours = Number(
    prompt("Enter hour: ")
);

let min = Number(
    prompt("Enter min: ")
);

function setAlarm(hours, min){

    const now = new Date();

    console.log("Current Time:", now);

    const AlarmDate = new Date();

    AlarmDate.setHours(hours);
    AlarmDate.setMinutes(min);
    AlarmDate.setSeconds(0);

    console.log("Alarm Time:", AlarmDate);

    const Difference = AlarmDate - now;

    console.log("Difference:", Difference);

    if(Difference < 0){

        console.log(
            "Time should be after current time"
        );

        return;
    }

    setTimeout(() => {

        console.log("⏰ Time's up! Wake up!");

    }, Difference);
}

setAlarm(hours,min);