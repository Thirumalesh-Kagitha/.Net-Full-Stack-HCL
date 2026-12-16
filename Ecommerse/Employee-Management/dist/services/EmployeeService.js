"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
const LogMethod_1 = require("../decorators/LogMethod");
class EmployeeService {
    constructor() {
        this.employees = [];
    }
    addEmployee(employee) {
        this.employees.push(employee);
        console.log("Employee Added Successfully");
    }
    updateSalary(id, salary) {
        const employee = this.employees.find(emp => emp.id === id);
        if (employee) {
            employee.salary = salary;
            console.log("Salary Updated Successfully");
        }
        else {
            console.log("Employee Not Found");
        }
    }
    displayEmployees() {
        console.log("Employee List");
        this.employees.forEach(employee => {
            employee.displayDetails();
        });
    }
    deleteEmployee(id) {
        const oldLength = this.employees.length;
        this.employees = this.employees.filter(emp => emp.id !== id);
        if (this.employees.length < oldLength) {
            console.log("Employee Deleted Successfully");
        }
        else {
            console.log("Employee Not Found");
        }
    }
}
exports.default = EmployeeService;
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "addEmployee", null);
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "updateSalary", null);
