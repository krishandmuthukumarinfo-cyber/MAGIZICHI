// Import functions from calculator.js

import { add, sub, mul } from "./calculator.js";

// Get HTML elements

let num1 = document.getElementById("num1");
let num2 = document.getElementById("num2");
let result = document.getElementById("result");

// Addition button

document.getElementById("add").addEventListener("click", function () {

    let a = Number(num1.value);
    let b = Number(num2.value);

    result.innerText = "Result: " + add(a, b);

});

// Subtraction button

document.getElementById("sub").addEventListener("click", function () {

    let a = Number(num1.value);
    let b = Number(num2.value);

    result.innerText = "Result: " + sub(a, b);

});

// Multiplication button

document.getElementById("mul").addEventListener("click", function () {

    let a = Number(num1.value);
    let b = Number(num2.value);

    result.innerText = "Result: " + mul(a, b);

});