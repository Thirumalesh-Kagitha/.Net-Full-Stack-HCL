import Employee from "./Employee";

export default class Manager extends Employee {
    teamSize: number;

    constructor(
        id: number,
        name: string,
        email: string,
        salary: number,
        teamSize: number
    ) {
        super(id, name, email, salary, true);
        this.teamSize = teamSize;
    }

    displayManager(): void {
        this.displayDetails();
        console.log("Team Size:", this.teamSize);
    }
}
