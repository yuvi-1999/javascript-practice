// F. Object.freeze()Prevents adding, deleting, or changing existing properties. 

let student = {
    name: "Yuvi",
    age: 27
};

Object.freeze(student);

student.age = 30;

console.log(student.age);


// G. Object.seal() Prevents adding or deleting properties, but allows updating existing properties.

let student1 = {
    name: "Yuvi",
    age: 27
};

Object.seal(student1);

student1.age = 30;
student1.course = "JavaScript";

console.log(student1);