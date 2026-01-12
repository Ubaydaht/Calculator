// // alert('Mo ti sise')
// let num1 = 9
// let num2 = 10
// let sum = num1 + num2
// let power = num1 ** num2
// let modulo = num1 % num2

// console.log(sum, power, modulo);

// let difference = num2 - num1
// console.log(difference);

// let product = num1 * num2
// console.log(product);

// let quotient = num2 / num1
// console.log(quotient);


// // let firstNumber = Number (prompt('Enter first number:'));
// // let secondNumber = Number (prompt('Enter second number:'));
// // sum = firstNumber + secondNumber
// // product = firstNumber * secondNumber
// // quotient = firstNumber/secondNumber
// // difference = firstNumber - secondNumber
// // console.log("The sum is :" + sum);
// // console.log("The product is :" + product);
// // console.log("The quotient is :" + quotient);
// // console.log("The difference is :" + difference);

// // area of triangle 
// // let baseofTheTriangle = Number(prompt("Enter the base of the triangle: "));
// // let heightofTheTriangle = Number(prompt("Enter the height of the triangle: "));
// // AreaOfTriangle = 0.5 * baseofTheTriangle * heightofTheTriangle
// // console.log("The area of traingle is: " + AreaOfTriangle);

// // area of trapezium
// let firstParallelside = Number(prompt("Enter the first parallel side(a): "));
// let secondParallelside = Number(prompt("Enter the second parallel side(b): "));
// let perpendicularHeight = Number(prompt("Enter the perpendicular height(h): "));
// AreaOfTrapezium = 0.5 * (firstParallelside + secondParallelside) * perpendicularHeight
// console.log("The area of trapezium is: " + AreaOfTrapezium);

// // area of circle 
// let

function sum() {
    let firstNumber = Number(document.getElementById("firstNumber").value)
    let secondNumber = Number(document.getElementById("secondNumber").value)
    let sum = firstNumber + secondNumber;
    answer.value = sum
}
function difference() {
     let firstNumber = Number(document.getElementById("firstNumber").value)
    let secondNumber = Number(document.getElementById("secondNumber").value)
    let difference = firstNumber - secondNumber;
    answer.value = difference
}
function product() {
     let firstNumber = Number(document.getElementById("firstNumber").value)
    let secondNumber = Number(document.getElementById("secondNumber").value)
    let product = firstNumber * secondNumber;
    answer.value = product
}
function quotient() {
     let firstNumber = Number(document.getElementById("firstNumber").value)
    let secondNumber = Number(document.getElementById("secondNumber").value)
    let quotient = firstNumber / secondNumber;
    answer.value = quotient
}
