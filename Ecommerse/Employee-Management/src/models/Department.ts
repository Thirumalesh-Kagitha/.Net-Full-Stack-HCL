export class Department {
    departmentId: number;
    departmentName: string;

    constructor(id: number, name: string) {
        this.departmentId = id;
        this.departmentName = name;
    }

    displayDepartment(): void {
        console.log("Department ID:", this.departmentId);
        console.log("Department Name:", this.departmentName);
    }
}
