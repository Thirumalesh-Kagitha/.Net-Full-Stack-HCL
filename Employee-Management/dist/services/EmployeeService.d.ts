import Employee from "../models/Employee";
export type EmployeeRole = "Developer" | "Tester" | "Manager";
export default class EmployeeService {
    employees: Employee[];
    addEmployee(employee: Employee): void;
    updateSalary(id: number, salary: number): void;
    displayEmployees(): void;
    deleteEmployee(id: number): void;
}
//# sourceMappingURL=EmployeeService.d.ts.map