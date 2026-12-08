// javaScript Numbers – QA Automation Examples


// Validate Product Price

let productPrice = "999.50";

let actualPrice = Number(productPrice);

if (actualPrice === 999.50) {
    console.log("Price validation passed");
} else {
    console.log("Price validation failed");

}


// Validate Discount 

let originalPrice = 1000;
let discountPrice = 750;

let discount = originalPrice - discountPrice;

console.log("Discount:", discount);


// Validate Test Score 

let score = 85.567;

let finalScore = Number(score.toFixed(2));

console.log(finalScore);


// Check Invalid Test Data

let age = Number("Hello");

if (Number.isNaN(age)) {
    console.log("Invalid test data");
} else {
    console.log("Valid test data");
}