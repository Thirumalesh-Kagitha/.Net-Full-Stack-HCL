// // class Demo {
// //     title: string = "Demo Super Class";
// //     display(): void {
// //         console.log("This is Display function present in Demo Class")
// //     }
// // }
// // class Test extends Demo {
// //     title1:string="this is Test super class";
// //     testMethod(): void {
// //         console.log("This is Test Method Present in Super Class");
// //     }
// // }

// // class Project extends Test{
// //     projectProperties(): void{
// //         console.log("This is Project Properties");
// //         this.display();
// //         this.testMethod();
// //     }
// // }
// // let t1 = new Project();
// // t1.projectProperties();
// // // t1.testMethod();
// // // t1.projectProperties();
// // // console.log(t1.title);
// // // console.log(t1.title1);

// //single 
// // class Demo{
// //      title:string="Demo Super class"
// //      display():void{
// //         console.log("this is display method function in Demo class (parent class)");
        
// //      }
// // }

// // class Test extends Demo{
// //     //function
// //     testMethod():void{
// //         console.log("this is test method present in sub class");
        
// //     }

// // }

// // let t1=new Test();
// // t1.display();
// // t1.testMethod()
// // console.log(t1.title);

// //multilevel
// // class Demo{
// //     title:string="Demo Super class"
// //     display():void{
// //         console.log("this is display method function in Demo class (parent class)");
// // }
// // }

// // class Test extends Demo{
// //     testMethod():void{
// //         console.log("this is subclass of Demo");

// //     }
// // }

// // class Project extends Test{
// //     projectProperties():void{
// //         let p2 = new Project(); 
// //         // this.display();
// //         // this.testMethod();
// //         p2.display();
// //         p2.testMethod();
// //         console.log("this is sub class of Test class");
       
        
// //     }}
// //     let p1=new Project();
// //     // p1.display();
// //     // p1.testMethod();
// //     p1.projectProperties();
// //     console.log(p1.title);
    
// //multiple
// interface PaymentModel{
// paymentProcess():void;
// // {
// //     console.log("Payment process logic present to send and receive payements");
// //     }
// }

// interface StatusModel{
//     postStatus():void;
// //     {
// //         console.log("user post videos and audios,as here status"); 
// //     }
//  }

// interface VoiceModel{
//     calling():void;
//     // {
//     //     console.log("user calling"); 
//     // }
//     receive():void;
//     // {
//     //     console.log("user receiving");
//     // }
// }

// interface LocationShareModel{
//     liveLocationShare(x:number,y:number):number[];
//     // {
//     //     return [x,y]     
//     // }
//     currentocationShare(x:number,y:number):number[];
//     // {
//     //     return [x,y]     
//     // }
// }

// class StartApplication implements PaymentModel,StatusModel,VoiceModel,LocationShareModel{
//     paymentProcess():void{
//     console.log("Payment process logic present to send and receive payements");
//     }
//         postStatus():void{
//         console.log("user post videos and audios,as here status"); 
//     }
//        calling():void{
//         console.log("user calling"); 
//     }
//     receive():void {
//         console.log("user receiving");
//     }
//       liveLocationShare(x:number,y:number):number[]{
//         return [x,y]     
//     }
//     currentocationShare(x:number,y:number):number[]{
//         return [x,y]     
//     }

//     run():void{
//         this.paymentProcess();
//         this.postStatus();
//         this.calling();
//         this.receive();
//         let currentLocation = this.currentocationShare(522.12,5467.32);
//         console.log("currenLocation:",currentLocation);
//         let liveLocaton = this.liveLocationShare(4456.45,6675.78);
//         console.log("livelocation:",liveLocaton);
//     }
// }
// let r1=new StartApplication();
// r1.run();



// ===================================================================================================================

// abstract class Person {
//     name?: string;
//     age?: number;
//     email?: string;
//     constructor(name: string, age: number, email: string) {
//         this.name=name;
//         this.age=age;
//         this.email=email;
//     }
//     abstract displayDetails(): void;
// }

// class Student extends Person {
//     constructor(name: string, age: number, email: string) {
//         super(name, age, email)
//     }
//     displayDetails(): void {
//         console.log("Name : ", this.name);
//         console.log("Email : ", this.email);
//         console.log("Age : ", this.age);
//     }
//     study():void{
//         console.log(`${this.name} studied Well...`);
//     }
//     writeExam(){
//         console.log(`${this.name} done there Exam...`);
//     }
// }

//  let std1=new Student("sai",25,"sai@gmail.com");
//  std1.displayDetails()
//  std1.study()
//  std1.writeExam()


//  let std2=new Student("phanu",22, "phani@gmail.com")
//  std2.displayDetails();
//  std2.study();
//  std2.writeExam()


// =======================================================================================================


 abstract class Person{
    name?: string;
    age?: number;
    email?: string;
    constructor(name: string, age: number, email: string) {
        this.name=name;
        this.age=age;
        this.email=email;
    }
    abstract displayDetails(): void;
}

class Student extends Person {
    constructor(name: string, age: number, email: string) {
        super(name, age, email)
    }
    displayDetails(): void {
        console.log("Name : ", this.name);
        console.log("Email : ", this.email);
        console.log("Age : ", this.age);
    }

    study():void{
        console.log(`${this.name} studied Well...`);
    }
    writeExam(): void{
        console.log(`${this.name} done there Exam...`);
    }
}
class Staff extends Person {
    constructor(name: string, age: number, email: string) {
        super(name, age, email)
    }
    displayDetails(): void {
        console.log("Name : ", this.name);
        console.log("Email : ", this.email);
        console.log("Age : ", this.age);
    }
    teach():void{
        console.log(`${this.name} taught the subject well...`);
    }
    evaluate(): void{
        console.log(`${this.name} conducted the Exam...`);
    }
}

class Principal extends Person {
    constructor(name: string, age: number, email: string) {
        super(name, age, email)
    }
    displayDetails(): void {
        console.log("Name : ", this.name);
        console.log("Email : ", this.email);
        console.log("Age : ", this.age);
    }
    manage():void{
        console.log(`${this.name} managed the school...`);
    }
}

let stu=new Student("Thiru",20,"thiru@gmail.com");
stu.study();
stu.writeExam();


let sta=new Staff("phani",40,"phani@gmail.com");
sta.teach();
sta.evaluate();

let pri = new Principal("Prakash",50,"prakash@gmail.com");
pri.manage();

// ===================================================================================================



interface Employee{
    empid:number;
    name:string;
    salary: number;
    displayDetails(): void;

    calculateSalary(): void;
}

interface Developer extends Employee{
    writeCode(): void;
    debugCode(): void;
}

interface Test extends Employee{
    manualTesting():void;
    findBugs():void;
}

interface seniorDeveloper extends Developer{
    reviewCode():void;
    designSystem():void;
}

interface automationTester extends Employee{
    writeTestcript():void;
    executeSript():void;
}

class projectLead implements seniorDeveloper,automationTester{
    empid: number;
    name: string;
    salary: number;

    constructor(empid: number, name: string, salary: number) {
        this.empid=empid;
        this.name=name;
        this.salary=salary;
    }
    displayDetails(): void {
        console.log("Employee ID: ", this.empid);
        console.log("Employee Name  :", this.name );
        console.log("Employee Salary  :", this.salary );
    }

    calculateSalary(): void {
        console.log("Salary :",this.salary);
    }
    writeCode(): void {
        console.log(this.name," is writing code.");
    }
    debugCode(): void {
        
    }
    manualTesting(): void{

    }
    findBugs(): void{

    }
    reviewCode(): void {
        
    }
    designSystem(): void {
        
    }
    writeTestcript(): void {
        
    }
    executeSript(): void {
        
    }


}

let pl=new projectLead(101, "Thirumalesh", 50000);
pl.displayDetails();
pl.calculateSalary();
pl.writeCode();
pl.debugCode();
pl.manualTesting();
pl.findBugs();
pl.reviewCode();
pl.designSystem();
pl.writeTestcript();
pl.executeSript();
