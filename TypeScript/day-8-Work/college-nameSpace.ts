namespace CollegeManagementSystem {
    interface StudentType {
        name: string;
        age: number;
        branch: string;
        email: string;
        roleNo: string;
    }
    interface TeacherType {
        name: string;
        phone: number;
        email: string;
        salary: number;
        role: string,
        address: string
    }
    export class students {
        studentDetails: StudentType;
        constructor(studentDetails: StudentType) {
            this.studentDetails = studentDetails;
        }
        public getStudentDetails(): StudentType {
            return this.studentDetails;
        }
    }
    export class teachers {
        teacherDetails: TeacherType;
        constructor(teacherDetails: TeacherType) {
            this.teacherDetails = teacherDetails
        }
        getTeacherDetails(): TeacherType {
            return this.teacherDetails;
        }
    }

    export function collegeDetails(): void {
        console.log("...Welcome to WIT...");
    }
}


let std1 = new CollegeManagementSystem.students({ name: "Thiru", age: 21, branch: "IT", email: "thiru@gmail.com", roleNo: "WIT2026" })
console.log(std1.getStudentDetails());
let te1 = new CollegeManagementSystem.teachers({ name: "Thiru1", phone: 9874762001, address: "Machilipatnam", salary: 72000, email: "thiru1@gmail.com", role: "Assistant Professor" })
console.log(te1.getTeacherDetails());