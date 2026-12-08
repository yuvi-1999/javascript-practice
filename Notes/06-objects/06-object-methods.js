// When a function is stored inside an object as a property, it is called a method.

let student={
    Name:"yuvi",
    greet: function (){
        console.log("hello, welcome");
    }

};
student.greet();




// You can also write a method without the function keyword.

let students = {
    name:"yuvi",
    fun(){
        console.log("hello, world");
    }

};

students.fun();