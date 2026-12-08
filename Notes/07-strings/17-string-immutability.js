// String Immutability : Strings in JavaScript are immutable. This means you cannot directly change an individual character in an existing string.

let message = "HELLO";

message[0] = "Y";

console.log(message);


/* The original string remains unchanged. 

To get a changed string, create a new value */


let message1 = "HELLO";

message1 = "Y" + message1.slice(1);

console.log(message1);


// Remember: Strings cannot be modified character by character. Create a new string instead.