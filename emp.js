Eid = 1;
EName = "Ganesh";
ESal = 50000.50;
EDesig = "TL";
isAdmin = true;
EGender = 'M';
EAadhar = 1234567891011984548763n;
console.log(typeof Eid);
console.log(typeof EName);
console.log(typeof ESal);
console.log(typeof EDesig);
console.log(typeof isAdmin);
console.log(typeof EGender);
console.log(typeof EAadhar);

let empName = "Shiva";
let Basic = 50000;
let HRA = 2000.25;
let DA = 1000.50;
console.log(`\" Hello ${empName} \n your Basic Salary = ${Basic} \n HRA = ${HRA} \n DA = ${DA} \n your Total Salary= ${Basic + HRA + DA}\"`);


// customer details
let custName = "Rithesh";
let product = "Laptops";
let quantity = 5;
let pricePerItem = 58000.50;
console.log(`\" Thank you ${custName}! \n you ordered ${quantity} ${product}, \n Total Bill is ${quantity * pricePerItem}\"`);

let itemName = "iphone";
let totalPrice = 25000;
let discountPercent = 10;
let discountAmt;
let taxRate = 18;
let taxAmount;
let priceAfterDisc;
let netAmt;

discountAmt = discountPercent / 100 * totalPrice;
taxAmount = taxRate / 100 * totalPrice;
priceAfterDisc = totalPrice - discountAmt;
netAmt = priceAfterDisc + taxAmount;

console.log(`Customer Name \t\t\t: ${custName} \n Item Name \t\t\t\t: ${itemName} \n Total Price \t\t\t: ${totalPrice} \n Item Quantity: \t\t: ${quantity}  \n Discount Price \t\t: ${discountAmt} \n Price After Discount \t: ${priceAfterDisc} \n netSalary \t\t\t\t: ${priceAfterDisc + taxAmount}`);
