import { LogClass } from "../decorators/LogClass";
import { Required } from "../decorators/Required";

export interface EmployeeDetails {
    id: number;
    name: string;
    email: string;
    salary: number;
    department?: string;
}

@LogClass
export default class Employee {
    @Required
    id: number = 0;

    @Required
    name: string = "";

    @Required
    email: string = "";

    salary: number;
    isActive: boolean;

    constructor(
        id: number,
        name: string,
        email: string,
        salary: number,
        isActive: boolean
    ) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.salary = salary;
        this.isActive = isActive;
    }

    displayDetails(): void {
        console.log("Employee ID:", this.id);
        console.log("Employee Name:", this.name);
        console.log("Email:", this.email);
        console.log("Salary:", this.salary);
        console.log("Active:", this.isActive);
    }
}
