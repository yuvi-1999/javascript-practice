/* String Example for QA Automation

 In QA automation, strings are used frequently for usernames, passwords, error messages, page titles, URLs, and product names.*/


 // Validate Login Message 


let actualMessage = "Login successful";
let expectedMessage = "Login successful";

console.log(actualMessage === expectedMessage);


// Validate Error Message 

let errorMessage = "Invalid username or password";

console.log(errorMessage.includes("Invalid"));


// Remove Extra Spaces from Test Data

let userName = "   standard_user   ";

let cleanUserName = userName.trim();

console.log(cleanUserName); 


// Validate Page Title 

let actualTitle1 = "products";
let expectedTitle1 = "products";

if (actualTitle1 == expectedTitle1){
    console.log("Test passed");

} else {
    console.log("Test failed");
}



// Playwright String Validation

const { test, expect } = require('@playwright/test');

test('Validate SauceDemo page title', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    let actualTitle2 = await page.title();

    console.log(actualTitle2);

    await expect(page).toHaveTitle(/Swag Labs/);
});