# JavaScript Variables

## What is a Variable?
A variable is a named box that stores a value.

## Declaration Keywords

| Keyword | Change value? | Redeclare? | Use when |
|---------|---------------|------------|----------|
| var     | Yes           | Yes        | Old — avoid |
| let     | Yes           | No         | Value will change |
| const   | No            | No         | Value stays fixed |

## Examples

```js
let age = 20;        // can change
const pi = 3.14;     // cannot change
var city = "Delhi";  // old way, avoid