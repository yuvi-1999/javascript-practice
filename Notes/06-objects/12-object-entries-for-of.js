// Object.entries() with for...of

// Loops through both keys and values using Object.entries().

let student = {
    name: "Yuvi",
    age: 27,
    course: "JavaScript"
};

for (let [key, value] of Object.entries(student)) {
    console.log(key, value);
}