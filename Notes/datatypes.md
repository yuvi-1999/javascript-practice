# JavaScript Data Types

## What is a Data Type?
A data type tells JavaScript what kind of value a variable holds — like text, number, true/false, etc.

JavaScript has **8 data types**:
- **7 Primitive** — String, Number, Boolean, Undefined, Null, BigInt, Symbol
- **1 Object** — Object (Array and Function are subtypes)

## All 8 Types

| # | Type | Description | Example |
|---|------|-------------|---------|
| 1 | String | Text in quotes | `"yuvaraju"` |
| 2 | Number | Any number, int or decimal | `25`, `99.99` |
| 3 | Boolean | Only true or false | `true` |
| 4 | Undefined | Declared but no value | `let x;` |
| 5 | Null | Intentionally empty | `null` |
| 6 | BigInt | Huge integers (add `n`) | `1234567890n` |
| 7 | Symbol | Unique immutable ID | `Symbol("id")` |
| 8 | Object | Collection of key-value pairs | `{ name: "yuvi" }` |

**Subtypes of Object:**

| # | Type | Description | Example |
|---|------|-------------|---------|
| 9 | Array | Ordered list | `[1, 2, 3]` |
| 10 | Function | Reusable code block | `function greet(){}` |

## Examples

```js
// 1. String
let name = "yuvaraju";

// 2. Number
let age = 25;

// 3. Boolean
let isLoggedIn = true;

// 4. Undefined
let x;

// 5. Null
let user = null;

// 6. BigInt
let big = 1234567890n;

// 7. Symbol
let id = Symbol("id");

// 8. Object
let person = { name: "yuvi", age: 27 };

// 9. Array (object subtype)
let arr = [1, 2, 3];

// 10. Function (object subtype)
function greet() {
  return "hi";
}