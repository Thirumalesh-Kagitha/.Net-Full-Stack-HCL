class Animal {
    eat(): void {
        console.log("Animal is eating");
    }
}

class Dog extends Animal {
    bark(): void {
        console.log("Dog is barking");
    }
}

class Puppy extends Dog {
    weep(): void {
        console.log("Puppy is weeping");
    }
}

const puppy = new Puppy();
puppy.eat();
puppy.bark();
puppy.weep();
