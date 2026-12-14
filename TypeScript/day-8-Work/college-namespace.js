"use strict";
var CollegeManagementSystem;
(function (CollegeManagementSystem) {
    class students {
        studentDetails;
        constructor(studentDetails) {
            this.studentDetails = studentDetails;
        }
        getStudentDetails() {
            return this.studentDetails;
        }
    }
    CollegeManagementSystem.students = students;
    class teachers {
        teacherDetails;
        constructor(teacherDetails) {
            this.teacherDetails = teacherDetails;
        }
        getTeacherDetails() {
            return this.teacherDetails;
        }
    }
    CollegeManagementSystem.teachers = teachers;
    function collegeDetails() {
        console.log("...Welcome to WIT...");
    }
    CollegeManagementSystem.collegeDetails = collegeDetails;
})(CollegeManagementSystem || (CollegeManagementSystem = {}));
let std1 = new CollegeManagementSystem.students({ name: "Thiru", age: 21, branch: "IT", email: "thiru@gmail.com", roleNo: "WIT2026" });
console.log(std1.getStudentDetails());
let te1 = new CollegeManagementSystem.teachers({ name: "Thiru1", phone: 9874762001, address: "Machilipatnam", salary: 72000, email: "thiru1@gmail.com", role: "Assistant Professor" });
console.log(te1.getTeacherDetails());
