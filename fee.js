var greetUser = () => {
return "Hello from Arrow Function!";
}
console.log(greetUser());
var sum = (a, b) => a + b;
console.log("add(12, 18):", sum(12, 18));
var squareNum = n => n * n;
console.log("square(8):", squareNum(8));
var checkEven = n => n % 2 === 0 ? "Even" : "Odd";
console.log("isEven(12):", checkEven(12));
console.log("isEven(9):", checkEven(9));
var obj = {
name1: "Aryan",
regularGreet: function(){
console.log("Regular this.name1:", this.name1);
},
arrowGreet: () => {
console.log("Arrow this.name1:", this.name1);
}
}
obj.regularGreet();
obj.arrowGreet();
function Person(name1){
this.name1 = name1;
this.regularSay = function(){
console.log("Regular - this.name1:", this.name1);
}
this.arrowSay = () => {
console.log("Arrow - this.name1:", this.name1);
}
}
var p = new Person("Max");
p.regularSay();
p.arrowSay();