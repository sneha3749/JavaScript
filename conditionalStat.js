//Ex:1 on if-else
function evenOrOdd() {
    let num = parseInt(document.getElementById("num").value);
    if (num % 2 == 0)
        alert(`The given number is Even`);
    else
        alert(`The given number is Odd`);
}

//Ex:2 on if-else
function login() {
    let uname = document.getElementById("uname").value;
    let pwd = document.getElementById("pwd").value;
    if (uname == "Ritesh" && pwd == "Ritesh@444")
        alert(`login success ${uname}`);
    else
        alert(`check the credentials`);
}

//Ex:1 on else-if
function checkNumber() {
    let n1 = document.getElementById("n1").value;
    let n2 = parseInt(n1);
    if (n1 == "" && isNaN(n2)) {
        alert(`please enter valid Number`);
        return;
    }
    else if (n2 > 0)
        alert(`The given number ${n2} is Positive Number`);
    else if (n2 < 0)
        alert(`The given number ${n2} is Negative Number`);
    else
        alert(`Number is 0`);
}

//Ex:2 on else-if
function visit() {
    let city = document.getElementById("city").value;
    if (city == "") {
        alert(`please enter City Name`);
        return;
    }
    else if (city == "Bezawada" || city == "Vijayawada")
        alert(`Visit Durga Temple`);
    else if (city == "Vizag" || city == "Visakhapatnam")
        alert(`Visit Rishi Konda Beach`);
    else if (city == "Hyderabad" || city == "Secunderabad")
        alert(`Visit Charminar`);
    else
        alert(`Check the City Name`);
}

//Ex:1 on switch by using onChange()
function orderTiffin() {
    let item = document.getElementById("item").value;
    switch (item) {
        case "1": document.getElementById("order").innerHTML = "You are ordered <b> Idly </b>! please wait!";
            break;
        case "2": document.getElementById("order").innerHTML = "You are ordered <b> Dosa </b>! please wait!";
            break;
        case "3": document.getElementById("order").innerHTML = "You are ordered <b> Puri </b>! please wait!";
            break;
        case "4": document.getElementById("order").innerHTML = "You are ordered <b> Uttappam </b>! please wait!";
            break;
        case "5": document.getElementById("order").innerHTML = "You are ordered <b> Vada </b>! please wait!";
            break;
        default: document.getElementById("order").innerHTML = "Please select Breakfast!";
            break;
    }

}

//Ex:2 on switch by using onChange()
function quizLevel() {
    let item = document.getElementById("level").value;
    let message;
    switch (item) {
        case "Easy":
            message = "Sarting Easy Level! warm up & play nice!";
            break;
        case "Medium":
            message = "Starting Medium Level! Sharpen your mind!";
            break;
        case "Hard":
            message = "Starting Hard Level! play with analytical mind!";
            break;
        default:
            message = "Invalid Level";
            break;
    }
    document.getElementById("result").innerHTML = message;

}
