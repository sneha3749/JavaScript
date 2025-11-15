let employee = {
    id: 101,
    Name: "Ritesh",
    designation: "Manager",
    salary: 100000,
    department: "IT",
};

console.log(employee);
console.log(employee.id);
console.log(employee.Name);
console.log(employee.designation);
console.log(employee.salary);
console.log(employee.department);


// student object data
let student = {
    id: 1,
    Name: "Santosh",
    Class: "7th Class",
    Marks: [95, 98, 99, 100],
    Exam: {
        SA_I: 380,
        SA_II: "Final - 399"
    }
};

console.log(student);
console.log(student.id);
console.log(student.Name);
console.log(student.Class);
//to display entire array
console.log(student.Marks);
// each element of an array
console.log(student.Marks[0]);
console.log(student.Marks[1]);
console.log(student.Marks[2]);
console.log(student.Marks[3]);
//to display entire nested object
console.log(student.Exam);
//individual data
console.log(student.Exam.SA_I);
console.log(student.Exam.SA_II);
//array destructuring of an object
let [a1, b1, c1, d1] = student.Marks;
console.log(a1, d1);


//object Destructuring
let emp = {
    id: 101,
    Name: "Ritesh",
    designation: "Manager",
    salary: 100000,
    department: "IT",
};

//taking only required fields called object destructuring
let { Name, designation, salary } = emp;
console.log(Name, designation, salary);


//array destructuring
let marks = [99, 95, 98, 96];
let [a, b, c, d] = marks;
console.log(b, d);
