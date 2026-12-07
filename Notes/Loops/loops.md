# JavaScript Loops

## What is a Loop?
A loop is used to execute the same block of code repeatedly until a condition becomes false.

**Simple meaning:** Repeat the same task without writing the same code again and again.

## Types of Loops

| Loop | What it does | Use when |
|------|--------------|----------|
| for | Repeats code using initialization, condition and update | Number of repetitions is known |
| while | Repeats code while the condition is true | Repetitions are not known in advance |
| do...while | Executes code at least once before checking the condition | Code must execute at least once |
| for...of | Gets values one by one | Working with arrays and strings |
| for...in | Gets property names one by one | Working with objects |

## Important Loop Terms

| Term | Meaning |
|------|---------|
| Initialization | Starting value |
| Condition | Checks whether the loop should continue |
| Increment (++) | Increases value by 1 |
| Decrement (--) | Decreases value by 1 |
| Iteration | One complete repetition |
| Infinite loop | Loop that never stops |

## Syntax

### 1. for Loop

```js
for (initialization; condition; increment/decrement) {
    // Code
}
```

### 2. while Loop

```js
initialization;

while (condition) {
    // Code
    increment/decrement;
}
```

### 3. do...while Loop

```js
initialization;

do {
    // Code
    increment/decrement;
} while (condition);
```

### 4. for...of Loop

```js
for (let value of iterable) {
    // Code
}
```

### 5. for...in Loop

```js
for (let key in object) {
    // Code
}
```

## Important Differences

| Loop | When condition is checked |
|------|---------------------------|
| for | Before execution |
| while | Before execution |
| do...while | After execution |
| for...of | Automatically gets next value |
| for...in | Automatically gets next property key |

## Practice Files

1. 01-for-loop.js
2. 02-while-loop.js
3. 03-do-while-loop.js
4. 04-for-of-loop.js
5. 05-for-in-loop.js

## How to Run

```bash
node 01-for-loop.js
```

