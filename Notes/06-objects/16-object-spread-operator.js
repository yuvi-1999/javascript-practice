// pread Operator with Objects (...)

//Copies properties from an existing object into another object.

// syntax: let newObject = { ...existingObject };

let student = {
    name: "Yuvi",
    age: 27
};

let updatedStudent = {
    ...student,
    course: "JavaScript"
};

console.log(updatedStudent);


// Remember: ...student copies the properties into the new object. This is a shallow copy.