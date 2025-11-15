
//ex-1 on closures
function calculate(x) {
    let multiplexer = 3;
    return function (y) {
        let res = (x + y) * 3;
    }
}
let outerFunc = calculate(5);
let result = outerFunc(10);
console.log(`The result is:${result}`);

//ex-2 on closures
function multiplication(x) {
    let mul = 2 * x;  //10
    let a = 4;
    return function addition(y) {
        let add = (y + mul) * a;  //(10+10)*4=80
        return function subtraction(z) {
            return a + (add - z) // 4+80-20 =64
        }
    }
}

let mul1 = multiplication(5); // outerfunctioin calling, x=5
let add1 = mul1(10); // y= 10
let sub1 = add1(20); // z=20
console.log("Final Result: " + sub1); // 64
document.writeln("Final Result: " + sub1); //64
