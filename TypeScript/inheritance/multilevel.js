"use strict";
class Animal {
    eat() {
        console.log("Animal is eating");
    }
}
class Dog extends Animal {
    bark() {
        console.log("Dog is barking");
    }
}
class Puppy extends Dog {
    weep() {
        console.log("Puppy is weeping");
    }
}
const puppy = new Puppy();
puppy.eat();
puppy.bark();
puppy.weep();
