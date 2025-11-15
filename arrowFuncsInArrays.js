
//Arrow Functions in Arrays
//forEach
let prices = [89, 66, 34, 56, 78];
prices.forEach(price => console.log(price));
//prices.forEach(price => document.writeln(price));

let names = ["Ritesh", "Santosh", "NarasimhaRaju", "Nanaji"];
names.forEach(name => console.log(name))

//iterating array elements with index
names.forEach((name, index) => console.log(name, index))
//map function
let marks = [89, 66, 44, 42, 48, 56, 78];
//add 2 marks for every ele
console.log('for all - add + 2:');
marks.map(mark => mark + 2)
    .forEach(mark => console.log(mark));
//add 2 marks, for <50 only
console.log('< 50 marks - add + 5:');
marks.filter(mark => mark <= 50)
    .map(mark => mark + 5)
    .forEach(mark => console.log(mark));
//add 10 marks for all, and filter <50 only
console.log('ad+10 & filter < 50 marks:');
marks.map(mark => mark + 1)
    .filter(mark => mark <= 50)
    .forEach((mark) => console.log(mark));
//filter evens-square it
console.log('filter evens & square it:')
let numbers = [8, 6, 3, 5, 4];
numbers.filter(number => (number % 2 == 0))
    .map(number => (number * number))
    .forEach(number => console.log(number));
//filter names end with 'a' & convert to UPPER
let names1 = ["Ritesh", "Santosh", "NarasimhaRaju", "Nanaji"];
names1.filter(name1 => name1.endsWith('h'))
    .map(name1 => name1.toUpperCase(name1))
    .forEach(name1 => console.log(name1));
//filter names starts with 'java' & find lenghts of all names
let courses = ["java", "javascript", ".Net", "javacore", "Python"];
courses.filter(course => course.startsWith('java'))
    .map(course => course.length)
    .forEach(course => console.log(course));

//reduce() function
//take salaries - filter salary<10k + 500 and print total salaries amount
console.log('salary < 10k + 500:')
let salaries = [8000, 6000, 13000, 20000, 5000];
let totalSalaries = salaries.filter(salary => salary < 10000)
    .map(salary => salary + 500)
    .reduce((s1, s2) => s1 + s2);
console.log('total salaries:' + totalSalaries);

//every() & some()
console.log('all are Evens or not:')
let numbers1 = [8, 6, 3, 5, 4];
let allEvens = numbers1.every(number1 => number1 % 2 == 0)
console.log('All Evens:' + allEvens);
let oddPresent = numbers1.some(number1 => number1 % 2 != 0)
console.log('Atleast one Odd:' + oddPresent);

//flat()
console.log('flat():');
let numbers2 = [[5, 6], [7, 8], [9, 10, 11]];
console.log(numbers2.flat());
//flat(2)
console.log('flat():');
let numbers3 = [[5, 6], [7, 8], [9, [10, 11]]];
console.log(numbers3.flat());
console.log('for total flat:');
console.log(numbers3.flat(2));
//flat(infinity)
let numbers4 = [[5, 6], [7, [1, 2], 8], [9, [10, [11, 12]]]];
console.log('for total flat - flat(infinity):');
console.log(numbers4.flat(Infinity));

// Array of Objects
const users = [
    { name: "NarasimhaRaju", age: 42, gender: "Male" },
    { name: "Nanaji", age: 40, gender: "Male" },
    { name: "Ritesh", age: 17, gender: "Male" },
    { name: "Santosh", age: 11, gender: "Male" },
    { name: "Mohana", age: 52, gender: "Female" },
    { name: "Lakshmi", age: 40, gender: "Female" },
    { name: "Tripura", age: 8, gender: "Female" },
    { name: "Manikarnika", age: 10, gender: "Female" },
    { name: "Sougandhika", age: 12, gender: "Female" },
]
// Examples on filter()
//filtered the users age<20
console.log('users age<20:')
const belowAge = users.filter(user => user.age < 20);
console.log(belowAge);

//filtered the female users
console.log('female Users:')
const females = users.filter(user => user.gender == "Female");
console.log(females);

//filtered the major males
console.log('Major Male Users:')
const majorMales = users.filter(user => user.gender == "Male" && user.age >= 18);
console.log(majorMales);

//filtered the minor females
console.log('Minor Female Users:')
const minorFemales = users.filter(user => user.gender == "Female" && user.age < 18);
console.log(minorFemales);

//Ex-2 : filter() on array of objects
const products = [
    { name: "Paneer", price: 120, quantity: 1, weight: 250, category: "Veg" },
    { name: "Chicken", price: 200, weight: 500, quantity: 1, category: "NV" },
    { name: "Fish", price: 250, weight: 500, quantity: 1, category: "NV" },
    { name: "Mushroom", price: 100, weight: 250, quantity: 1, category: "Veg" },
    { name: "Mutton", price: 400, weight: 250, quantity: 1, category: "NV" },
    { name: "Egg", price: 50, weight: 250, quantity: 2, category: "NV" },
    { name: "MutterPaneer", price: 100, weight: 250, quantity: 1, category: "Veg" },
    { name: "Potato", price: 80, weight: 500, quantity: 1, category: "Veg" },
    { name: "PalakPaneer", price: 120, weight: 500, quantity: 1, category: "Veg" },
]

//filtered the veg
console.log('veg:')
const veg = products.filter(product => product.category == "Veg");
console.log(veg);

//filtered the Nov-veg
console.log('Non-veg:')
const nonVeg = products.filter(product => product.category == "NV");
console.log(nonVeg);

//filtered the price b/w 100-200
console.log('price b/w 100-200:')
const price = products.filter(product => product.price >= 100 && product.price <= 200);
console.log(price);

//find product by name
console.log('find product by name:')
const byName = products.filter(product => product.name == "Chicken");
console.log(byName);

//all product names
console.log('all product names:')
const allNames = products.map(product => product.name);
console.log(allNames);

//all products have category veg
console.log('all products have veg:')
const vegCategory = products.map(product => product.category.includes("Veg"));
console.log(vegCategory);

//price>150
console.log('product price>150:')
const productPrice = products.some(product => product.price > 150);
console.log(productPrice);

//8: increase all veg products by 1
console.log('veg products by 1:')
const vegQunatity = products.filter(product => product.category == "Veg")
    .map(product => product.quantity + 1);
console.log(vegQunatity);

//9: total weight of NV
console.log('total weight of NV:')
const nvWeight = products.filter(product => product.category == "NV")
    .map(product => product.quantity)
    .reduce((w1, w2) => w1 + w2);
console.log(nvWeight);

//10: names to UPPER case 
console.log('names to UPPER case:')
const upperNames = products.map(product => product.name.toUpperCase(product.name))
console.log(upperNames);

//11: all names to one string 
console.log('all names to one string:')
const namesString = products.map(product => product.name)
let stringName = namesString.join(',');
console.log(stringName);

//12: calculate total quantity of all products
console.log('total quantity of all products:')
const totalWeight = products.map(product => product.quantity)
    .reduce((w1, w2) => w1 + w2);
console.log(totalWeight);

//13: add new product at last - we can add morethan 1 also
console.log('add new product at last:')
let newPdLast = products.push({ name: "Potato", price: 60, weight: 250, quantity: 2, category: "Veg" })
console.log(products);

//14: remove last product
console.log('remove last product:')
let rmLast = products.pop()
console.log(products);

//15: add new product at first - we can add morethan 1 also
console.log('add new product at first:')
let newPdFirst = products.unshift({ name: "Potato", price: 60, weight: 250, quantity: 2, category: "Veg" })
console.log(products);

//16: remove first product
console.log('remove first product:')
let rmFirst = products.shift()
console.log(products);

//17: remove product by name 
console.log('remove product by name:')
const rmName = products.filter(product => product.name != "Egg")
console.log(rmName);

//18: remove product from 2 to 4 index
console.log('remove product from 2 to 4 index:')
products.splice(2, 4);
console.log(products);

//19: Add products to specific index
console.log('Add products to specific index:')
products.splice(4, 0, { name: "Chickenticka", price: 300, weight: 250, quantity: 1, category: "NV" });
console.log(products);

//20: total price of NV products
console.log('total price of NV products:')
const totPriceNV = products.filter(product => product.category == "NV")
    .map(product => product.price)
    .reduce((p1, p2) => p1 + p2)
console.log(totPriceNV);

//21: sort product low to high price
console.log('sort product low to high price:')
const lowToHighPrice = products.map(product => product.price)
    .sort((p1, p2) => p1 - p2)
console.log(lowToHighPrice);

//22: Average price
console.log('Average price:')
const priceTot = products.map(product => product.price)
    .reduce((p1, p2) => p1 + p2)
let avgPrice = priceTot / products.length;
console.log(avgPrice);

//23: products in reverse order
console.log(products);
console.log(`products in reverse order:`)
const revProduct = products.map(product => product)
    .reverse();
console.log(revProduct);

//24: Average weight
console.log('Average weight:')
const weightTot = products.map(product => product.weight)
    .reduce((w1, w2) => w1 + w2)
let weightAvg = weightTot / products.length;
console.log(weightAvg);

//25: index of product by name
console.log('Index of product by Name:')
const pdNameIndex = products.findIndex(product => product.name == "Chicken")
console.log(pdNameIndex);

//26: Apply 10% discount to NV 
console.log('10% discount to NV:')
const nvProd = products.filter(product => product.category == "NV")
    .map(product => product.price - 10 / 100)
console.log(nvProd);

//27. Highest price
console.log('Highest price product:')
const highPricePd = products.map(product => product.price)
    .reduce((p1, p2) => p1 > p2 ? p1 : p2)
console.log(highPricePd);

//28. Highest price product
console.log('Highest price product:')
const highPricePd1 = products.reduce((p1, p2) => p1.price > p2.price ? p1 : p2)
console.log(highPricePd1);

//29. Lowest price product
console.log('Lowest price product:')
const lowPricePd = products.reduce((p1, p2) => p1.price < p2.price ? p1 : p2)
console.log(lowPricePd);

//30. sort by name - ascending by using "localeCompare()"
console.log('sort by name - ascending:')
const sortAscen = products.sort((n1, n2) => n1.name.localeCompare(n2.name))
console.log(sortAscen);

//31. sort by name - ascending
console.log('sort by name - ascending:')
const sortAscen1 = products.sort((n1, n2) => {
    if (n1.name < n2.name) return -1;
    if (n1.name > n2.name) return 1
    return 0
})
console.log(sortAscen1);

//32. sort by name - descending by using "localeCompare()"
console.log('sort by name - descending:')
const sortDescend = products.sort((n1, n2) => n2.name.localeCompare(n1.name))
console.log(sortDescend);

//33. sort by name - descending
console.log('sort by name - descending:')
const sortDescen = products.sort((n1, n2) => {
    if (n1.name > n2.name) return -1;
    if (n1.name < n2.name) return 1
    return 0
})
console.log(sortDescen);
