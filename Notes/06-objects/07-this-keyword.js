// The this keyword refers to the object that is calling the method.

let student={
    name:"yuvi",
    greet(){
        console.log("hello" +this.name);
    }

};
student.greet();


// this refers to student in this method call.

// this.name accesses the name property of the object.

// The output is Hello Yuvi.
