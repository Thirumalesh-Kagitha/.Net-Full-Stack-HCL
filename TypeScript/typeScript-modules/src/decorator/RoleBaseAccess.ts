function Role(role:string){
    return function(target: Function) {
        console.log("Class :",target);
        console.log("Required Role :",role);
    }   
}


@Role("Admin")
export class AdminDashBoard {
    display(){
        console.log("Welcome to admin dashboard");
        
    }

}

@Role("User")
export class UserDashBoard {
    display(){
        console.log("Welcome to user dashboard");
        
    }

}