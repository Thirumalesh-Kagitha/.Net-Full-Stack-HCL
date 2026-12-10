class Animal {
    eat(): void {
        console.log("Animals can eat");
    }
}

class Dog extends Animal {
    bark(): void {
        console.log("Dog is barking");
    }
}

class Cat extends Animal {
    meow(): void {
        console.log("Cat is meowing");
    }
}

class Cow extends Animal {
    sound(): void {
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
