// Definition: Default parameters provide a value to a parameter when no argument is passed.

//Easy meaning: If you don't give a value, JavaScript uses the default value.


function greet(name = "Guest") {
    console.log("Hello " + name);
}

greet();
greet("Yuvi");


// Remember: Default Parameter = Use a backup value if no value is provided.