//Ex-1 Anonymous Functions

let add = function (x, y) {
    return x + y;
}
let addition = add(10, 90);
console.log(`The Addition is:${addition}`);
document.writeln("Addition:" + addition);

//Arrow functions

//setTimeout() function
setTimeout(() => console.log("Good Morning"), 10000);

//Ex-1 setInterval & clearInterval

let count = 0;
let intervalId = setInterval(() => {
    console.log("Good evening!");
    count++;
    if (count == 10)
        clearInterval(intervalId);
}, 1000);

//Ex-2 setInterval & clearInterval
let timeLeft = 30;
let timeInterval = setInterval(() => {
    timeLeft--;
    if (timeLeft == 0) {
        console.log("Time out! exam submitted");
        clearInterval(timeInterval)
    }
}, 1000);

let orderTime = 10;
let orderInterval = setInterval(() => {
    orderTime--;
    if (orderTime == 0) {
        console.log("Your Order was Confirmed!");
        clearInterval(orderInterval);
    }
}, 1000);





