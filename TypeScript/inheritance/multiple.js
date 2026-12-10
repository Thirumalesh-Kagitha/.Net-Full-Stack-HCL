"use strict";
class Person {
    name;
    constructor(name) {
        this.name = name;
    }
    study() {
        console.log(this.name + " is studying");
    }
    work() {
        console.log(this.name + " is working");
    }
}
const person = new Person("Rahul");
person.study();
person.work();
