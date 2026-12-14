function university(){
    console.log("Decorator calling");
}


@university
export class College{
    name:string;

    constructor(name:string){
        this.name=name;
        console.log(name);
        console.log("College Object created");

}
}