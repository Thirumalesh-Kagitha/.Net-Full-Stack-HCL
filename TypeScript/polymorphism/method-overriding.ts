class Animal {
    sound(): void {
        console.log("Animal makes a sound");
    }
}

class Dog extends Animal {
    override sound(): void {
        console.log("Dog barks");
    }
}

class Cat extends Animal {
    override sound(): void {
        console.log("Cat meows");
    }
}

class Cow extends Animal {
    override sound(): void {
        console.log("Cow moos");
    }
}

const animals: Animal[] = [
    new Dog(),
    new Cat(),
    new Cow()
];

for (const animal of animals) {
    animal.sound();
}
