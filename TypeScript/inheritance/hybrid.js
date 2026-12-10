"use strict";
class Person {
    name;
    constructor(name) {
        this.name = name;
    }
    display() {
        console.log("Name:", this.name);
    }
}
class Student extends Person {
    study() {
        console.log(this.name + " is studying");
    }
}
class Employee extends Person {
    work() {
        console.log(this.name + " is working");
    }
}
class WorkingStudent extends Student {
    programming() {
        console.log(this.name + " is programming");
    }
}
const student = new Student("Ravi");
const employee = new Employee("Kiran");
const workingStudent = new WorkingStudent("Arun");
student.display();
student.study();
employee.display();
employee.work();
workingStudent.display();
workingStudent.study();
workingStudent.programming();
