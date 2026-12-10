interface Student {
    study(): void;
}

interface Employee {
    work(): void;
}

class Person implements Student, Employee {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    study(): void {
        console.log(this.name + " is studying");
    }

    work(): void {
        console.log(this.name + " is working");
    }
}

const person = new Person("Rahul");
person.study();
person.work();
