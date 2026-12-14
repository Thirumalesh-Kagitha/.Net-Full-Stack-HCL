function log(target:any, propertyKey:string, descriptor:PropertyDescriptor){
    console.log("Method Name", propertyKey);
    let originalMethod = descriptor.value;
    console.log(originalMethod);

    descriptor.value = function(...a:any[]){
        console.log("Method Strated");
        let res=originalMethod.apply(this, a);
        console.log(res);
        console.log("Method Completed");
    }
        
        
}

class Employee{
    @log
    login(username:string, password:string){
        console.log("Employee Logged In");
    }
}
    
    