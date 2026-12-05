# JavaScript Conditional Statements

## What are Conditional Statements?
Conditional statements help JavaScript make decisions based on conditions (true or false).

**Simple meaning:** If something is true, do this. Otherwise, do something else.

## Types of Conditional Statements

| Type | Meaning | Use when |
|------|---------|----------|
| if | Checks one condition | Only one condition |
| if...else | Checks true or false | Two possible outcomes |
| if...else if...else | Checks multiple conditions | Multiple conditions |
| switch | Matches one value with different cases | Multiple fixed choices |
| Ternary (? :) | Short form of if...else | Simple decisions |

## Important Keywords

| Keyword / Symbol | Meaning |
|------------------|---------|
| if | Checks a condition |
| else | Runs when condition is false |
| else if | Checks another condition |
| switch | Compares a value |
| case | Defines one choice |
| break | Stops the switch |
| default | Runs when no case matches |
| ? | If true |
| : | Otherwise / separates code |

## Examples

### 1. if Statement

```js
let age = 20;

if (age >= 18) {
    console.log("Eligible");
}
```

### 2. if...else Statement

```js
let age = 16;

if (age >= 18) {
    console.log("Eligible");
} else {
    console.log("Not Eligible");
}
```

### 3. if...else if...else Statement

```js
let marks = 75;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 60) {
    console.log("Grade B");
} else {
    console.log("Grade C");
}
```

### 4. switch Statement

```js
let day = 1;

switch (day) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    default:
        console.log("Invalid Day");
}
```

### 5. Ternary Operator

```js
let age = 20;

let result = age >= 18 ? "Adult" : "Minor";

console.log(result);
```

## Practice Files

1. 01-if-statement.js
2. 02-if-else.js
3. 03-if-else-if.js
4. 04-switch-statement.js
5. 05-ternary-operator.js

## How to Run

```bash
node 01-if-statement.js
```

