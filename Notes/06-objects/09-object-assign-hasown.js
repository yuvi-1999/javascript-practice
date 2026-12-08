// D. Object.assign() Copies properties from one or more source objects into a target object.

let student ={
    name:"yuvi"
};

let details={
    age:27
};

Object.assign(student, details);
console.log(student);


// E. Object.hasOwn() Checks whether a particular property belongs directly to the object.

let student2={
    name:'yuvi',
    age:27,
};
console.log(Object.hasOwn(student2,"name"));
console.log(Object.hasOwn(student2,"salary"));