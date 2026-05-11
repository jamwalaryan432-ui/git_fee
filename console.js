// let name = 'nupur'
// let subject = 'javascript';


// console.log("Student Name:", name);
// console.log("Subject:", subject);
// let marks = 85;
// let percentage = 85.5;

// console.log("Marks Obtained:", marks);
// console.log("Percentage:", percentage + "%");

// let attendance = null;
// console.log("Attendance:", attendance);


// let student = {
//     name: "nupur",
//     rollNo: 101,
//     course: "B.Tech",
//     isPresent: true
// };
// console.log(student);
// console.log("Student name:", student.name);


// <!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>Document</title>
// </head>
// <body>
    
//     <h2>What can JavaScript Do?</h2>
//     <p id="demo">JavaScript can change HTML content.</p>
//     <button type="button"
//     onclick='document.getElementByld("demo").innerHTML="Hello Java"></button>

// </body>
// </html>


// <!DOCTYPE html>
// <html>
// <body>

// <h2>what can javascript do</h2>

// <p id="demo">javascript can change the style of an html element.</p>

// <button type="button" on click="document.getElementById('demo').style.fontSize='35px'">Click Me!</button>

// </body>
// </html>

// sum(10,20);
// let a = 10;
// console.log(a);
// sum(10,20);
// function sum(x,y)
// {
//     console.log(x+y);
// }

// const gfg = () => {
//   console.log("HI");
// }

// gfg();

// const square = x => x*x;
// console.log(square(4));


// function  foo() { 
//   let b = 1;
//   function inner() {
//     return b;
//   }
//   return inner;
// }
// let get_func_inner = foo();

// console.log(get_func_inner());
// console.log(get_func_inner());
// console.log(get_func_inner());

// function outer() {
//     let count = 0;
//     return {
//         increment: function() {
//             count++;
//             console.log(count); },
//         decrement: function() {
//             count--;
//             console.log(count);     
            
//         } };
// }
// let c = counter();
// c.increment();
// c.increment();
// c.decrement();      

// function greetFactory(greeting) {
//     return function(name) {
//         console.log(greeting + ", " + name);
//     };
// }
// let sayHello = greetFactory("Hello");
// sayHello("Alice");
// sayHello("Bob");


// function createMultiplier(multiplier) {
//     return function(number) {
//         return number * multiplier;
//     };
// }
// let double = createMultiplier(2);
// let triple = createMultiplier(3);

// console.log(double(5)); // Output: 10
// console.log(triple(5)); // Output: 15


// let numbers = [1,2,3,4,5];

// let sqaures = numbers.map(num => num * num);

// console.log(squares);

// let names = ["shoryaa", "angel", "jagjeet"];

// let upperNames = names.map(name => name.toUpperCase());

// console.log(upperNames);

// let numbers = [1,2,3,4,5];

// let evenNumbers = numbers.filter(num => num % 2 === 0);

// console.log(evenNumbers);


// let marks = [85, 92, 78, 90, 88];

// let passed = marks.filter(mark => mark >= 40);
// console.log(passed);


// let students = [
//     { name: "Mohak", marks: 85 },
//     { name: "chirag", marks: 92 },
//     { name: "shoryaa", marks: 78 },
//     { name: "angel", marks: 90 },
//     { name: "jagjeet", marks: 88 }
// ];

// let topStudents = students.filter(student => student.marks >70);

// console.log(topStudents);

// setTimeout(function() {
//     console.log("Hello after 3 seconds");
// }, 3000);

// setTimeout(() => {
//     console.log("welcome Aryan!");
// }, 2000);

// let numbers = [1, 2, 3, 4];

// let sum = numbers.reduce(function(total, num) {
//     return total + num;
// }, 0);
// console.log(sum); //10



// let numbers = [2, 3, 4];

// let Product = numbers.reduce(function(total, num) {return total * num;}, 1);
// console.log(Product);

// let numbers = [10, 5, 25, 8];
// let max = numbers.reduce(function(a, b) {
//     return a > b ? a : b;       
// })
// console.log(max);


// let fruits = [" apple", "banana", "orange", "banana"];
// let count = fruits.reduce(function(acc, fruit) {
//     acc[fruit] = (acc[fruit]  || 0) + 1;
//     return acc;
// }, {});
// console.log(count);


// let numbers = [10 20 30];

// numbers.forEach(function(Num) {
//     console.log(num);

// }); 

// let numbers = [1, 2, 3, 4];
// let sum = 0;
// numbers.forEach(function(num) {
//     sum += num;
// });

// console.log(sum);

// let numbers = [2,3,4];

// let product = numbers.reduce(function(total,num)  {return total*num;},  1);
// console.log(product);

// let numbers  = [10,5,25,8];

// let max = numbers.reduce(function(a,b) {
//     return a>b? a:b;
// });
// console.log(max)

// let numbers  = [10,20,30];

// let result = numbers.some(num => num > 50);

// console.log(result);

// <!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>Array Methods</title>
// </head>
// <body>
//     <h2>Student Marks Report</h2>
//     <button onclick="processData()">Process Data</button>
//     let output = document.getElement
// </body>
// </html>

// let numbers = [10,20,30,40];

// let result = numbers.every(num => num > 0);

// console.log(result);

// let number = [1,3,5,8,10];

// let index = number.findIndex(num=>num%2 ===0);

// console.log(index);

// let student = {
//     name: "pulkit",
//     age: 25
// };
// console.log(student["name"]);

// let key = "age"

// console.log(student[key]);

// let person = {
//     "full name": "Bhavya sharma"
// };

// console.log(person["full name"]);

// student["marks"] = 90;
// student["age"] = 26;


// let student = {};

// let prop = "age";
// student[prop] = 22;

// console.log(student);


// let keyName = "marks";

// let student = {
//     name: "Aman",
//     [keyName]: 90
// };

// console.log(student);

// let students = [
//     { name: "Himanshu", marks: 60 },
//     { name: "Shreya" , marks: 80 },
//     { name: "Nityam", marks: 90 }
// ];
// console.log(students[0].name);

// students[1].marks = 85;
// students[2].grade = "A";

// delete students[0].marks;

// console.log(students);

// let numbers = [10,20,30];
// let[a, b, c] = numbers;

// console.log(a);
// console.log(b);
// console.log(c);

// let [x, ,z] = [1,2,3];

// console.log(x);
// console.log(z);

// let numbers = [10,20,30];

// let {[0]:x ,[1]:y} = numbers;
// console.log(x);
// console.log(y);
// const numbers = [10,20,30,40,50,60,70];
// const [a, b, ...rest] = numbers
// console.log(a);
// console.log(b);
// console.log(rest);

// let firstName = "Alan";
// let lastName = "turing";

// [firstName, lastName] = [lastName, firstName];

// console.log("First Name:", firstName);
// console.log("Last Name:", lastName);


// let person = { name: "Alice", age: 30, city: "New York" };

// let { name, age } = person;
// console.log(name);
// console.log(age);

// let student = {
//     name: "Janit",
//     marks: 90
// };

// let { name: studentName, marks: score} = student;

// console.log(studentName);
// console.log(score);

// let student = {
//     name: "Akshay"
// };

// let { name, marks = 60} = student;

// console.log(name);
// console.log(marks);

// const marks = {
//     section1: { alpha: 15, beta: 16},
//     section2: { alpha: -31, beta: 19}
// };

// const { section1: { alpha: alpha1, beta: beta1 } } = marks;

// console.log(alpha1, beta1);   

// let student = {
//     name: "Ritik",
//     address: {
//         city: "Delhi",
//         pincode: 110001
//     }
// };

// let { address: { city , pincode}} = student;

// console.log(city);
// console.log(pincode);

// let student = {
//     name: "Aman",
//     marks: 90,
//     age: 25
// };

// let { name, ...rest } = student;

// console.log(name);      
// console.log(rest);



// let obj = { name: "john", age: 30};
// let jsonString = JSON.stringify(obj);
// console.log(jsonString);

// let jsonData = '{"name":"John", "age":30}';
// let obj = JSON.parse(jsonData);
// console.log(obj.name);
// console.log(obj.age);

// let arr = [10,20,30];
// console.log(arr.length);


// let arr = [1,2,3];
// console.log(arr.toString());

// let arr = [10,20,30];
// console.log(arr.at(1));
// console.log(arr.at(-1));


// let arr = [1,2,3];
// arr.pop();
// console.log(arr);

// arr.push(4);
// console.log(arr);


// let arr = [1,2,3];
// arr.shift();
// console.log(arr);


// let arr = [2,3];
// arr.unshift(1);
// console.log(arr);

// let arr = [1,2];
// console.log(Array.isArray(arr));


// let arr = [1,2,3];
// delete arr[1];
// console.log(arr);

// let a = [1,2];
// let b = [1,2];

// console.log(a == b);

// let arr = [1,2,3,4];
// arr.copyWithin(0, 2);
// console.log(arr);

// let arr = [1,2,3];
// let newArr = arr.concat([4,5]);
// console.log(newArr);

// let arr = [10,20,30,20];
// console.log(arr.indexOf(20));
// console.log(arr.lastIndexOf(20));
// console.log(arr.includes(20));

// let arr = [10,25,30];
// let result  = arr.findLast(x => x>20);
// console.log(result);

// let result2 = arr.findLastIndex(x => x>20);
// console.log(result2);

// let arr = ["banana", "apple", "cherry"];
// arr.sort();
// console.log(arr);

// let arr = ["a", "b", "c"];
// arr.reverse();
// console.log(arr);

// let arr = ["banana", "apple", "cherry"];
// let newArr = arr.toSorted();
// console.log(newArr);
// console.log(arr);

// let arr = ["a", "b", "c"];
// let newArr = arr.toReversed();
// console.log(newArr);\



// let students  =  [
//     { name: "Ridhi", marks: 80},
//     {name: "Tanu", marks: 90},
//     {name: "Parth", marks: 70}
// ];
// students.sort((a, b) => a.name.localeCompare(b.name));
// console.log(students);


// let arr = [10,2,5,1];
// arr.sort((a, b) => a - b);
// console.log(arr);
// arr.sort((a, b) => b - a);
// console.log(arr);

// let arr = [1,2,3,4];
// arr.sort(() => Math.random() - 0.5);
// console.log(arr);


// console.log(Math.min(10, 5, 20));
// console.log(Math.max(10, 5, 20));

// let arr = [10, 5, 20];
// console.log(Math.min(...arr));
// console.log(Math.max(...arr));



// function myMin(arr)  {
//     let min = arr[0];
//     for (let i = 1; i < arr.length; i++) {
//         if (arr[i] < min) {
//             min = arr[i];
//         }
//     }
//     return min;    
// }

// console.log(myMin([10, 5, 20]));



// let arr = [1,2,3];
// let result = arr.flatMap(x => [x, x * 2]);
// console.log(result);


// let arr = ["A"  , "B", "C"];
// for (let key of arr.keys())  {
//     console.log(key);
// }


// let arr = ["A", "B"];

// for (let [i,val] of arr.entries()) {
//     console.log(i, val);
// }

// let arr = [1,2,3];
// let newArr = arr.with(1,99);
// console.log(newArr);


// let arr = [1,2,3,4];
// let sum = arr.reduce((acc,x) => acc + x,0);
// console.log(sum);

// let arr = ["A", "B", "C"];
// let result = arr.reduceRight((acc, x) => acc + x);
// console.log(result);


// let name = prompt("enter your name");

// let isSure = confirm("is your name" + name + "?");

// if (isSure) {
//     alert("welcome " + name + "!");

// } else {
//     alert("please enter your name again.");
// }


let obj1 = {a: 1};
Object.assign(obj1, {a:2}, {b:3});
console.log(obj1);