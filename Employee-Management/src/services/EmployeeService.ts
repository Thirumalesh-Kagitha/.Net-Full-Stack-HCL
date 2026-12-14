import Employee from "../models/Employee";
import { LogMethod } from "../decorators/LogMethod";

export type EmployeeRole = "Developer" | "Tester" | "Manager";

export default class EmployeeService {
    employees: Employee[] = [];

    @LogMethod
    addEmployee(employee: Employee): void {
        this.employees.push(employee);
        console.log("Employee Added Successfully");
    }

    @LogMethod
    updateSalary(id: number, salary: number): void {
        const employee = this.employees.find(emp => emp.id === id);

        if (employee) {
            employee.salary = salary;
            console.log("Salary Updated Successfully");
        } else {
            console.log("Employee Not Found");
        }
    }

    displayEmployees(): void {
        console.log("Employee List");
        this.employees.forEach(employee => {
            employee.displayDetails();
        });
    }

    deleteEmployee(id: number): void {
        const oldLength = this.employees.length;
        this.employees = this.employees.filter(emp => emp.id !== id);

        if (this.employees.length < oldLength) {
            console.log("Employee Deleted Successfully");
        } else {
            console.log("Employee Not Found");
        }
    }
}
