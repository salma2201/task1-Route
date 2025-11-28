/*1-
let num= Number ("123");
let result = num + 7;
console.log(result); */

/*2-
x=0
if(x==false)
  {
  console.log("invalid");}*/

/*3-
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        continue;  
    }
    console.log(i); 
}*/

/*4-
let numbers = [1, 2, 3, 4, 5];
let evens = numbers.filter(function(num) {
    return num % 2 === 0;  // keep only even numbers
});

console.log(evens);*/

/*5-
let a1 = [1, 2, 3];
let a2 = [4, 5, 6];
let merged = [...a1,...a2];
console.log(merged);*/

/*6-
let dayNumber = 2;
let dayName;
switch (dayNumber) {
  case 1:
    dayName = "Sunday";
    break;
  case 2:
    dayName = "Monday";
    break;
  case 3:
    dayName = "Tuesday";
    break;
  case 4:
    dayName = "Wednesday";
    break;
  case 5:
    dayName = "Thursday";
    break;
  case 6:
    dayName = "Friday";
    break;
  case 7:
    dayName = "Saturday";
    break;

}
console.log(dayName);*/

/*7-
let arr1= ["a", "ab", "abc"] 
console.log(arr1.map(item => item.length));
*/
/*8-
let x=15
if(x%3==0 && x%5==0){
  console.log("Divisible by both");
}*/

/*9-
function square(x){
console.log(x*x);
 }
  square(5);
*/
/*10-function  constperson(name,age){
  console.log(name + "is"+ age+ "years old");
}
 constperson("John",25);*/
/*11-*/

/*12*/

/*13-
function Largest(arr) {
  let largest = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }
  return largest;
}
console.log(Largest([1, 3, 7, 2, 4]));*/

/*14-
function getKeys(obj) {
  return Object.keys(obj);
}
const person = { name: "John", age: 30 };
console.log(getKeys(person));*/
/*15-function splitWords(str) {
  return str.split(" ");
}
console.log(splitWords("The quick brown fox"));*/
