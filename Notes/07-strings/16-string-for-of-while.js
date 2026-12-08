// for...of loop : Directly accesses each character in a string without using an index.

let message = "HELLO";

for (let character of message) {
    console.log(character);
}


// while loop : Repeats while the condition is true. You manually update the index inside the loop.

let message1 = "HELLO";
let i = 0;

while (i < message1.length) {
    console.log(message1[i]);
    i++;
}


// Remember: while needs an increment or decrement to avoid an infinite loop when the condition never becomes false