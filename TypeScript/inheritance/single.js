"use strict";
class Animal {
    name;
    constructor(name) {
        this.name = name;
    }
    eat() {
        console.log(this.name + " is eating");
    }
}
class Dog extends Animal {
    breed;
    constructor(name, breed) {
        super(name);
        this.breed = breed;
    }
    bark() {
        console.log(this.name + " is barking");
    }
}
const dog = new Dog("Tommy", "Labrador");
dog.eat();
dog.bark();
console.log("Breed:", dog.breed);
