// indexOf() : Returns the index of the first occurrence of specified text.

// Returns -1 if it is not found.

let message = "Hello JavaScript";

console.log(message.indexOf("Java"));
console.log(message.indexOf("Python"));


// lastIndexOf() : Returns the index of the last occurrence of specified text.

let message1 = "Hello JavaScript Hello";

console.log(message1.lastIndexOf("Hello"));


// at() : Returns a character at a specified position. It also supports negative indexes.

let word = "JavaScript";

console.log(word.at(0));
console.log(word.at(-1));


//Remember: at(-1) means the last character.