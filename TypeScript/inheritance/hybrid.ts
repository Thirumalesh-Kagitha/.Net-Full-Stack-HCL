class Person {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    display(): void {
        console.log("Name:", this.name);
    }
}

class Student extends Person {
    study(): void {
        console.log(this.name + " is studying");
    }
}

class Employee extends Person {
    work(): void {
        console.log(this.name + " is working");
    }
}

interface Skills {
    programming(): void;
}

class WorkingStudent extends Student implements Skills {
    programming(): void {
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
