// Definition: A callback function is a function passed as an argument to another function, so that the other function can execute it.

// Easy meaning: Give one function to another function, and let it call that function.

function firstname(callback) {
    console.log("hello");

    callback();
}

function sayName() {
console.log("my name is yuvi");
}

firstname(sayName);



// Callback = A function passed into another function.