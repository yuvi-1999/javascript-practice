//A for...in loop is used to get the property names (keys) of an object one by one.


let student = {
    name: "Yuvi",
    age: 27,
    city: "Bangalore"
};

for (let key in student) {
    console.log(key,student[key]);
}