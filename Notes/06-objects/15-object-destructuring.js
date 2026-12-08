// Destructuring Objects

// Destructuring allows you to extract properties from an object and store them in separate variables.

// Syntax: let { property1, property2 } = objectName;

let student = {
    name:"yuvi",
    age:27,
    course:"javascript"
};

let {name, age} = student;
console.log(name);
console.log(age);