import Employee from "./models/Employee";
import { Department } from "./models/Department";
import Manager from "./models/Manager";
import EmployeeService, { EmployeeRole } from "./services/EmployeeService";

const service = new EmployeeService();

const emp1 = new Employee(101, "Thirumalesh", "thiru@gmail.com", 30000, true);
const emp2 = new Employee(102, "Rahul", "rahul@gmail.com", 35000, true);
const manager = new Manager(103, "Kiran", "kiran@gmail.com", 50000, 5);

const department = new Department(1, "IT");

console.log("\nAdding Employees");
service.addEmployee(emp1);
service.addEmployee(emp2);
service.addEmployee(manager);

console.log("\nEmployee Details");
service.displayEmployees();

console.log("\nUpdating Salary");
service.updateSalary(101, 40000);

console.log("\nDepartment Details");
department.displayDepartment();

console.log("\nManager Details");
manager.displayManager();

console.log("\nDeleting Employee");
service.deleteEmployee(102);

console.log("\nFinal Employee List");
service.displayEmployees();

const employeeName: string = "Thirumalesh";
const employeeAge: number = 22;
const employeeActive: boolean = true;
const skills: string[] = ["Java", "TypeScript", "SQL"];
const employeeRole: EmployeeRole = "Developer";
const employeeCode: string | number = 101;

const employeeObject: {
    name: string;
    salary: number;
} = {
    name: employeeName,
    salary: 40000
};

function calculateBonus(salary: number, percentage: number): number {
    return salary * percentage / 100;
}

console.log("\nOther TypeScript Types");
console.log(employeeName);
console.log(employeeAge);
console.log(employeeActive);
console.log(skills);
console.log(employeeRole);
console.log(employeeCode);
console.log(employeeObject);
console.log("Bonus:", calculateBonus(40000, 10));
