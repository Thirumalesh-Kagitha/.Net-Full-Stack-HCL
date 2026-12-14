"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Employee_1 = __importDefault(require("./models/Employee"));
const Department_1 = require("./models/Department");
const Manager_1 = __importDefault(require("./models/Manager"));
const EmployeeService_1 = __importDefault(require("./services/EmployeeService"));
const service = new EmployeeService_1.default();
const emp1 = new Employee_1.default(101, "Thirumalesh", "thiru@gmail.com", 30000, true);
const emp2 = new Employee_1.default(102, "Rahul", "rahul@gmail.com", 35000, true);
const manager = new Manager_1.default(103, "Kiran", "kiran@gmail.com", 50000, 5);
const department = new Department_1.Department(1, "IT");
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
const employeeName = "Thirumalesh";
const employeeAge = 22;
const employeeActive = true;
const skills = ["Java", "TypeScript", "SQL"];
const employeeRole = "Developer";
const employeeCode = 101;
const employeeObject = {
    name: employeeName,
    salary: 40000
};
function calculateBonus(salary, percentage) {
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
