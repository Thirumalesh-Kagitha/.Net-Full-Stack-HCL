"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Employee_1 = __importDefault(require("./Employee"));
class Manager extends Employee_1.default {
    constructor(id, name, email, salary, teamSize) {
        super(id, name, email, salary, true);
        this.teamSize = teamSize;
    }
    displayManager() {
        this.displayDetails();
        console.log("Team Size:", this.teamSize);
    }
}
exports.default = Manager;
