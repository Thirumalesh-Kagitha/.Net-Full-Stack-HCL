"use strict";
class Animal {
    eat() {
        console.log("Animals can eat");
    }
}
class Dog extends Animal {
    bark() {
        console.log("Dog is barking");
    }
}
class Cat extends Animal {
    meow() {
        console.log("Cat is meowing");
    }
}
class Cow extends Animal {
    sound() {
        console.log("Cow is mooing");
    }
}
const dog = new Dog();
const cat = new Cat();
const cow = new Cow();
dog.eat();
dog.bark();
cat.eat();
cat.meow();
cow.eat();
cow.sound();
