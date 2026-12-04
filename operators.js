//OPERATORS


// 1. MATH OPERATORS
let a = 10;
let b = 3;

console.log(a + b);   
console.log(a - b);   
console.log(a * b);  
console.log(a / b);   
console.log(a % b);  
console.log(a ** b);  

let num = 5;
num++;               
num--;               
console.log(num);     


// 2. STORE VALUE
let x = 10;           
x += 5;               
x -= 3;               
x *= 2;               
x /= 4;               
x %= 4;              
console.log(x);       


// 3. COMPARE
console.log(5 == "5");    
console.log(5 === "5"); 
console.log(5 != "5");    
console.log(5 !== "5");   
console.log(10 > 5);      
console.log(10 < 5);     
console.log(10 >= 10);   
console.log(10 <= 5);     


// 4. LOGIC
let isAdult = true;
let hasTicket = false;

console.log(isAdult && hasTicket);  
console.log(isAdult || hasTicket);  
console.log(!isAdult);              


// 5. JOIN
let first = "John";
let last = "Doe";

console.log(first + " " + last);    
console.log(`Hi ${first}!`);        


// 6. SHORT IF/ELSE 
let age = 18;
let result = age >= 18 ? "Adult" : "Minor";
console.log(result);   // Adult


// 7. CHECK TYPE 
console.log(typeof "hi");  
console.log(typeof 42);     
console.log(typeof true);    