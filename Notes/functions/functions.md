# JavaScript Functions

## What is a Function?
A function is a reusable block of code that performs a specific task when we call it.

**Simple meaning:** Write code once and use it whenever you need it.

## Types of Functions

| Type | What it does | Use when |
|------|--------------|----------|
| Function Declaration | Creates a function using the function keyword | Normal reusable functions |
| Function Expression | Stores a function inside a variable | When assigning a function to a variable |
| Arrow Function | Creates a function using `=>` | Shorter function syntax |
| Anonymous Function | Function without its own name | When a function is used as a value |
| Callback Function | Passes a function into another function | When one function needs another |
| IIFE | Executes immediately after creation | When immediate execution is needed |

## Important Function Concepts

| Concept | Meaning |
|---------|---------|
| Parameter | Variable that receives a value |
| Argument | Actual value passed to a function |
| Return | Sends a result back from a function |
| Default Parameter | Provides a backup value |
| Scope | Determines where a variable can be accessed |

## Syntax

### 1. Function Declaration

```js
function greet() {
    console.log("Hello");
}

greet();
```

### 2. Function Expression

```js
const greet = function() {
    console.log("Hello");
};

greet();
```

### 3. Arrow Function

```js
const greet = () => {
    console.log("Hello");
};

greet();
```

### 4. Anonymous Function

```js
const greet = function() {
    console.log("Hello");
};

greet();
```

### 5. Callback Function

```js
function greet(callback) {
    callback();
}

function sayHello() {
    console.log("Hello");
}

greet(sayHello);
```

### 6. IIFE

```js
(function() {
    console.log("Hello");
})();
```

## Parameters and Arguments

```js
function add(a, b) {
    console.log(a + b);
}

add(10, 20);
```

- `a`, `b` = Parameters
- `10`, `20` = Arguments

## Return Statement

```js
function add(a, b) {
    return a + b;
}

let result = add(10, 20);
console.log(result);
```

## Default Parameters

```js
function greet(name = "Guest") {
    console.log("Hello " + name);
}

greet();
```

## Function Scope

```js
function greet() {
    let message = "Hello";
    console.log(message);
}

greet();
```

## Practice Files

1.  declaration.js
2.  expression.js
3.  function.js
4.  anonymous-function.js
5.  callback-function.js
6.  iife-function.js
7.  function-parameters.js
8.  function-arguments.js
9.  return-statement.js
10. default-parameters.js
11. function-scope.js

## How to Run

```bash
node declaration.js
```

