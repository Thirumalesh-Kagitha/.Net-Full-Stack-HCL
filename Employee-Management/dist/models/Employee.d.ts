export interface EmployeeDetails {
    id: number;
    name: string;
    email: string;
    salary: number;
    department?: string;
}
export default class Employee {
    id: number;
    name: string;
    email: string;
    salary: number;
    isActive: boolean;
    constructor(id: number, name: string, email: string, salary: number, isActive: boolean);
    displayDetails(): void;
}
//# sourceMappingURL=Employee.d.ts.map