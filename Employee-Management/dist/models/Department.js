"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Department = void 0;
class Department {
    constructor(id, name) {
        this.departmentId = id;
        this.departmentName = name;
    }
    displayDepartment() {
        console.log("Department ID:", this.departmentId);
        console.log("Department Name:", this.departmentName);
    }
}
exports.Department = Department;
