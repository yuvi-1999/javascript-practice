// Array of Objects

// Stores multiple objects inside a single array.

//This is very important in real-world applications and QA automation.

// Example:


let employess = [
    {
        name:"Ravi",
        role:"QA Engineer"
    },
    {
        name :"kiran",
        role :"Developer"

    },
    {
        name:"arjun",
        role:"tester"
    }
];

console.log(employess[0].name);
console.log(employess[1].role)

// Remember:
// employees[0] = First object.
// name = Name property of that object.
//  employees[0].name = Ravi.



// _____________________________________________


// Loop Through an Array of Objects

let employes1 = [
    { name: "Ravi1", role: "QA1 Engineer" },
    { name: "Kiran1", role: "1Developer" },
    { name: "Arun1", role: "1Tester" }
];

for (let employee of employes1) {
    console.log(employee.name, employee.role);
}