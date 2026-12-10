"use strict";
class Animal {
    sound() {
        console.log("Animal makes a sound");
    }
}
class Dog extends Animal {
    sound() {
        console.log("Dog barks");
    }
}
class Cat extends Animal {
    sound() {
        console.log("Cat meows");
    }
}
class Cow extends Animal {
    sound() {
        console.log("Cow moos");
    }
}
const animals = [
    new Dog(),
    new Cat(),
    new Cow()
];
for (const animal of animals) {
    animal.sound();
}
