//  Q;no: 10-12

// // Q;1
// var city = prompt("Enter your city name");

// if (city === "karachi") {
//   document.write("Welcome to city of lights");
// } else {
//   document.write("Not allowed");
// }

// // Q;2

// var gender = prompt("Enter your gender");

// if (gender === "male") {
//     document.write("Good Morning Sir");
// } 
// else if (gender === "female") {
//     document.write("Good Morning Ma'am");
// }

// Q;3


// var signalcolor = prompt("Enter color of traffic signal");

// if (signalcolor === "red") {
//     document.write("Must Stop");
//  }
// else if (signalcolor === "yellow") {
//     document.write("Ready to move");
//  }
// else if (signalcolor === "green") {
//     document.write("Move now");
// }
//   else {
//     document.write("Invalid color");
// }

// Q;4
//   var fuel =prompt("Enter your remanining fuel");
//   if(fuel==="0.25<");{
//     document.write("please refill the fuel in the car")
//   }
//  else if("0.25>");{
//     document.write("fuel is full")
//  }

// var fuel = prompt("Enter your remaining fuel in litres");

// if (fuel <= 0.25) {
//     document.write("Please refill the fuel in your car");
// } else if (fuel >= 0.25) {
//     document.write("Your fuel is full or enough");

// }

//  Q;5 ,a
// var a = 4;
// if(++a===5); {
//     alert("given codition if variable a is true");

// }

// b
var b =82;
if (b++===83);{
    alert("given codition if variable a is true");

}

// // c
// var c =12;
// if (c++===13);{
//     alert("codition 1 is true");
    
// }
// if (c===13);{
//     alert("codition 2 is true");
    
// }
// if(++c<14){
//       alert("codition 3 is true"); 
// }

// if(c===14){
//       alert("codition 4 is true"); 


// d

// var materialcost = 20000;
// var labourcost = 2000;
// var totalcost = materialcost + labourcost;

// if (totalcost === labourcost + materialcost) {
//     alert("The cost equals");
// }

// // e
// if (true) {
//     alert("true");
// }

// if (false) {
//     alert("false");
// }

// f
// if("car"<"car"){
//     alert("car is smaller  than cat");
// }

// g


// var urdu = parseInt(prompt("Enter marks obtained in Urdu (out of 100):"));
// var english = parseInt(prompt("Enter marks obtained in English (out of 100):"));
// var math = parseInt(prompt("Enter marks obtained in Math (out of 100):"));


// var totalMarks = 300;

// var obtainedMarks = urdu + english + math;

// var percentage = (obtainedMarks / totalMarks) * 100;

// document.write("<h2>Marks Sheet</h2>");
// document.write("Total Marks: " + totalMarks + "<br>");
// document.write("Marks Obtained: " + obtainedMarks + "<br>");
// document.write("Percentage: " + percentage.toFixed(2) + "%<br>");

// if (percentage >= 80) {
//     document.write("Grade: A-one<br>");
//     document.write("Remarks: Excellent");
// } 
// else if (percentage >= 70) {
//     document.write("Grade: A<br>");
//     document.write("Remarks: Good");
// }
// else if (percentage >= 60) {
//     document.write("Grade: B<br>");
//     document.write("Remarks: You need to improve");
// }
// else {
//     document.write("Grade: Fail<br>");
//     document.write("Remarks: Sorry<br>");
// }

// Q7: Guess Game
// var secretNumber = 7;  
// var userGuess = parseInt(prompt("Guess a number between 1 and 10")); 

// if (userGuess === secretNumber) {
//     document.write("Bingo! Correct answer ");
// } 
// else if (userGuess === secretNumber + 1 || userGuess === secretNumber - 1) {
//     document.write("Close enough to the correct answer <br> ");
// } 
// else {
//     document.write("Wrong guess. Try again! <br> ");
// }

// // Q;8

// var number = prompt("Enter a number:");

// if (number % 3 === 0) {
//     document.write(number + " is divisible by 3 <br>  ");
// } else {
//     document.write(number + " is NOT divisible by 3<br>  ");
// }
// Q;9
// var number = prompt("Enter a number:");

// if (number % 2 === 0) {
//     document.write(number + " is an Even number <br> ");
// } else {
//     document.write(number + " is an Odd number <br> ");
// }
// // Q;10
// var T = prompt("Enter the temperature:");

// if (T > 40) {
//     document.write("It is too hot outside ");
// } 
// else if (T > 30) {
//     document.write("The weather today is normal ");
// } 
// else if (T > 20) {
//     document.write("Today's weather is cool ");
// } 
// else if (T > 10) {
//     document.write("OMG! Today's weather is so cool ");
// } 
// else {
//     document.write("It's very cold <br>");
// }

// // chapter no 12-13
// // Q;1

// let char = prompt("Enter a character:");

// if (char >= '0' && char <= '9') {
//   console.log("Number");
// } else if (char >= 'A' && char <= 'Z') {
//   console.log("Uppercase Letter");
// } else if (char >= 'a' && char <= 'z') {
//   console.log("Lowercase Letter");
// } else {
//   console.log("Other character");
// }

// // Q;2
// let num1 = +prompt("Enter first number:");
// let num2 = +prompt("Enter second number:");

// if (num1 > num2) {
//   console.log(num1 + " is larger");
// } else if (num2 > num1) {
//   console.log(num2 + " is larger");
// } else {
//   console.log("Both are equal");}

// //   Q;3
// var number = prompt("Enter your number");
// number = Number(number); // convert input (string) to number

// if (number > 0) {
//     document.write("The number is Positive");
// } else if (number < 0) {
//     document.write("The number is Negative");
// } else if (number === 0) {
//     document.write("The number is Zero");
// } else {
//     document.write("Invalid input");
// }
// Q;4
 function isVowel(ch) {
   
    if (typeof ch !== "string" || ch.length !== 1) {
        return false;
    }

  
    const vowels = new Set(['a', 'e', 'i', 'o', 'u', 
                            'A', 'E', 'I', 'O', 'U']);
    
    return vowels.has(ch);
}

console.log(isVowel('a')); 
console.log(isVowel('E')); 
console.log(isVowel('z')); 
console.log(isVowel('ab')); 

// Q;5
// a;
const correctPassword1 = "12345";
const correctPassword2 = "abc123";

var userPassword = prompt("Enter your password:");

if (userPassword === correctPassword1 || userPassword === correctPassword2) {
    alert(" Password is correct. Welcome!");
} else {
    alert(" Incorrect password. Please try again.");
}
// b
const correctPassword = "abc123";

var userPassword = prompt("Enter your password:");

if (userPassword === "" || userPassword === null) {
    alert(" Please enter your password.");
} 
else if (userPassword === correctPassword) {
    alert(" Password is correct. Welcome!");
} 
else {
    alert(" Incorrect password. Please try again.");
}

// c;
var password = prompt("Enter your password:");

if (password === "" || confirmPassword === "" || password === null || confirmPassword === null) {
    alert(" Please enter your password in both fields.");
} 
else if (password === confirmPassword) {
    alert(" Correct! The password you entered matches the original password.");
} 
else {
    alert(" Incorrect password.");
}
