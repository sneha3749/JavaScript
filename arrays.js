//Assignment-2: Take array, 1) print sum of all elements 2) print even no's indexes 3) print sum of 2-5 no's

let list = [10, 20, 30, 40, 50, 60];
let sum = 0;
//to print sum of all
for (let ls of list) {
    sum = sum + ls;
}
console.log(`The sum of Array elements is: ${sum}`);
// to print even no's indexes
console.log(`The even numbers indexes are:`);
for (let index in list) {
    if (index % 2 == 0)
        console.log(list[index]);
}
// to print sum of 2-5 no's
sum = 0;
for (let k = 2; k < list.length; k++) {
    sum = sum + list[k];
}
console.log(`The sum of 2-5 Array elements is: ${sum}`);

//add elements at last in an array by push()
let numbers = [10, 20, 30, 40, 50];
numbers.push(80);
numbers.push(90, 100);
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}

//remove elements at last index of an array by pop()
//for
numbers.pop(); // at a time single element only deleted from last
numbers.pop();
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}

//shift() -  it is used to remove an element from starting index
//for-of
let colors = ["green", "yellow", "white", "red"];
colors.shif
console.log(`After shift:`);
for (let color of colors)
    console.log(color);

//unshift() - it is used to add an element from starting index of an array
//for-in
colors.unshift("blue");
colors.unshift("pink", "gray");
console.log(`After unshift:`);
for (let index in colors)
    console.log(colors[index]);

// splice() - to delete elements at particular index
let ids = [10, 11, 12, 13, 14, 15, 16, 17, 18];
ids.splice(2, 2);  // from 2nd index remove 2 elements
for (let id of ids)
    console.log(id);

ids.splice(2, 3); // from 2nd index remove 3 elements
for (let id of ids)
    console.log(id);

ids.splice(2, 0, 1) // from 2nd index, removes- 0 element, add 1- at 2nd index
for (let id of ids)
    console.log(id);


ids.splice(3, 1, 5) // from 3nd index, removes- 1 element, add 5- at 2nd index
for (let id of ids)
    console.log(id);

//not-done
//slice() - to returns sub array
let marks = [95, 98, 96, 97, 95, 99, 93, 92];
for (let mark of marks)
    console.log(mark);

console.log(`slice 3,2:`)
let slicedArray = marks.slice(3, 2)
//for (let sa of slicedArray)
console.log(slicedArray);

// join()
//ex-1 on join
let address = ['Ameerpet', 'near satyam', "TG", "500018"];
let finalAddress = address.join(', ');
console.log(finalAddress);

//ex-2 on join
let locations = ['myApp', '.Net', "sample.txt"];
let finalLocation = locations.join("/");
console.log(finalLocation);

//indexOf()
console.log(`The index is:`, locations.indexOf(".Net"));

//merging
//1.merging by using concat - on existing arrays only, we can't add new elements
let A = [1, 2, 3];
let B = [10, 20, 30];
let C = A.concat(B);
console.log(C);

//2.merging by using spread(...) operator - in this we can add new elements also
let X = [11, 12, 13];
let Y = [10, 20, 30];
let Z = [...X, 14, 15, ...Y, 40, 50];
console.log(Z);

//Assignment-2
//passing values to function from array

function add(n1, n2, n3) {
    let addition = n1 + n2 + n3;
    return addition;
}
let marks1 = [90, 95, 96];
let sum1 = add(marks1[0], marks1[1], marks1[2]);
console.log(`The sum of marks:${sum1}`);



