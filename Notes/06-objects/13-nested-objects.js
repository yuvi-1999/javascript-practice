// An object stored inside another object is called a nested object.

let employee = {
    name: "Yuvi",
    age: 27,

    address: {
        city: "Bangalore",
        state: "Karnataka"
    }
};

console.log(employee.address.city);
console.log(employee.address.state);