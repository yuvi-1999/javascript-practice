// Optional Chaining (?.)

// Allows you to safely access a nested property when an intermediate property might be null or undefined.

let employee = {
    name: "Yuvi"
};

console.log(employee.address?.city);

// Without optional chaining, trying to access employee.address.city would throw an error because address does not exist.

// Remember: ?. safely checks before accessing the next property.