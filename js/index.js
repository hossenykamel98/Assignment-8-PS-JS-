/* 1- Write a program that allow to user enter number then print 
 var num1 = Number(window.prompt("Please Enter your Number")) 
 for( ; num1 != num1 ; ){
      num1 = Number(window.prompt("invalid Number , Please Enter your Number "));
 }
 console.log(num1); */
/*  ==================================================================================================  */
/*  2- Write a program that take number from user then print yes if that number can divide by 3 
 and 4 otherwise print no 

 var num1 = Number(window.prompt("Please Enter Your Number"));

for(; num1 != num1 ;){
     num1 = Number(window.prompt("invalid Number , Please Enter your Number "));
}
if(num1 % 3 === 0 && num1 % 4 === 0 ){
     console.log("Yes");
} else{
     console.log("No")
}  */
/*  ==================================================================================================  */
/* 3- Write a program that allows the user to insert 2 integers then print the max 

/*  var num1 = Number(window.prompt("Please Enter Your Number"));

for( ; num1 != num1 ;){
num1 = Number(window.prompt(" Invalid Number , Please Enter Your Number"));
}
var num2 = Number(window.prompt("Please Enter Your Number"));

for( ; num2 != num2 ;){
num2 = Number(window.prompt(" Invalid Number , Please Enter Your Number"));
}
if( num1 > num2){
     console.log(`${num1} The Max`);
}else{
     console.log( `${num2} The Max`);
}  */
/* ================================================================================================== */
/* 4- Write a program that allows the user to insert an integer then print negative if it is 
 negative number otherwise print positive. 


 var num1 = Number(window.prompt("Please Enter Your Number"));

 for(; num1 != num1 ;){
      num1 = Number(window.prompt(" Invalid Number , Please Enter Your Number"));
 }
 if(num1 > 0 ){
      console.log( `${num1} Is a Positive Number`)
 }else{
      console.log( `${num1} Is  a Negative Number`)
 } */
/* ================================================================================================== */
/*  5- Write a program that take 3 integers from user then print the max element 
 and the min element. 

 var num1 = Number(window.prompt("Please Enter Your Number"));

 for(; num1 != num1 ;){
  num1 = Number(window.prompt("Invalid Number , Please Enter Your Number"));
 }
 var num2 = Number(window.prompt("Please Enter Your Number"));

 for(; num2 != num2 ;){
  num2 = Number(window.prompt("Invalid Number , Please Enter Your Number"));
 }
 var num3 = Number(window.prompt("Please Enter Your Number"));

 for(; num3 != num3 ;){
  num3 = Number(window.prompt("Invalid Number , Please Enter Your Number"));
 }

 var main , max ;

 if(num1 > num2 && num1 > num3){
      max = num1;
 } else if (num2 > num1 && num2 > num3) {
      max = num2;
 } else {
      max = num3;
 }

 console.log( "max element = " + max);

 if(num1 < num2 && num1 < num3){
      main = num1;
 } else if (num2 < num1 && num2 < num3) {
      main = num2;
 } else {
      main = num3;
 }
 console.log( "main element = " + main); */
/* ================================================================================================== */
// 6- Write a program that allows the user to insert integer number then
//  check If a number is even or odd
/* 
var num1 = Number(window.prompt("Enter Your Number"));

for ( ; num1 != num1 ;){
     num1 = Number(window.prompt("Invalid Number , Please Enter Your Number"));
}

if( num1 % 2 === 0){
     console.log("Even");
}else{
     console.log("odd");
     
} */
/* ================================================================================================== */
// 7- Write a program that take character from user then if it is vowel chars (a,e,I,o,u)
// then print vowel otherwise print consonant
/*   var char = window.prompt("Enter your charcter");

switch(true){
     case char === "A" || char === "a":
     case char === "E" || char === "e":
     case char === "I" || char === "i":
     case char === "O" || char === "o":
     case char === "U" || char === "u":
     console.log("Vowel");
     break;
     default:
     console.log("consonant");
} */
/* ================================================================================================= */
//
// 8- Write a program that allows user to insert integer then print all numbers between 1 to
// that’s number
/* var num = Number(window.prompt(" Please Enter Your Number "));
for(; num != num ;);

 var allnumber = ""; 
for(var i = 1; i <= num ; i++ ){
     allnumber += `${i}, ` ;  
}
 console.log(allnumber);
  */
/* ================================================================================================= */
// 9- Write a program that allows user to insert integer then print a multiplication table up to 12.
/*  var num = Number(window.prompt(" Please Enter Your Number "));
for(; num != num ;);

for(var i = 1 ; i <= 12 ; i++){
     console.log(`${num} × ${i} = ${num * i}`);
} */
/* ================================================================================================= */
// 11- Write a program that allows to user to insert number then print all even numbers
// between 1 to this number

/* var num = Number(window.prompt("Please Enter Your Number"));

for(; num != num ;){
     num = Number(window.prompt("Invalid Number , Please Enter Your Number"));
}
var allnumber = "" ;
for(var i = 1 ; i <= num ; i++){
     if(i % 2 ===0){
          allnumber += `${i} , `
     }
}
console.log(allnumber); */
/* ================================================================================================= */
// 12- Write a program that take two integers then print the power
/*   var num1 = Number(window.prompt("Please Enter Your First Number"));

for(; num1 != num1 ;){
     num1 = Number(window.prompt("Invalid Number , Please Enter Your First Number"));
}
 var num2 = Number(window.prompt("Please Enter  Your Second Number"));

for(; num2 != num2 ;){
     num2 = Number(window.prompt("Invalid Number , Please Enter Your Second Number"));
}

var power = 1 ;
for(i = 0 ; i < num2 ; i++){
     power *= num1 ;
}
 console.log(power); */
/* ================================================================================================= */
// 12- Write a program to enter marks of five subjects and calculate total, average and
// percentage.

/* var Total = 0 , noOfSubject = 5 ;
for(var i  = 1 ; i <= noOfSubject ; i++){
     Total += Number(window.prompt(`Please Enter Marks of Subject ${i} `))
}
console.log(`Total Of Marks = ${Total}`);
console.log(`Average of Marks = ${Total/noOfSubject}`);
console.log(`Percentage of Marks = ${(Total/500)*100}%`); */

/* ================================================================================================= */
// 13-Write a program to input month number and print number of days in that
// month.
/* var month = +window.prompt("Enter The month");
var year = +window.prompt("Enter The year");

switch(month){
     case 1 :
     case 3 :
     case 5 :
     case 7 :
     case 8 :
     case 10 :
     case 12 :
          console.log(31);
          break;
     case 4 :
     case 6 :
     case 9 :
     case 11 :
          console.log(30);
          break;
     case 2  :   
     year % 4 === 0 ?  console.log(29) : console.log(28);
     break
     default:
      console.log("invalid Number"); 
}
 */
/* ================================================================================================= */

//  14- Write a program to input marks of five subjects
// Physics, Chemistry, Biology, Mathematics and Computer
//   , Find percentage and grade

/* var total = 0 , noOfSubject = 5 ; 

for(var i = 1 ; i <= noOfSubject ; i++){
     total += Number(window.prompt(`please enter a marks ${i}`))
}
console.log(`Marks A total : ${total}`);
console.log(`Marks A average : ${total/noOfSubject}`);
var percentage = total/500*100;
console.log(`Marks A percentage : ${percentage}% `);

switch (true) {
     case percentage >= "90" :
          console.log("Grad : A");
          break;
     case percentage >= 80 :
          console.log("Grad : B");
          break;
     case percentage >= 70 :
          console.log("Grad : C");
          break;
     case percentage >= 60 :
          console.log("Grad : D");
          break;
     case percentage >= 50 :
          console.log("Grad : E");
          break;
     case percentage >= 40 :
          console.log("Grad : F");
          break;
     default:
          console.log("Invalid Number");
          
} */

/*  var total = 0 , noOfSubject = 5 ; 

for(var i = 1 ; i <= noOfSubject ; i++){
     total += Number(window.prompt(`please enter a marks ${i}`))
}
console.log(`Marks A total : ${total}`);
console.log(`Marks A average : ${total/noOfSubject}`);
var percentage = total/500*100;
console.log(`Marks A percentage : ${percentage}% `);

if(percentage >= 90) {
     console.log("Grad : A");
} else if (percentage >= 80) {
     console.log("Grad : B");
} else if (percentage >= 70) {
     console.log("Grad : C");
} else if (percentage >= 60) {
     console.log("Grad : D");
} else if (percentage >= 50) {
     console.log("Grad : E");
 }else if (percentage >= 40) {
     console.log("Grad : F");
 }else{
     console.log("invalid number");
 } */
/* ================================================================================================= */
// 15- Write a program to print total number of days in month

/* var month = Number(window.prompt(" Please Enter A Number "));
var year = Number(window.prompt(" Please Enter A Number "));

switch (month) {
     case 1:
     case 3:
     case 5:
     case 7:
     case 8:
     case 10:
     case 12:
          console.log(`Number days in month = 31`);
          break;
     case 4 :
     case 6 :
     case 9 :
     case 11 :
          console.log(`Number days in month = 30`);
          break;
      case 2 :
     year % 4 === 0 ? console.log(`Number days in month = 29`) : console.log(`Number days in month = 28`);
          break;
     default:
          console.log("Invalid Number");
} */

/* var month = Number(window.prompt(" Please Enter A Number "));
var year = Number(window.prompt(" Please Enter A Number "));

if (
  month === 1  ||
  month === 3  ||
  month === 5  ||
  month === 7  ||
  month === 8  ||
  month === 10 ||
  month === 12
) {
  console.log("Number days in Month = 31");
} else if (month === 4 || month === 6 || month === 9 || month === 11) {
  console.log("Number days in Month = 30");
} else if (month === 2) {
  year % 4 === 0
    ? console.log("Number days in Month = 29")
    : console.log("Number days in Month = 28");
}else{
      console.log("Invalid Number"); 
 */

/* ================================================================================================= */

// 16- Write a program to check whether an alphabet is vowel or consonant

/* var alphabet = (window.prompt(" Please enter an alphabet letter "));

switch (alphabet) {
     case "A" :
     case "E":
     case "I" :
     case "O" :
     case "U" :
     case "a" :
     case "e":
     case "i" :
     case "o" :
     case "u" :
          console.log(" char is a vowel ");
          break;
     default:
          console.log(" char is a consonant");
} */
/* ================================================================================================= */

// 17- Write a program to find maximum between two numbers
/* var num1 = Number(window.prompt(" Please Enter a First Number "));

for (; num1 != num1; ) {
  num1 = Number(window.prompt("Invalid Number , Please Enter Another Number"));
}
var num2 = Number(window.prompt(" Please Enter a Second Number "));

for (; num2 != num2; ) {
  num2 = Number(window.prompt("Invalid Number , Please Enter Another Number"));
}
switch (true) {
  case num1 > num2:
    console.log(`Maximum Number is : ${num1}`);
    break;
  case num2 > num1:
    console.log(`Maximum Number is : ${num2}`);
    break;
  default:
    console.log("Both numbers are equal");
} */
/* ================================================================================================= */
// 18- Write a program to check whether a number is even or odd

/* var num = Number(window.prompt("Please Enter Your Number"))

for(; num != num ;){
     num = Number(window.prompt("invalid Number ?  Please enter a correct number"))
}

switch (true) {
     case num % 2 === 0 :
          console.log("Even Number");
          break;
     default:
          console.log("Odd Number");
} */
/* ================================================================================================= */
// 19- Write a program to check whether a number is positive or negative or zero
/* var num = Number(window.prompt("Enter a Number"));

for (; num != num; ) {
  num = Number(
    window.prompt("Invalid Number , Please Enter a Correct Number ")
  );
}

switch (true) {
  case num > 0:
    console.log("Positive Number");
    break;
  case num < 0 :
     console.log("Negative Number");
     break;
  default:
   console.log("Zero");
} */
/* ======================================================================================================= */
// 20- Write a program to create Simple Calculator 
/* 
var number1 = document.getElementById("number1");
var number2 = document.getElementById("number2");
var operation = document.getElementById("operation");
var calc = document.getElementById("calc");
var result = document.getElementById("result");
var resultOperation = 0 ;

function getUserNumbers(){
     switch (operation.value) {
          case "+":
           resultOperation = +number1.value + +number2.value;
               break;
          case "-":
           resultOperation = +number1.value - +number2.value;
               break;
          case "*":
           resultOperation = +number1.value * +number2.value;
               break;
          case "/":
           resultOperation = +number1.value / +number2.value;
               break;
     }
     console.log(resultOperation);
     result.classList.remove('d-none');
     result.innerHTML = resultOperation;
} */
