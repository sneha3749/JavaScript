//Ex-1 function executing and return value

function greet() {
    console.log(`Hello, World! welcome to JS`);
}

//Ex-2 function calling and return value

function addition(n1, n2) {
    return n1 + n2;
}
let result1 = addition(10, 100);
console.log(`The addition of two no's: ${result1}`);

//Ex-2 function calling and return value

function addition(n1, n2) {
    return n1 + n2;
}
let result2 = addition(10, 100);
console.log(`The addition of two no's: ${result2}`);

//Ex-3 function with string-interpolation
function greetUser(username, age) {
    console.log(`\"Hello ${username}, you are ${age} years old. Welcome!\"`);
}
greetUser("Santhosh", 12);

//Ex-5 function to cube and return
function findCube(number) {
    let cube;
    cube = number * number * number;
    return cube;
}
let cubeofValue = findCube(5);
console.log(`The Cube of given value is: ${cubeofValue}`);

//Ex-6 function to concatenate fname,mname & lname and return
function getEmailId(firstName, lastName, domain) {
    let email;
    email = firstName + '.' + lastName + ' @ ' + domain;
    return email;
}
let emailId = getEmailId("ritesh", "nag", "gmail.com");
console.log(`The Email Id is: ${emailId}`);

//Ex-7 function to calculate SI and return
function calculateSimpleInterest(principal, rate, time) {
    let simpleInterest = principal * rate * time / 100;
    return simpleInterest;
}
let simpleInterest = calculateSimpleInterest(50000, 15, 2);
console.log(`The Amount of Simple Interest : ${simpleInterest}`);

//Ex-8 for more than one return value
function arithemetic(n1, n2) {
    let add = n1 + n2;
    let sub = n1 - n2;
    return { add, sub };  // two values return
}

let res = arithemetic(10, 20);
console.log(res);               // 1st way to call the func

let result = arithemetic(10, 20);
console.log(`The addition is: ${result.add} \n The subtraction is: ${result.sub}`);   // 2nd way way to call the func

let { add, sub } = arithemetic(10, 20);
console.log(`The additon: ${add}, The subtraction:${sub}`);  // **  prefer - 3rd way to call the func **

function marks(social, science, maths) {
    let totalMarks = social + science + maths;
    let avg = totalMarks / 3;
    return { totalMarks, avg };
}

let { totalMarks, avg } = marks(90, 95, 99);
console.log(`The Total Marks: ${totalMarks} \n The average: ${avg}`);

//Ex-1 Default Arguments - these are defined last (after mandatory arguments)
function multiplication(n1, n2, n3 = 1, n4 = 1)   //n1,n2 are mandatory args, n3,n4 default args
{
    mul = n1 * n2 * n3 * n4;
    console.log(`The Multiplication with 2 args: ${mul}`);
}

multiplication(5, 6);  // mandatory args
multiplication(4, 5, 2); // 2-mandatory args, another argument replaced the default arg
multiplication(3, 2, 5, 4); //2-mandatory args, 2 args replace the default args

//Ex-2
// prdname,price,quantity - mandaory args, remaining - default args

function totalBillCaluculation(prodname, price, quantity, discount = 10, gst = 18, deliveryBill = 50, platFormFee = 100) {
    let totalPrice = price * quantity;
    let discountAmt = discount * totalPrice / 100;
    let afterDiscount = totalPrice - discountAmt;
    let taxAmt = afterDiscount * gst / 100;
    let netAmt = afterDiscount + taxAmt + deliveryBill + platFormFee;
    return { totalPrice, discountAmt, afterDiscount, taxAmt, netAmt };
}

let { totalPrice, discountAmt, afterDiscount, taxAmt, netAmt } = totalBillCaluculation("Iphone", 5000, 3);

console.log(` \n Total Price \t\t: ${totalPrice} \n Discount Amount \t: ${discountAmt} \n After Discount \t: ${afterDiscount} \n Tax Amount \t\t: ${taxAmt} \n Net Amount \t\t: ${netAmt}`);

// 12/10/25 - perform add,sub,mul, div,mod operations

function arithmetic(operatoin) {
    let n1 = parseInt(document.getElementById("num1").value);
    let n2 = parseInt(document.getElementById("num2").value);
    let res = 0;
    let op = operatoin;

    if (isNaN(n1) || isNaN(n2)) {
        document.getElementById("msg").innerHTML = "Both values must be numbers only!";
        return;
    }
    else {
        switch (op) {
            case 'add':
                res = n1 + n2;
                break;
            case 'sub':
                res = n1 - n2;
                break;
            case 'mul':
                res = n1 * n2;
                break;
            case 'div':
                if (n2 == 0) {
                    document.getElementById("msg").innerHTML = " Cannot divide by zero"
                    return;
                }
                res = n1 / n2;
                break;
            case 'mod':
                res = n1 % n2;
                break;
        }
    }
    document.getElementById("result").value = res;
}

/*
//Ex-1 on eval() function
let expression = "10+20*2"; //50
let result3 = eval(expression);
alert(result3);

//Ex-2 on eval() function
let inputExpression = ("Enter a math expression(eg., 20+20*2);");
let result4 = eval(inputExpression);
alert("Result:", result4);

// "use strict" mode is used to enable strict mode of code
//Case-1: without keyword
"use strict"
empName = "ritesh";
console.log(empName);

//case-2: No Two variables should not have same
useStrict
function add1(k, k) {
    let res = k + k;
    return res;
}
console.log(add1(10, 50));

//case-3: Restricts usage of reserved keywords
"use strict";
let public = 10;
console.log(public);
*/
