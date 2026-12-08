// Loops through the enumerable property keys of an object.

let student1 = {
    Name:"yuvi",
    age:27,
    course:"Javascript"
};

for (let key in student1){
    console.log(key);
}


// Accessing Both Keys and Values
// Uses the current key to retrieve its corresponding value.

let student = {
    name: "Yuvi",
    age: 27,
    course: "JavaScript"
};

for (let key in student) {
    console.log(key, student[key]);
}
